import { useState } from 'react';

const ENDPOINTS = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/v1/health',
    desc: 'Service liveness, DB pool connectivity, and worker count probe.',
    defaultBody: '',
    status: '200 OK',
    latency: '14ms',
    response: { status: 'ok', uptime: '99.98%', postgres: 'connected', workers: 8 },
  },
  {
    id: 'create-order',
    method: 'POST',
    path: '/api/v1/orders',
    desc: 'Validates payload schema and creates an idempotent order record.',
    defaultBody: '{\n  "sku": "KINFOLK-VASE-01",\n  "qty": 1,\n  "currency": "USD"\n}',
    status: '201 CREATED',
    latency: '38ms',
    response: { orderId: 'ord_9482', validated: true, schemaCheck: 'passed', total: 49 },
  },
  {
    id: 'metrics',
    method: 'GET',
    path: '/api/v1/metrics',
    desc: 'Aggregated P95 gateway latency and contract assertion summary.',
    defaultBody: '',
    status: '200 OK',
    latency: '21ms',
    response: { p95LatencyMs: 38, errorRate: '0.02%', contractTestsPassing: 60 },
  },
];

const DOCKER_SNIPPET = `services:
  api:
    build: .
    ports: ["8080:8080"]
    depends_on: [postgres_test]
  postgres_test:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: apiforge_ci`;

function buildHeadersText(result, reqSeq) {
  const reqId = `req_7a8f${String(20 + reqSeq).padStart(2, '0')}c`;
  if (result.status.startsWith('429')) {
    return `content-type: application/json\nx-request-id: ${reqId}\nx-ratelimit-limit: 25\nx-ratelimit-remaining: 0\nretry-after: 15\ncache-control: no-store`;
  }
  if (result.status.startsWith('401')) {
    return `content-type: application/json\nx-request-id: ${reqId}\nwww-authenticate: Bearer realm="apiforge"\ncache-control: no-store`;
  }
  if (result.status.startsWith('400')) {
    return `content-type: application/json\nx-request-id: ${reqId}\nx-validation-status: rejected\nx-ratelimit-remaining: 23`;
  }
  return `content-type: application/json\nx-request-id: ${reqId}\nx-ratelimit-limit: 25\nx-ratelimit-remaining: ${Math.max(1, 25 - (reqSeq % 10))}\ncache-control: no-store`;
}

function buildContractsText(result) {
  const latencyNum = parseInt(result.latency, 10) || 0;
  const isOk = result.status.startsWith('2');
  const latencyCheck = latencyNum < 50 ? 'PASSED' : 'WARN';
  return [
    `HTTP Status Observed: ${result.status}`,
    `Guard / Schema Check: ${result.assertions}`,
    `Contract Outcome: ${isOk ? '2XX HAPPY PATH VERIFIED' : 'EXPECTED ERROR GUARD VERIFIED'}`,
    `P95 Latency (<50ms): ${latencyCheck} (${result.latency})`,
  ].join('\n');
}

