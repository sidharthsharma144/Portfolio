import { useState } from 'react';

const SERVICES = [
  {
    unit: 'api-gateway.service',
    pid: '4128',
    baseCpu: 18,
    mem: '312 MB',
    baseP95: 34,
    uptime: '99.98%',
    baseRestarts: 0,
    history: [16, 19, 17, 22, 18, 20, 18],
  },
  {
    unit: 'worker-queue.service',
    pid: '5890',
    baseCpu: 24,
    mem: '428 MB',
    baseP95: 62,
    uptime: '99.94%',
    baseRestarts: 1,
    history: [21, 25, 29, 24, 28, 22, 24],
  },
  {
    unit: 'postgres-primary.service',
    pid: '2014',
    baseCpu: 14,
    mem: '1.2 GB',
    baseP95: 8,
    uptime: '99.99%',
    baseRestarts: 0,
    history: [12, 14, 15, 13, 16, 14, 14],
  },
  {
    unit: 'nginx-edge.service',
    pid: '1102',
    baseCpu: 9,
    mem: '148 MB',
    baseP95: 11,
    uptime: '99.99%',
    baseRestarts: 0,
    history: [8, 10, 9, 11, 9, 8, 9],
  },
];

function nowStamp() {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

function buildInitialUnitStates() {
  const map = {};
  SERVICES.forEach((s) => {
    map[s.unit] = {
      cpu: s.baseCpu,
      p95: s.baseP95,
      status: 'ACTIVE',
      restarts: s.baseRestarts,
      history: s.history,
    };
  });
  return map;
}

const INITIAL_LOGS = [
  { ts: '00:40:12', level: 'INFO', unit: 'api-gateway', msg: 'node_systemd_unit_state{state="active"} = 1' },
  { ts: '00:40:19', level: 'INFO', unit: 'nginx-edge', msg: '200 GET /api/v1/health 11ms upstream_ok' },
  { ts: '00:40:31', level: 'WARN', unit: 'worker-queue', msg: 'Queue backlog reached 74% threshold; scaling consumers.' },
  { ts: '00:40:44', level: 'ERR', unit: 'worker-queue', msg: 'Transient socket timeout on replica-2; retry #1 succeeded.' },
];

const JOURNALD_CONF = `[Journal]
Storage=persistent
SystemMaxUse=2G
MaxFileSec=1week`;

function CpuSparkline({ values, degraded }) {
  const w = 220;
  const h = 44;
  const maxVal = Math.max(100, ...values);
  const points = values
    .map((v, i) => {
      const x = values.length > 1 ? (i / (values.length - 1)) * w : w;
      const y = h - Math.round((v / maxVal) * (h - 6)) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const stroke = degraded ? '#d91e24' : '#34d399';

  return (
    <div className="border border-[#1c1e24] bg-[#101217] p-3">
      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-[#7c818d] mb-1.5">
        <span>CPU LOAD TREND</span>
        <span style={{ color: stroke }}>{values[values.length - 1]}% NOW</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-11 overflow-visible" aria-hidden="true">
        <polyline
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    </div>
  );
}

export default function PulseOpsSite({ project }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [unitStates, setUnitStates] = useState(() => buildInitialUnitStates());
  const [severity, setSeverity] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [copiedConf, setCopiedConf] = useState(false);

  const activeService = SERVICES[selectedIdx];
  const activeState = unitStates[activeService.unit];
  const degradedCount = SERVICES.filter(
    (s) => unitStates[s.unit]?.status === 'DEGRADED'
  ).length;

  const filteredLogs = logs.filter((entry) => {
    const matchesLevel = severity === 'ALL' || entry.level === severity;
    const matchesSearch =
      !searchQuery ||
      entry.msg.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.unit.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const handleInjectFault = () => {
    const target = activeService;
    setUnitStates((prev) => {
      const cur = prev[target.unit];
      const nextCpu = Math.min(96, Math.max(82, cur.cpu + 58));
      const nextP95 = target.baseP95 * 4;
      return {
        ...prev,
        [target.unit]: {
          ...cur,
          cpu: nextCpu,
          p95: nextP95,
          status: 'DEGRADED',
          history: [...cur.history.slice(-6), nextCpu],
        },
      };
    });
    setLogs((prev) => [
      {
        ts: nowStamp(),
        level: 'ERR',
        unit: target.unit.replace('.service', ''),
        msg: `ALERT PRIORITY=3: High CPU & upstream pool saturation on ${target.unit} (>5 errs/min).`,
      },
      ...prev,
    ]);
  };

  const handleRunbook = () => {
    const degradedUnits = SERVICES.filter((s) => unitStates[s.unit].status === 'DEGRADED');
    const targets = degradedUnits.length > 0 ? degradedUnits : [activeService];
    const stamp = nowStamp();

    setUnitStates((prev) => {
      const next = { ...prev };
      targets.forEach((t) => {
        const cur = prev[t.unit];
        next[t.unit] = {
          ...cur,
          cpu: t.baseCpu,
          p95: t.baseP95,
          status: 'ACTIVE',
          restarts: cur.restarts + 1,
          history: [...cur.history.slice(-6), t.baseCpu],
        };
      });
      return next;
    });

    setLogs((prev) => [
      ...targets.map((t) => ({
        ts: stamp,
        level: 'INFO',
        unit: 'auto-runbook',
        msg: `systemctl restart ${t.unit} && flushed stale sockets -> SLA healthy.`,
      })),
      ...prev,
    ]);
  };

  const handleRestartUnit = () => {
    const t = activeService;
    setUnitStates((prev) => {
      const cur = prev[t.unit];
      return {
        ...prev,
        [t.unit]: {
          ...cur,
          cpu: t.baseCpu,
          p95: t.baseP95,
          status: 'ACTIVE',
          restarts: cur.restarts + 1,
          history: [...cur.history.slice(-6), t.baseCpu],
        },
      };
    });
    setLogs((prev) => [
      {
        ts: nowStamp(),
        level: 'INFO',
        unit: t.unit.replace('.service', ''),
        msg: `systemd[1]: Gracefully reloaded ${t.unit} (PID ${t.pid}).`,
      },
      ...prev,
    ]);
  };

  const handleExportLogs = () => {
    const text = filteredLogs
      .map((l) => `${l.ts} [${l.level}] ${l.unit}: ${l.msg}`)
      .join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeService.unit}-journal.log`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyConf = async () => {
    try {
      await navigator.clipboard.writeText(JOURNALD_CONF);
      setCopiedConf(true);
      setTimeout(() => setCopiedConf(false), 1800);
    } catch {
      setCopiedConf(false);
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#07080a] text-[#f2f2f2]">
      {/* Console Header */}
      <header className="sticky top-10 z-30 bg-[#07080a]/95 backdrop-blur-md border-b border-[#1d1f24]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('po-hero')}
            className="flex items-center gap-3 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
          >
            <span className="font-display text-2xl tracking-[0.08em] text-white hover:text-[#d91e24] transition-colors">
              PULSEOPS
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 uppercase tracking-[0.14em] border ${
                degradedCount > 0
                  ? 'bg-[#d91e24]/20 border-[#d91e24] text-[#ff6f73]'
                  : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
              }`}
            >
              {degradedCount > 0
                ? `${degradedCount} UNIT${degradedCount > 1 ? 'S' : ''} DEGRADED`
                : 'ALL UNITS HEALTHY'}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] text-[#9b9b9b]">
            <button
              type="button"
              onClick={() => scrollTo('po-console')}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              SYSTEMD CONSOLE
            </button>
            <button
              type="button"
              onClick={() => scrollTo('po-config')}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              JOURNALD CONFIG
            </button>
          </nav>

          <button
            type="button"
            onClick={degradedCount > 0 ? handleRunbook : handleInjectFault}
            className="px-4 py-2 bg-[#d91e24] hover:bg-[#b8161b] hover:-translate-y-0.5 text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer"
          >
            {degradedCount > 0 ? 'EXECUTE AUTO-RUNBOOK' : 'SIMULATE FAULT'}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="po-hero" className="scroll-mt-28 border-b border-[#1c1d22]">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#d91e24] mb-3">
              LINUX &amp; SYSTEM ENGINEERING
            </p>
            <h1 className="font-display text-5xl sm:text-6xl leading-[0.88] text-white">
              SYSTEMD &amp; JOURNALD OBSERVABILITY
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#a3a3a3]">
              Real-time unit state tracking, structured{' '}
              <code className="bg-[#16181f] border border-[#292d38] px-1.5 py-0.5 font-mono text-[12px] text-[#f0f0f0]">
                PRIORITY &lt;= 3
              </code>{' '}
              error alerting, and automated{' '}
              <code className="bg-[#16181f] border border-[#292d38] px-1.5 py-0.5 font-mono text-[12px] text-[#f0f0f0]">
                OnFailure=
              </code>{' '}
              recovery runbooks built to cut MTTR by 45%.
            </p>
            <button
              type="button"
              onClick={() => scrollTo('po-console')}
              className="mt-8 px-6 py-3 bg-[#d91e24] hover:bg-[#b8161b] hover:-translate-y-0.5 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer"
            >
              INSPECT LIVE UNITS
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden border border-[#23252c] bg-[#0b0b0b] group">
              <img
                src={project.image}
                alt="PulseOps Server Rack Infrastructure"
                className="w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Systemd + Journald Console */}
      <section id="po-console" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16 border-b border-[#1c1d22]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#d91e24]">
              LIVE NODE TELEMETRY
            </p>
            <h2 className="text-2xl font-semibold uppercase text-white mt-1">
              SYSTEMD SERVICES &amp; LOG STREAM
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleInjectFault}
              className="px-3.5 py-1.5 border border-[#d91e24] text-[#ff6f73] hover:bg-[#d91e24] hover:text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              INJECT SPIKE ({activeService.unit.split('.')[0].toUpperCase()})
            </button>
            <button
              type="button"
              onClick={handleRunbook}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              AUTO-RECOVER
            </button>
            <button
              type="button"
              onClick={handleExportLogs}
              className="px-3.5 py-1.5 border border-[#2a2e38] hover:border-white text-[#d0d0d0] hover:text-white text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              EXPORT .LOG
            </button>
          </div>
        </div>

        {/* Service Selector with Per-Unit Health */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {SERVICES.map((svc, idx) => {
            const st = unitStates[svc.unit];
            const isDegraded = st.status === 'DEGRADED';
            return (
              <button
                key={svc.unit}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`text-left p-4 border transition-all cursor-pointer ${
                  selectedIdx === idx
                    ? 'border-[#d91e24] bg-[#140e10] -translate-y-0.5'
                    : isDegraded
                    ? 'border-[#d91e24]/50 bg-[#130c0e]'
                    : 'border-[#202229] bg-[#0c0d10] hover:border-[#3c404d] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase">
                  <span className={isDegraded ? 'text-[#ff6f73] font-semibold' : 'text-emerald-400'}>
                    {st.status}
                  </span>
                  <span className="text-[#7f7f7f]">PID {svc.pid}</span>
                </div>
                <p className="font-mono text-xs text-white mt-2 truncate">{svc.unit}</p>
                <p className="text-[11px] text-[#8d8d8d] mt-1 tabular-nums">
                  CPU {st.cpu}% · P95 {st.p95} ms
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Unit Telemetry + Sparkline + Journald Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 border border-[#202229] bg-[#0c0d10] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#d91e24]">
                  UNIT INSPECTOR
                </p>
                <span
                  className={`text-[9px] font-semibold uppercase px-1.5 py-0.5 border ${
                    activeState.status === 'DEGRADED'
                      ? 'border-[#d91e24] text-[#ff6f73] bg-[#d91e24]/15'
                      : 'border-emerald-500/35 text-emerald-400 bg-emerald-500/10'
                  }`}
                >
                  {activeState.status}
                </span>
              </div>
              <h3 className="font-mono text-sm text-white">{activeService.unit}</h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="border border-[#1c1e24] bg-[#111318] p-3">
                  <p className="text-[9px] text-[#777] uppercase">CPU</p>
                  <p
                    className={`font-display text-2xl tabular-nums ${
                      activeState.status === 'DEGRADED' ? 'text-[#ff6f73]' : 'text-white'
                    }`}
                  >
                    {activeState.cpu}%
                  </p>
                </div>
                <div className="border border-[#1c1e24] bg-[#111318] p-3">
                  <p className="text-[9px] text-[#777] uppercase">MEMORY</p>
                  <p className="font-display text-2xl text-white">{activeService.mem}</p>
                </div>
                <div className="border border-[#1c1e24] bg-[#111318] p-3">
                  <p className="text-[9px] text-[#777] uppercase">P95 LATENCY</p>
                  <p
                    className={`font-display text-2xl tabular-nums ${
                      activeState.status === 'DEGRADED' ? 'text-amber-300' : 'text-emerald-400'
                    }`}
                  >
                    {activeState.p95}ms
                  </p>
                </div>
                <div className="border border-[#1c1e24] bg-[#111318] p-3">
                  <p className="text-[9px] text-[#777] uppercase">RESTARTS</p>
                  <p className="font-display text-2xl text-white tabular-nums">
                    {activeState.restarts}
                  </p>
                </div>
              </div>

              <CpuSparkline
                values={activeState.history}
                degraded={activeState.status === 'DEGRADED'}
              />
            </div>

            <button
              type="button"
              onClick={handleRestartUnit}
              className="w-full py-2 border border-[#2c303a] hover:border-[#d91e24] hover:bg-[#d91e24] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e0e0e0] hover:text-white transition-colors cursor-pointer"
            >
              RESTART UNIT GRACEFULLY
            </button>
          </div>

          <div className="lg:col-span-8 border border-[#202229] bg-[#0c0d10] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex gap-1.5">
                {['ALL', 'INFO', 'WARN', 'ERR'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSeverity(lvl)}
                    className={`px-2.5 py-1 text-[10px] uppercase border transition-colors cursor-pointer ${
                      severity === lvl
                        ? 'border-[#d91e24] bg-[#d91e24] text-white'
                        : 'border-[#272a32] text-[#9b9b9b] hover:text-white hover:border-[#4b505f]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter journalctl logs..."
                  className="bg-[#12141a] border border-[#272a32] px-3 py-1.5 text-xs text-white outline-none focus:border-[#d91e24]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setLogs(INITIAL_LOGS);
                    setUnitStates(buildInitialUnitStates());
                  }}
                  className="px-2.5 py-1.5 border border-[#272a32] hover:border-white text-[10px] uppercase text-[#9b9b9b] hover:text-white transition-colors cursor-pointer"
                >
                  RESET
                </button>
              </div>
            </div>

            <div className="space-y-2 font-mono text-[11px] max-h-80 overflow-y-auto">
              {filteredLogs.length === 0 ? (
                <p className="text-xs text-[#787d8a] py-6 text-center">
                  No log lines match the current filter.
                </p>
              ) : (
                filteredLogs.map((entry, idx) => (
                  <div
                    key={`${entry.ts}-${entry.unit}-${idx}`}
                    className="bg-[#101217] border border-[#1d1f26] px-3 py-2"
                  >
                    <span className="text-[#697080] mr-2 tabular-nums">{entry.ts}</span>
                    <span
                      className={
                        entry.level === 'ERR'
                          ? 'text-[#ff6f73] font-semibold'
                          : entry.level === 'WARN'
                          ? 'text-amber-400 font-semibold'
                          : 'text-emerald-400 font-semibold'
                      }
                    >
                      [{entry.level}]
                    </span>{' '}
                    <span className="text-[#8d8d8d]">{entry.unit}:</span>{' '}
                    <span className="text-[#d6d6d6]">{entry.msg}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Persistent Journald Configuration */}
      <section id="po-config" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#d91e24]">
              PRODUCTION CHECKLIST
            </p>
            <h2 className="text-2xl font-semibold uppercase text-white mt-1">
              PERSISTENT JOURNALD &amp; BOUNDED RESTARTS
            </h2>
            <p className="text-xs leading-relaxed text-[#9e9e9e] mt-3">
              Prevents volatile RAM log loss across reboots and bounds crash-loops with{' '}
              <code className="bg-[#16181f] border border-[#292d38] px-1.5 py-0.5 font-mono text-[11px] text-[#f0f0f0]">
                StartLimitBurst=3
              </code>{' '}
              so alerts fire immediately on permanent unit failure.
            </p>
          </div>
          <div className="lg:col-span-6 border border-[#22242b] bg-[#0b0c0f]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1d1f26]">
              <span className="font-mono text-xs text-[#9b9b9b]">/etc/systemd/journald.conf</span>
              <button
                type="button"
                onClick={handleCopyConf}
                className="text-[10px] uppercase tracking-[0.14em] border border-[#2b2e37] hover:border-[#d91e24] px-2.5 py-1 text-[#d0d0d0] hover:text-white transition-colors cursor-pointer"
              >
                {copiedConf ? 'COPIED!' : 'COPY'}
              </button>
            </div>
            <pre className="p-4 font-mono text-xs text-[#e0e0e0]">{JOURNALD_CONF}</pre>
          </div>
        </div>
      </section>
    </div>
  );
}
