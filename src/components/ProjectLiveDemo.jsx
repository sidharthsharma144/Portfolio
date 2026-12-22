import { useEffect, useRef, useState } from 'react';
import { SparkleIcon } from './Icons';

function KinfolkDemo() {
  const products = [
    {
      name: 'Ribbed Ceramic Vase',
      category: 'VASES',
      price: '$49.00',
      material: 'Oxblood Glazed Stoneware',
      dimensions: '24 × 13 cm',
      image: '/images/kinfolk/prod-ribbed-vase.jpg',
    },
    {
      name: 'Textured Cushion',
      category: 'TEXTILES',
      price: '$39.00',
      material: 'Stonewashed Slate Linen',
      dimensions: '45 × 45 cm',
      image: '/images/kinfolk/prod-cushion.jpg',
    },
    {
      name: 'Twisted Knot Object',
      category: 'DECOR ACCENTS',
      price: '$52.00',
      material: 'Matte Raw Ivory Ceramic',
      dimensions: '18 × 14 cm',
      image: '/images/kinfolk/prod-knot-sculpture.jpg',
    },
  ];
  const finishes = [
    { name: 'Oxblood Burgundy', swatch: '#64121b' },
    { name: 'Dusky Slate Blue', swatch: '#6b8299' },
    { name: 'Warm Travertine', swatch: '#d6cbb8' },
  ];
  const [selectedItem, setSelectedItem] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [cartCount, setCartCount] = useState(2);

  const active = products[selectedItem];
  const activeFinish = finishes[selectedFinish];

  return (
    <div className="border border-[#242424] bg-[#9cb0c3] text-[#17212b] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-black/10 bg-[#2b3d4f] text-[10px] uppercase tracking-[0.16em] text-white">
        <span className="font-semibold">KINFOLK STOREFRONT PREVIEW</span>
        <span className="bg-[#64121b] px-2 py-0.5 text-white">BAG ({cartCount})</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-7 relative min-h-[230px] bg-[#9eb1c4] overflow-hidden">
          <img
            src={active.image}
            alt={`${active.name} in ${activeFinish.name}`}
            className="w-full h-full object-cover object-center transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2530]/85 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#e5a8ae]">
                {active.category} · {activeFinish.name}
              </p>
              <p
                className="text-xl font-medium leading-tight mt-0.5"
                style={{ fontFamily: 'var(--font-serif-editorial)' }}
              >
                {active.name}
              </p>
            </div>
            <span className="text-sm font-semibold bg-[#2b3d4f]/90 px-2.5 py-1">
              {active.price}
            </span>
          </div>
        </div>

        <div className="md:col-span-5 p-4 sm:p-5 space-y-4 flex flex-col justify-between bg-[#e6ecf2] text-[#1c2834]">
          <div className="space-y-3.5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#5c6d7e] mb-2">
                CURATED OBJECT
              </p>
              <div className="space-y-1.5">
                {products.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setSelectedItem(idx)}
                    className={`w-full text-left px-3 py-2 text-[11px] border flex items-center justify-between transition-colors cursor-pointer ${
                      selectedItem === idx
                        ? 'border-[#64121b] bg-[#64121b]/10 text-[#64121b] font-semibold'
                        : 'border-[#c5d1dd] bg-white/75 text-[#374757] hover:border-[#64121b]'
                    }`}
                  >
                    <span>{p.name}</span>
                    <span>{p.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#5c6d7e] mb-2">
                COLORWAY PALETTE
              </p>
              <div className="flex items-center gap-2.5">
                {finishes.map((f, idx) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setSelectedFinish(idx)}
                    title={f.name}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      selectedFinish === idx
                        ? 'border-[#18222d] scale-110'
                        : 'border-white opacity-80'
                    }`}
                    style={{ backgroundColor: f.swatch }}
                  />
                ))}
              </div>
            </div>

            <p className="text-[11px] text-[#506172]">
              Material: <span className="font-medium text-[#18222d]">{active.material}</span> · {active.dimensions}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCartCount((c) => c + 1)}
            className="w-full py-2.5 rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            ADD TO COLLECTION BAG
          </button>
        </div>
      </div>
    </div>
  );
}

function WoodcraftDemo() {
  const finishes = [
    {
      name: 'Cognac Tan Leather',
      material: 'Full-Grain Aniline',
      frame: 'American Walnut',
      price: '$1,280',
      image: '/images/woodcraft/soren-cognac-walnut.jpg',
    },
    {
      name: 'Espresso Waxed Hide',
      material: 'Waxed Hide',
      frame: 'Smoked Oak',
      price: '$1,480',
      image: '/images/woodcraft/soren-espresso-oak.jpg',
    },
    {
      name: 'Warm Oat Bouclé',
      material: 'Woven Wool Blend',
      frame: 'Natural White Ash',
      price: '$1,250',
      image: '/images/woodcraft/soren-oat-ash.jpg',
    },
  ];
  const [selected, setSelected] = useState(0);
  const [saved, setSaved] = useState(false);

  const item = finishes[selected];

  return (
    <div className="border border-[#242424] bg-[#0b0b0b] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1f1f1f] bg-[#101010] text-[10px] uppercase tracking-[0.16em]">
        <span className="font-semibold text-white">WOODCRAFT CATALOG DEMO</span>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          className={`cursor-pointer ${saved ? 'text-[#d91e24]' : 'text-[#8e8e8e] hover:text-white'}`}
        >
          {saved ? 'SAVED TO WISHLIST ★' : 'SAVE PIECE ☆'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-7 relative min-h-[220px] bg-[#ebe7e0]">
          <img
            key={item.image}
            src={item.image}
            alt={`Soren armchair in ${item.name} with ${item.frame} legs`}
            className="w-full h-full object-cover object-right transition-opacity duration-300"
          />
          <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-sm text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em]">
            78 × 82 × 76 CM
          </div>
        </div>

        <div className="md:col-span-5 p-4 sm:p-5 bg-[#0d0d0d] flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#d91e24]">
              UPHOLSTERY &amp; TIMBER
            </p>
            <div className="space-y-1.5">
              {finishes.map((f, idx) => (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`w-full text-left px-3 py-2 text-[11px] border transition-colors cursor-pointer ${
                    selected === idx
                      ? 'border-[#d91e24] bg-[#d91e24]/15 text-white'
                      : 'border-[#222] bg-[#121212] text-[#a3a3a3] hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{f.name}</span>
                    <span className="text-[#d91e24]">{f.price}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="text-[11px] text-[#9c9c9c] space-y-1 pt-2 border-t border-[#1d1d1d]">
              <p>Material: <span className="text-white">{item.material}</span></p>
              <p>Frame: <span className="text-white">{item.frame}</span></p>
            </div>
          </div>

          <div className="text-[10px] uppercase tracking-[0.14em] text-[#888]">
            UI VALIDATED VIA SELENIUM CROSS-BROWSER SUITE
          </div>
        </div>
      </div>
    </div>
  );
}

function GazuDemo() {
  const cats = ['MEN', 'WOMEN', 'OUTERWEAR'];
  const items = {
    MEN: { name: 'Noir Twill Overshirt', price: '₹1,899', img: '/images/gazu/prod-2.jpg' },
    WOMEN: { name: 'Obsidian Storm-Flap Trench', price: '₹2,999', img: '/images/gazu/cat-women.jpg' },
    OUTERWEAR: { name: 'Olive Belted Leather Trench', price: '₹3,899', img: '/images/gazu/catalog/gz-9-slide1.jpg' },
  };
  const [cat, setCat] = useState('MEN');
  const [bagCount, setBagCount] = useState(0);
  const item = items[cat];

  return (
    <div className="border border-[#242424] bg-[#e6e4de] text-[#111] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#d4d1c9] bg-[#eceae4] text-[10px] uppercase tracking-[0.16em]">
        <span className="font-bold text-[#0c0c0c]">GAZU STOREFRONT</span>
        <span className="font-semibold">CART ({bagCount})</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 relative min-h-[210px] bg-[#dbd8d0]">
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="md:col-span-6 p-4 sm:p-5 bg-[#e6e4de] flex flex-col justify-between space-y-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#5c5a54] mb-2">
              SELECT CATEGORY
            </p>
            <div className="flex gap-2 mb-4">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    cat === c
                      ? 'border-[#0d0d0d] bg-[#0d0d0d] text-white'
                      : 'border-[#c8c5bc] text-[#444] hover:border-black'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <h4 className="text-sm font-semibold text-[#111]">{item.name}</h4>
            <p className="text-xs font-semibold text-[#111] mt-1">{item.price}</p>
          </div>

          <button
            type="button"
            onClick={() => setBagCount((c) => c + 1)}
            className="w-full py-2 bg-[#0d0d0d] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

const INITIAL_TESTS = [
  { id: 't1', suite: 'UI E2E', name: 'auth/session-refresh.spec.ts', duration: '412ms' },
  { id: 't2', suite: 'UI E2E', name: 'checkout/kinfolk-cart-totals.spec.ts', duration: '685ms' },
  { id: 't3', suite: 'API', name: 'contracts/orders-schema.spec.ts', duration: '94ms' },
  { id: 't4', suite: 'API', name: 'contracts/rate-limit-guard.spec.ts', duration: '128ms' },
  { id: 't5', suite: 'SMOKE', name: 'responsive/mobile-drawer.spec.ts', duration: '310ms' },
];

function SentinelQaDemo() {
  const [filter, setFilter] = useState('ALL');
  const [running, setRunning] = useState(false);
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(INITIAL_TESTS.map((t) => [t.id, 'pass']))
  );
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const visibleTests =
    filter === 'ALL' ? INITIAL_TESTS : INITIAL_TESTS.filter((t) => t.suite === filter);

  const passedCount = visibleTests.filter((t) => statuses[t.id] === 'pass').length;

  const handleRunSuite = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    setRunning(true);
    setStatuses((prev) => {
      const next = { ...prev };
      visibleTests.forEach((t) => {
        next[t.id] = 'wait';
      });
      return next;
    });

    visibleTests.forEach((t, idx) => {
      const startId = setTimeout(() => {
        setStatuses((prev) => ({ ...prev, [t.id]: 'run' }));
      }, idx * 240);
      const endId = setTimeout(() => {
        setStatuses((prev) => ({ ...prev, [t.id]: 'pass' }));
        if (idx === visibleTests.length - 1) setRunning(false);
      }, idx * 240 + 210);
      timersRef.current.push(startId, endId);
    });
  };

  return (
    <div className="border border-[#242424] bg-[#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#1f1f1f] bg-[#101010]">
        <div className="flex items-center gap-2">
          {['ALL', 'UI E2E', 'API', 'SMOKE'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setFilter(tag)}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] border cursor-pointer ${
                filter === tag
                  ? 'border-[#d91e24] bg-[#d91e24] text-white'
                  : 'border-[#272727] bg-[#151515] text-[#9b9b9b] hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleRunSuite}
          disabled={running}
          className="px-3.5 py-1.5 bg-[#d91e24] hover:bg-[#b8161b] disabled:opacity-60 text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          {running ? 'RUNNING PARALLEL WORKERS...' : 'RUN TEST SUITE'}
        </button>
      </div>

      <div className="p-4 space-y-2 font-mono text-[11px]">
        {visibleTests.map((t) => {
          const st = statuses[t.id] || 'pass';
          return (
            <div
              key={t.id}
              className="flex items-center justify-between gap-3 px-3 py-2 border border-[#1d1d1d] bg-[#111111]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`text-[9px] px-1.5 py-0.5 uppercase tracking-wider shrink-0 ${
                    st === 'pass'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : st === 'run'
                      ? 'bg-[#d91e24]/20 text-[#d91e24] border border-[#d91e24]/40'
                      : 'bg-[#1c1c1c] text-[#777]'
                  }`}
                >
                  {st === 'pass' ? 'PASS' : st === 'run' ? 'RUN' : 'WAIT'}
                </span>
                <span className="text-[#e0e0e0] truncate">{t.name}</span>
              </div>
              <span className="text-[#888] shrink-0">{st === 'pass' ? t.duration : '—'}</span>
            </div>
          );
        })}
      </div>

      <div className="px-4 py-2.5 border-t border-[#1c1c1c] bg-[#0e0e0e] flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8d8d8d]">
        <span>
          STATUS: {running ? 'EXECUTING SHARDS (8X)' : `${passedCount}/${visibleTests.length} PASSED`}
        </span>
        <span className="text-emerald-400">0 FLAKY RETRIES</span>
      </div>
    </div>
  );
}

const SERVICES = [
  { name: 'api-gateway.service', cpu: '18%', mem: '312 MB', latency: '34 ms', status: 'HEALTHY' },
  { name: 'worker-queue.service', cpu: '24%', mem: '428 MB', latency: '62 ms', status: 'HEALTHY' },
  { name: 'postgres-primary', cpu: '14%', mem: '1.2 GB', latency: '8 ms', status: 'HEALTHY' },
];

const BASE_LOGS = [
  { level: 'INFO', msg: 'systemd[1]: Started api-gateway.service health probe.' },
  { level: 'INFO', msg: 'nginx[412]: 200 GET /api/v1/health 11ms' },
  { level: 'WARN', msg: 'worker[891]: queue depth reached 74% threshold; scaling consumers.' },
  { level: 'ERR', msg: 'upstream[204]: transient socket timeout on node-2; retry #1 succeeded.' },
];

function PulseOpsDemo() {
  const [selectedService, setSelectedService] = useState(0);
  const [severity, setSeverity] = useState('ALL');
  const [recovered, setRecovered] = useState(false);

  const logs = recovered
    ? [
        ...BASE_LOGS,
        { level: 'INFO', msg: 'playbook[auto]: restarted worker pool & flushed stale sockets; SLA restored.' },
      ]
    : BASE_LOGS;

  const filteredLogs =
    severity === 'ALL' ? logs : logs.filter((entry) => entry.level === severity);

  const active = SERVICES[selectedService];

  return (
    <div className="border border-[#242424] bg-[#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#1f1f1f] bg-[#101010]">
        <div className="flex flex-wrap gap-1.5">
          {SERVICES.map((svc, idx) => (
            <button
              key={svc.name}
              type="button"
              onClick={() => setSelectedService(idx)}
              className={`px-2.5 py-1 text-[10px] font-mono border cursor-pointer ${
                selectedService === idx
                  ? 'border-[#d91e24] bg-[#d91e24]/15 text-white'
                  : 'border-[#262626] bg-[#141414] text-[#9b9b9b] hover:text-white'
              }`}
            >
              {svc.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setRecovered((r) => !r)}
          className="px-3 py-1 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
        >
          {recovered ? 'RESET TELEMETRY' : 'TRIGGER RUNBOOK'}
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-4 gap-2">
          <div className="border border-[#1f1f1f] bg-[#111] p-2.5">
            <p className="text-[9px] uppercase text-[#777]">CPU</p>
            <p className="font-display text-xl text-white mt-0.5">{active.cpu}</p>
          </div>
          <div className="border border-[#1f1f1f] bg-[#111] p-2.5">
            <p className="text-[9px] uppercase text-[#777]">MEMORY</p>
            <p className="font-display text-xl text-white mt-0.5">{active.mem}</p>
          </div>
          <div className="border border-[#1f1f1f] bg-[#111] p-2.5">
            <p className="text-[9px] uppercase text-[#777]">P95</p>
            <p className="font-display text-xl text-white mt-0.5">{active.latency}</p>
          </div>
          <div className="border border-[#1f1f1f] bg-[#111] p-2.5">
            <p className="text-[9px] uppercase text-[#777]">STATE</p>
            <p className="font-display text-xl text-emerald-400 mt-0.5">{active.status}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#888]">
              SYSTEM LOG STREAM
            </span>
            <div className="flex gap-1.5">
              {['ALL', 'INFO', 'WARN', 'ERR'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSeverity(lvl)}
                  className={`px-2 py-0.5 text-[9px] uppercase border cursor-pointer ${
                    severity === lvl
                      ? 'border-[#d91e24] bg-[#d91e24] text-white'
                      : 'border-[#252525] text-[#8f8f8f]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 font-mono text-[11px] bg-[#0d0d0d] border border-[#1d1d1d] p-3">
            {filteredLogs.map((entry, idx) => (
              <p key={`${entry.level}-${idx}`} className="leading-relaxed">
                <span
                  className={
                    entry.level === 'ERR'
                      ? 'text-[#d91e24] font-semibold'
                      : entry.level === 'WARN'
                      ? 'text-amber-400 font-semibold'
                      : 'text-emerald-400 font-semibold'
                  }
                >
                  [{entry.level}]
                </span>{' '}
                <span className="text-[#c8c8c8]">{entry.msg}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const ENDPOINTS = [
  {
    method: 'GET',
    path: '/api/v1/health',
    status: '200 OK',
    latency: '14ms',
    response: '{\n  "status": "ok",\n  "uptime": "99.98%",\n  "db": "connected",\n  "workers": 8\n}',
  },
  {
    method: 'POST',
    path: '/api/v1/orders',
    status: '201 CREATED',
    latency: '38ms',
    response: '{\n  "orderId": "ord_9482",\n  "sku": "KINFOLK-VASE-01",\n  "validated": true,\n  "schemaCheck": "passed",\n  "total": 49\n}',
  },
  {
    method: 'GET',
    path: '/api/v1/metrics',
    status: '200 OK',
    latency: '21ms',
    response: '{\n  "p95LatencyMs": 38,\n  "errorRate": "0.02%",\n  "requestsPerMin": 1420\n}',
  },
];

function ApiForgeDemo() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(0);
  const [hitCount, setHitCount] = useState(1);

  const ep = ENDPOINTS[selectedEndpoint];

  return (
    <div className="border border-[#242424] bg-[#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#1f1f1f] bg-[#101010]">
        <div className="flex flex-wrap gap-1.5">
          {ENDPOINTS.map((item, idx) => (
            <button
              key={item.path}
              type="button"
              onClick={() => {
                setSelectedEndpoint(idx);
                setHitCount((c) => c + 1);
              }}
              className={`px-2.5 py-1 text-[10px] font-mono border cursor-pointer ${
                selectedEndpoint === idx
                  ? 'border-[#d91e24] bg-[#d91e24]/15 text-white'
                  : 'border-[#252525] bg-[#141414] text-[#9b9b9b] hover:text-white'
              }`}
            >
              {item.method} {item.path}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setHitCount((c) => c + 1)}
          className="px-3 py-1 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
        >
          SEND REQUEST
        </button>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              {ep.status}
            </span>
            <span className="text-[#9c9c9c]">LATENCY: {ep.latency}</span>
          </div>
          <span className="text-[#7d7d7d]">CONTRACT ASSERTIONS: 6/6 PASSED · REQ #{hitCount}</span>
        </div>

        <pre className="bg-[#0e0e0e] border border-[#1f1f1f] p-3.5 text-[11px] font-mono text-[#e2e2e2] overflow-x-auto leading-relaxed">
          {ep.response}
        </pre>
      </div>
    </div>
  );
}

export default function ProjectLiveDemo({ project }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#9c9c9c]">
        <SparkleIcon className="w-3 h-3 text-[#d91e24]" />
        <span>INTERACTIVE PROJECT SANDBOX</span>
      </div>

      {project.slug === 'kinfolk-decor' && <KinfolkDemo />}
      {project.slug === 'woodcraft' && <WoodcraftDemo />}
      {project.slug === 'gazu' && <GazuDemo />}
      {project.slug === 'sentinel-qa' && <SentinelQaDemo />}
      {project.slug === 'pulseops-monitor' && <PulseOpsDemo />}
      {project.slug === 'apiforge-gateway' && <ApiForgeDemo />}
    </div>
  );
}