export default function ApiForgeSite({ project }) {
  const [selectedEpId, setSelectedEpId] = useState('create-order');
  const [includeAuth, setIncludeAuth] = useState(true);
  const [requestBody, setRequestBody] = useState(ENDPOINTS[1].defaultBody);
  const [responseTab, setResponseTab] = useState('BODY');
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [copiedDocker, setCopiedDocker] = useState(false);
  const [reqCounter, setReqCounter] = useState(1);

  const initialResult = {
    id: 1,
    method: ENDPOINTS[1].method,
    path: ENDPOINTS[1].path,
    status: '201 CREATED',
    latency: '38ms',
    assertions: '6/6 CONTRACT ASSERTIONS PASSED',
    body: JSON.stringify(ENDPOINTS[1].response, null, 2),
  };

  const [lastResult, setLastResult] = useState(initialResult);
  const [history, setHistory] = useState([initialResult]);

  const ep = ENDPOINTS.find((item) => item.id === selectedEpId) || ENDPOINTS[0];

  const recordResult = (partial) => {
    const nextNum = reqCounter + 1;
    setReqCounter(nextNum);
    const full = { id: nextNum, ...partial };
    setLastResult(full);
    setHistory((prev) => [full, ...prev].slice(0, 6));
  };

  const handleSelectEndpoint = (item) => {
    setSelectedEpId(item.id);
    setRequestBody(item.defaultBody);
    recordResult({
      method: item.method,
      path: item.path,
      status: item.status,
      latency: item.latency,
      assertions: '6/6 CONTRACT ASSERTIONS PASSED',
      body: JSON.stringify(item.response, null, 2),
    });
  };

  const handleSend = () => {
    if (!includeAuth && ep.method === 'POST') {
      recordResult({
        method: ep.method,
        path: ep.path,
        status: '401 UNAUTHORIZED',
        latency: '6ms',
        assertions: 'AUTH GUARD VERIFIED (EXPECTED 401)',
        body: JSON.stringify(
          { error: 'UNAUTHORIZED', message: 'Missing Bearer token' },
          null,
          2
        ),
      });
      return;
    }

    if (ep.method === 'POST') {
      try {
        const parsed = JSON.parse(requestBody);
        if (!parsed.sku || typeof parsed.qty !== 'number') {
          recordResult({
            method: ep.method,
            path: ep.path,
            status: '400 BAD REQUEST',
            latency: '9ms',
            assertions: 'SCHEMA VALIDATOR CAUGHT INVALID FIELD',
            body: JSON.stringify(
              { error: 'VALIDATION_ERROR', required: ['sku (string)', 'qty (number)'] },
              null,
              2
            ),
          });
          return;
        }
        recordResult({
          method: ep.method,
          path: ep.path,
          status: '201 CREATED',
          latency: '38ms',
          assertions: '6/6 CONTRACT ASSERTIONS PASSED',
          body: JSON.stringify(
            {
              orderId: `ord_${9482 + reqCounter}`,
              sku: parsed.sku,
              qty: parsed.qty,
              validated: true,
            },
            null,
            2
          ),
        });
      } catch {
        recordResult({
          method: ep.method,
          path: ep.path,
          status: '400 MALFORMED JSON',
          latency: '4ms',
          assertions: 'JSON PARSER REJECTED MALFORMED BODY',
          body: JSON.stringify({ error: 'INVALID_JSON_SYNTAX' }, null, 2),
        });
      }
      return;
    }

    recordResult({
      method: ep.method,
      path: ep.path,
      status: ep.status,
      latency: ep.latency,
      assertions: '6/6 CONTRACT ASSERTIONS PASSED',
      body: JSON.stringify(ep.response, null, 2),
    });
  };

  const handleTestRateLimit = () => {
    recordResult({
      method: ep.method,
      path: ep.path,
      status: '429 TOO MANY REQUESTS',
      latency: '3ms',
      assertions: 'SLIDING-WINDOW RATE GUARD TRIGGERED (RETRY-AFTER: 15s)',
      body: JSON.stringify(
        { error: 'RATE_LIMIT_EXCEEDED', limit: '25 req / 10s', retryAfterSeconds: 15 },
        null,
        2
      ),
    });
  };

  const handleCopyCurl = async () => {
    const authFlag = includeAuth ? ' \\\n  -H "Authorization: Bearer <token>"' : '';
    const bodyFlag =
      ep.method === 'POST'
        ? ` \\\n  -H "Content-Type: application/json" \\\n  -d '${requestBody.replace(/\n/g, ' ').replace(/\s+/g, ' ')}'`
        : '';
    const cmd = `curl -X ${ep.method} "https://api.apiforge.local${ep.path}"${authFlag}${bodyFlag}`;
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCurl(true);
      setTimeout(() => setCopiedCurl(false), 1800);
    } catch {
      setCopiedCurl(false);
    }
  };

  const handleFormatJson = () => {
    try {
      setRequestBody(JSON.stringify(JSON.parse(requestBody), null, 2));
    } catch {
      // keep user text if malformed
    }
  };

  const handleCopyDocker = async () => {
    try {
      await navigator.clipboard.writeText(DOCKER_SNIPPET);
      setCopiedDocker(true);
      setTimeout(() => setCopiedDocker(false), 1800);
    } catch {
      setCopiedDocker(false);
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f2f2f2]">
      {/* Developer Portal Bar */}
      <header className="sticky top-10 z-30 bg-[#08080a]/95 backdrop-blur-md border-b border-[#1f1f24]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('af-hero')}
            className="flex items-center gap-3 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
          >
            <span className="font-display text-2xl tracking-[0.08em] text-white hover:text-[#d91e24] transition-colors">
              APIFORGE
            </span>
            <span className="text-[10px] px-2 py-0.5 border border-[#2c2c34] text-[#d91e24] uppercase tracking-[0.14em]">
              v1.4 OPENAPI
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] text-[#9b9b9b]">
            <button
              type="button"
              onClick={() => scrollTo('af-explorer')}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              API EXPLORER
            </button>
            <button
              type="button"
              onClick={() => scrollTo('af-docker')}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              DOCKER &amp; CI
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollTo('af-explorer')}
            className="px-4 py-2 bg-[#d91e24] hover:bg-[#b8161b] hover:-translate-y-0.5 text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer"
          >
            OPEN PLAYGROUND
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="af-hero" className="scroll-mt-28 border-b border-[#1c1c22]">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#d91e24] mb-3">
              NODE.JS · SQL · CONTRACT TESTS
            </p>
            <h1 className="font-display text-5xl sm:text-6xl leading-[0.88] text-white">
              PREDICTABLE APIS WITH STRICT CONTRACT GUARANTEES
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#a3a3a3]">
              Clean layered Node.js REST service guarded by runtime payload validators, rate limiting, and 60+ automated integration tests in ephemeral Docker SQL containers.
            </p>
            <button
              type="button"
              onClick={() => scrollTo('af-explorer')}
              className="mt-8 px-6 py-3 bg-[#d91e24] hover:bg-[#b8161b] hover:-translate-y-0.5 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer"
            >
              TEST LIVE ENDPOINTS
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden border border-[#23232a] bg-[#0b0b0b] group">
              <img
                src={project.image}
                alt="ApiForge Modular Architecture Visual"
                className="w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive API Playground */}
      <section id="af-explorer" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16 border-b border-[#1c1c22]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#d91e24]">
              LIVE CONTRACT SANDBOX
            </p>
            <h2 className="text-2xl font-semibold uppercase text-white mt-1">
              INTERACTIVE REST ENDPOINT TESTER
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleTestRateLimit}
              className="px-3 py-1.5 border border-[#d91e24]/60 text-[#ff6f73] hover:bg-[#d91e24] hover:text-white text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              TEST 429 GUARD
            </button>
            <label className="flex items-center gap-2 text-xs text-[#cfcfcf] border border-[#26262e] bg-[#101014] px-3 py-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAuth}
                onChange={(e) => setIncludeAuth(e.target.checked)}
                className="accent-[#d91e24]"
              />
              <span>Bearer Auth</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2.5">
              {ENDPOINTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEndpoint(item)}
                  className={`w-full text-left p-4 border transition-all cursor-pointer ${
                    selectedEpId === item.id
                      ? 'border-[#d91e24] bg-[#140e10] -translate-y-0.5'
                      : 'border-[#202026] bg-[#0d0d10] hover:border-[#3c3c48] hover:-translate-y-0.5'
                  }`}
                >
                  <p className="font-mono text-xs text-white">
                    <span className="text-[#d91e24] font-semibold mr-2">{item.method}</span>
                    {item.path}
                  </p>
                  <p className="text-[11px] text-[#8d8d8d] mt-1.5">{item.desc}</p>
                </button>
              ))}
            </div>

            {/* Request History */}
            <div className="border border-[#1f1f26] bg-[#0b0c10] p-4 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#888]">
                REQUEST HISTORY ({history.length})
              </p>
              <div className="space-y-1.5">
                {history.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setLastResult(h)}
                    className={`w-full text-left px-2.5 py-1.5 border font-mono text-[10px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      lastResult.id === h.id
                        ? 'border-[#d91e24]/60 bg-[#151012] text-white'
                        : 'border-[#1d1f26] bg-[#101116] text-[#9b9b9b] hover:text-white'
                    }`}
                  >
                    <span className="truncate">
                      <span className="text-[#d91e24] mr-1">{h.method}</span>
                      {h.path}
                    </span>
                    <span
                      className={`shrink-0 ${
                        h.status.startsWith('2') ? 'text-emerald-400' : 'text-[#ff6f73]'
                      }`}
                    >
                      {h.status.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 border border-[#222229] bg-[#0c0c10] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1d1d24] pb-3">
              <span className="font-mono text-xs text-white truncate">
                {ep.method} https://api.apiforge.local{ep.path}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyCurl}
                  className="px-3 py-1.5 border border-[#2b2e37] hover:border-white text-[10px] uppercase tracking-[0.14em] text-[#cfcfcf] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedCurl ? 'COPIED CURL ✓' : 'COPY CURL'}
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  className="px-4 py-1.5 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  SEND REQUEST
                </button>
              </div>
            </div>

            {ep.method === 'POST' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#888]">
                    EDITABLE JSON BODY (REMOVE &quot;sku&quot; TO TEST 400 GUARD)
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleFormatJson}
                      className="text-[9px] uppercase tracking-[0.12em] text-[#9b9b9b] hover:text-white cursor-pointer"
                    >
                      FORMAT JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => setRequestBody(ep.defaultBody)}
                      className="text-[9px] uppercase tracking-[0.12em] text-[#9b9b9b] hover:text-white cursor-pointer"
                    >
                      RESET
                    </button>
                  </div>
                </div>
                <textarea
                  rows={5}
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="w-full bg-[#111116] border border-[#272730] focus:border-[#d91e24] outline-none p-3 font-mono text-xs text-[#e5e5e5]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <div className="flex items-center gap-3">
                <span
                  className={`px-2 py-0.5 border ${
                    lastResult.status.startsWith('2')
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                      : 'bg-[#d91e24]/15 border-[#d91e24]/40 text-[#ff6f73]'
                  }`}
                >
                  {lastResult.status}
                </span>
                <span className="text-[#999]">LATENCY: {lastResult.latency}</span>
              </div>

              <div className="flex gap-1.5">
                {['BODY', 'HEADERS', 'CONTRACTS'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setResponseTab(tab)}
                    className={`px-2 py-0.5 text-[9px] border transition-colors cursor-pointer ${
                      responseTab === tab
                        ? 'border-[#d91e24] bg-[#d91e24] text-white'
                        : 'border-[#272730] text-[#9a9a9a] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <pre className="bg-[#101014] border border-[#1d1d24] p-4 font-mono text-xs text-[#e4e4e4] overflow-x-auto leading-relaxed">
              {responseTab === 'BODY' && lastResult.body}
              {responseTab === 'HEADERS' &&
                (lastResult.realHeaders
                  ? Object.entries(lastResult.realHeaders)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join('\n')
                  : buildHeadersText(lastResult, lastResult.id || reqCounter))}
              {responseTab === 'CONTRACTS' && buildContractsText(lastResult)}
            </pre>
          </div>
        </div>
      </section>

      {/* Docker Integration */}
      <section id="af-docker" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#d91e24]">
              EPHEMERAL TEST ENVIRONMENT
            </p>
            <h2 className="text-2xl font-semibold uppercase text-white mt-1">
              ISOLATED DOCKER COMPOSE PIPELINE
            </h2>
            <p className="text-xs leading-relaxed text-[#9e9e9e] mt-3">
              Spins up an isolated PostgreSQL container, runs schema migrations, seeds deterministic fixtures, and executes all 60+ contract assertions cleanly before teardown.
            </p>
          </div>

          <div className="lg:col-span-6 border border-[#222229] bg-[#0b0c0f]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1d1f26]">
              <span className="font-mono text-xs text-[#9b9b9b]">docker-compose.test.yml</span>
              <button
                type="button"
                onClick={handleCopyDocker}
                className="text-[10px] uppercase tracking-[0.14em] border border-[#2b2e37] hover:border-[#d91e24] px-2.5 py-1 text-[#d0d0d0] hover:text-white transition-colors cursor-pointer"
              >
                {copiedDocker ? 'COPIED!' : 'COPY'}
              </button>
            </div>
            <pre className="p-4 font-mono text-xs text-[#e0e0e0]">{DOCKER_SNIPPET}</pre>
          </div>
        </div>
      </section>
    </div>
  );
}
