import { useEffect, useRef, useState } from 'react';

const INITIAL_SPECS = [
  {
    id: 'spec-1',
    suite: 'UI E2E',
    file: 'tests/auth/session-refresh.spec.ts',
    plainDesc: 'Verifies users stay signed in smoothly when their session token refreshes.',
    browser: 'Chromium 134',
    steps: [
      { label: 'POST /api/auth/login -> 200 OK', ms: 68 },
      { label: 'Assert access token cookie & expiry header', ms: 14 },
      { label: 'Simulate silent refresh & navigate /dashboard', ms: 210 },
      { label: 'Verify authenticated navigation state', ms: 120 },
    ],
    network: {
      method: 'POST',
      endpoint: '/api/auth/refresh',
      status: 200,
      reqJson: '{\n  "grantType": "refresh_token",\n  "client": "web-app"\n}',
      resJson: '{\n  "tokenType": "Bearer",\n  "expiresIn": 900,\n  "rotated": true\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.068', msg: 'Auth cookie HttpOnly + Secure verified' },
      { level: 'info', time: '00:00.292', msg: 'Silent refresh succeeded without redirect flicker' },
    ],
    assertions: [
      { check: 'HTTP status equals 200', expected: '200', actual: '200' },
      { check: 'Token rotation flag enabled', expected: 'true', actual: 'true' },
      { check: 'Dashboard heading visible', expected: 'visible', actual: 'visible' },
    ],
    failureMock: {
      stepIdx: 2,
      errorTitle: 'TokenRefreshTimeoutError',
      expected: '200 OK within 250ms',
      actual: '504 Gateway Timeout (1204ms)',
      consoleError: 'Unhandled rejection: refresh cookie missing SameSite=Lax header',
      recoversOnRetry: true,
    },
  },
  {
    id: 'spec-2',
    suite: 'UI E2E',
    file: 'tests/checkout/kinfolk-cart-totals.spec.ts',
    plainDesc: 'Checks Kinfolk decor subtotal, KINFOLK15 promo math, and order confirmation.',
    browser: 'WebKit 18',
    steps: [
      { label: 'Seed decor SKU via API fixture', ms: 82 },
      { label: 'Select Ribbed Ceramic Vase + Textured Cushion', ms: 195 },
      { label: 'Apply promo KINFOLK15 & assert 15% savings', ms: 112 },
      { label: 'Submit checkout idempotency check -> 201 Created', ms: 296 },
    ],
    network: {
      method: 'POST',
      endpoint: '/api/v1/checkout/orders',
      status: 201,
      reqJson: '{\n  "items": ["ribbed-vase", "textured-cushion"],\n  "promo": "KINFOLK15"\n}',
      resJson: '{\n  "orderId": "KF-2025-8492",\n  "subtotal": 88.0,\n  "discount": 13.2,\n  "total": 74.8\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.120', msg: 'Seeded 2 decor SKUs into isolated worker cart' },
      { level: 'info', time: '00:00.389', msg: 'Promo KINFOLK15 applied (-$13.20)' },
    ],
    assertions: [
      { check: 'Cart subtotal equals $88.00', expected: '88.00', actual: '88.00' },
      { check: 'Discount equals 15%', expected: '13.20', actual: '13.20' },
      { check: 'Final total matches server', expected: '74.80', actual: '74.80' },
    ],
    failureMock: {
      stepIdx: 2,
      errorTitle: 'AssertionError: expect(received).toBe(expected)',
      expected: '$74.80',
      actual: '$88.00 (stale discount state before re-render)',
      consoleError: 'Cart pricing mismatch detected after async promo validation',
      recoversOnRetry: false,
    },
  },
  {
    id: 'spec-3',
    suite: 'UI E2E',
    file: 'tests/catalog/gazu-multi-slide.spec.ts',
    plainDesc: 'Tests GAZU 16-item filtering, per-card multi-slide switching, and size selection.',
    browser: 'Firefox 136',
    steps: [
      { label: 'Load /gazu & verify 16 unique primary images', ms: 164 },
      { label: 'Click card › arrow to switch Look 01 -> Angle 02', ms: 118 },
      { label: 'Filter BEAUTY category -> assert 4 items & ml sizes', ms: 96 },
      { label: 'Add 50ml Extrait EDP to cart drawer', ms: 142 },
    ],
    network: {
      method: 'GET',
      endpoint: '/api/v1/catalog?brand=gazu',
      status: 200,
      reqJson: '// GET request (no body)',
      resJson: '{\n  "totalItems": 16,\n  "uniqueImages": 32,\n  "categories": ["MEN","WOMEN","OUTERWEAR","BEAUTY"]\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.164', msg: 'Verified 0 duplicate src attributes across 16 cards' },
      { level: 'info', time: '00:00.378', msg: 'Beauty volume selectors rendered: 30ml / 50ml / 100ml' },
    ],
    assertions: [
      { check: 'Unique primary images count', expected: '16', actual: '16' },
      { check: 'Slide counter updated', expected: '2/3', actual: '2/3' },
      { check: 'Beauty category card count', expected: '4', actual: '4' },
    ],
    failureMock: {
      stepIdx: 1,
      errorTitle: 'LocatorTimeoutError',
      expected: 'Slide badge to read 2/3',
      actual: '1/3 (hover arrow intercepted click)',
      consoleError: 'Click intercepted by parent Quick View image overlay',
      recoversOnRetry: true,
    },
  },
  {
    id: 'spec-4',
    suite: 'UI E2E',
    file: 'tests/configurator/woodcraft-swatches.spec.ts',
    plainDesc: 'Verifies Woodcraft fabric and timber changes swap the chair preview and price.',
    browser: 'Chromium 134',
    steps: [
      { label: 'Navigate #wc-custom Bespoke Studio', ms: 110 },
      { label: 'Select Warm Oat Bouclé + Smoked Oak legs', ms: 148 },
      { label: 'Assert preview src = soren-oat-oak.jpg', ms: 76 },
      { label: 'Verify price updated to $1,280 & add to cart', ms: 105 },
    ],
    network: {
      method: 'POST',
      endpoint: '/api/v1/bespoke/quote',
      status: 200,
      reqJson: '{\n  "model": "soren-chair",\n  "fabric": "oat",\n  "timber": "oak"\n}',
      resJson: '{\n  "asset": "soren-oat-oak.jpg",\n  "price": 1280,\n  "leadWeeks": "2-3"\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.258', msg: 'Image swap decoded cleanly in 14ms (no layout shift)' },
    ],
    assertions: [
      { check: 'Preview asset matches selection', expected: 'soren-oat-oak.jpg', actual: 'soren-oat-oak.jpg' },
      { check: 'Calculated total matches rules', expected: '$1,280', actual: '$1,280' },
    ],
    failureMock: {
      stepIdx: 2,
      errorTitle: 'ImageAssetMismatchError',
      expected: 'soren-oat-oak.jpg',
      actual: 'woodcraft-chair.jpg (stale cached asset)',
      consoleError: 'Warning: image src did not react to selectedFabric state change',
      recoversOnRetry: false,
    },
  },
  {
    id: 'spec-5',
    suite: 'API',
    file: 'tests/contracts/orders-schema.spec.ts',
    plainDesc: 'Validates order API JSON strictly matches schema and rejects bad SKUs cleanly.',
    browser: 'API Context',
    steps: [
      { label: 'Validate JSON schema for POST /api/v1/orders', ms: 38 },
      { label: 'Assert invalid SKU returns 400 with field error', ms: 32 },
      { label: 'Verify zero sensitive fields leaked in payload', ms: 24 },
    ],
    network: {
      method: 'POST',
      endpoint: '/api/v1/orders',
      status: 400,
      reqJson: '{\n  "sku": "INVALID-SKU-999",\n  "qty": 1\n}',
      resJson: '{\n  "error": "INVALID_SKU",\n  "field": "sku",\n  "status": 400\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.038', msg: 'Ajv schema draft-2020 validation passed' },
      { level: 'info', time: '00:00.094', msg: 'PII guard: 0 leaked internal fields' },
    ],
    assertions: [
      { check: 'Invalid SKU returns HTTP 400', expected: '400', actual: '400' },
      { check: 'Error includes field key', expected: 'sku', actual: 'sku' },
    ],
    failureMock: {
      stepIdx: 0,
      errorTitle: 'SchemaValidationError',
      expected: 'required string field "orderId"',
      actual: 'undefined (breaking API contract change)',
      consoleError: 'ERROR: Response schema drifted from OpenAPI v1.4 spec',
      recoversOnRetry: false,
    },
  },
  {
    id: 'spec-6',
    suite: 'API',
    file: 'tests/contracts/rate-limit-guard.spec.ts',
    plainDesc: 'Sends 25 rapid requests to confirm the API blocks abuse with HTTP 429.',
    browser: 'API Context',
    steps: [
      { label: 'Dispatch 25 concurrent burst requests', ms: 74 },
      { label: 'Assert 429 Too Many Requests + Retry-After header', ms: 54 },
    ],
    network: {
      method: 'GET',
      endpoint: '/api/v1/health (×25 burst)',
      status: 429,
      reqJson: '// 25 concurrent requests via Promise.all',
      resJson: '{\n  "error": "RATE_LIMITED",\n  "retryAfterSec": 10,\n  "blocked": 5\n}',
    },
    consoleLogs: [
      { level: 'warn', time: '00:00.081', msg: 'Throttle engaged on request #21 (expected behavior)' },
    ],
    assertions: [
      { check: 'Burst returns HTTP 429', expected: '429', actual: '429' },
      { check: 'Retry-After header present', expected: '10', actual: '10' },
    ],
    failureMock: {
      stepIdx: 1,
      errorTitle: 'RateLimitBypassError',
      expected: 'HTTP 429 after 20 req/s',
      actual: '25/25 returned 200 OK',
      consoleError: 'Redis sliding-window counter unreachable — failing open',
      recoversOnRetry: true,
    },
  },
  {
    id: 'spec-7',
    suite: 'SMOKE',
    file: 'tests/smoke/responsive-nav.spec.ts',
    plainDesc: 'Ensures zero horizontal overflow and working drawers on mobile screens.',
    browser: 'Mobile Chrome',
    steps: [
      { label: 'Mount 390×844 mobile viewport', ms: 90 },
      { label: 'Verify zero horizontal scroll overflow', ms: 84 },
      { label: 'Open drawer & jump to contact anchor', ms: 136 },
    ],
    network: {
      method: 'GET',
      endpoint: '/',
      status: 200,
      reqJson: '// Document load (390×844 viewport)',
      resJson: '{\n  "scrollWidth": 390,\n  "innerWidth": 390,\n  "overflowX": false\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.174', msg: 'Viewport check: scrollWidth === clientWidth (390px)' },
    ],
    assertions: [
      { check: 'Zero horizontal overflow', expected: '390px', actual: '390px' },
      { check: 'Mobile menu opens smoothly', expected: 'open', actual: 'open' },
    ],
    failureMock: {
      stepIdx: 1,
      errorTitle: 'OverflowAssertionError',
      expected: 'scrollWidth <= 390',
      actual: '418px (+28px overflow on header CTA)',
      consoleError: 'Layout overflow detected on 390px viewport',
      recoversOnRetry: true,
    },
  },
  {
    id: 'spec-8',
    suite: 'SMOKE',
    file: 'tests/smoke/portfolio-scroll-spy.spec.ts',
    plainDesc: 'Confirms the side rail number tracks sections 01–06 accurately as you scroll.',
    browser: 'Chromium 134',
    steps: [
      { label: 'Load hero section & assert rail shows 01', ms: 62 },
      { label: 'Scroll through sections 02–05 & check updates', ms: 148 },
      { label: 'Scroll to bottom footer & assert rail shows 06', ms: 70 },
    ],
    network: {
      method: 'GET',
      endpoint: '/#page-contact',
      status: 200,
      reqJson: '// Scroll-spy RAF verification',
      resJson: '{\n  "positions": ["01","02","03","04","05","06"],\n  "mismatches": 0\n}',
    },
    consoleLogs: [
      { level: 'info', time: '00:00.280', msg: 'All 6 section indices matched visible viewport slices' },
    ],
    assertions: [
      { check: 'Top position indicator', expected: '01', actual: '01' },
      { check: 'Bottom position indicator', expected: '06', actual: '06' },
    ],
    failureMock: {
      stepIdx: 1,
      errorTitle: 'ScrollSpyMismatchError',
      expected: '02 (Selected Projects)',
      actual: '04 (stale IntersectionObserver entry)',
      consoleError: 'Rail indicator drifted from dominant viewport section',
      recoversOnRetry: true,
    },
  },
];

const SUITES = ['ALL', 'UI E2E', 'API', 'SMOKE'];
const BROWSERS = ['ALL', 'Chromium 134', 'WebKit 18', 'Firefox 136', 'Mobile Chrome', 'API Context'];

const CONFIG_SNIPPET = `export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: { trace: 'on-first-retry' },
  reporter: process.env.CI ? 'blob' : 'html',
});`;

function buildInitialStates(specs) {
  const map = {};
  specs.forEach((s) => {
    const totalMs = s.steps.reduce((acc, st) => acc + st.ms, 0);
    map[s.id] = { status: 'pass', durationMs: totalMs, attempt: 1, failedStep: null, errorInfo: null };
  });
  return map;
}

function getStatusBadgeClass(status) {
  if (status === 'pass') return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35';
  if (status === 'flaky') return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
  if (status === 'fail') return 'bg-red-500/20 text-red-400 border-red-500/45';
  if (status === 'retrying') return 'bg-amber-500/20 text-amber-300 border-amber-500/45';
  return 'bg-[#d91e24]/20 text-[#ff6f73] border-[#d91e24]/45';
}

function getStatusLabel(status) {
  if (status === 'pass') return 'PASS';
  if (status === 'flaky') return 'FLAKY ✓';
  if (status === 'fail') return 'FAIL';
  if (status === 'retrying') return 'RETRY #1';
  if (status === 'running') return 'RUN';
  return 'IDLE';
}

export default function SentinelSite({ project }) {
  const [specs, setSpecs] = useState(INITIAL_SPECS);
  const [specStates, setSpecStates] = useState(() => buildInitialStates(INITIAL_SPECS));
  const [suiteFilter, setSuiteFilter] = useState('ALL');
  const [browserFilter, setBrowserFilter] = useState('ALL');
  const [selectedSpecId, setSelectedSpecId] = useState('spec-1');
  const [shards, setShards] = useState(8);
  const [failureMode, setFailureMode] = useState(false);
  const [running, setRunning] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const [traceModalOpen, setTraceModalOpen] = useState(false);
  const [traceTab, setTraceTab] = useState('timeline');
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customForm, setCustomForm] = useState({
    name: 'custom-health-check.spec.ts',
    desc: 'Checks endpoint availability and JSON response under latency budget.',
    suite: 'API',
    browser: 'API Context',
    endpoint: '/api/v1/health',
    expectedStatus: '200',
    maxLatency: '250',
    tryLiveFetch: false,
  });
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (traceModalOpen || customModalOpen) {
        e.stopImmediatePropagation();
        setTraceModalOpen(false);
        setCustomModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [traceModalOpen, customModalOpen]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const visibleSpecs = specs.filter((s) => {
    const matchSuite = suiteFilter === 'ALL' || s.suite === suiteFilter;
    const matchBrowser = browserFilter === 'ALL' || s.browser === browserFilter;
    return matchSuite && matchBrowser;
  });

  const selectedSpec =
    visibleSpecs.find((s) => s.id === selectedSpecId) ||
    specs.find((s) => s.id === selectedSpecId) ||
    visibleSpecs[0] ||
    specs[0];

  const selectedState = specStates[selectedSpec.id] || {
    status: 'pass',
    durationMs: selectedSpec.steps.reduce((a, b) => a + b.ms, 0),
    attempt: 1,
    failedStep: null,
    errorInfo: null,
  };

  const executeSingleSpec = (spec, delayOffset = 0, forceChaos = failureMode, onDone) => {
    const jitter = () => 0.9 + Math.random() * 0.22;
    const baseMs = Math.round(
      spec.steps.reduce((acc, st) => acc + st.ms, 0) * jitter()
    );

    const startTimer = setTimeout(() => {
      setSpecStates((prev) => ({
        ...prev,
        [spec.id]: {
          status: 'running',
          durationMs: 0,
          attempt: 1,
          failedStep: null,
          errorInfo: null,
        },
      }));
    }, delayOffset);
    timersRef.current.push(startTimer);

    const liveUrl =
      spec.tryLiveFetch && /^https?:\/\//i.test(spec.network.endpoint);

    if (liveUrl) {
      const liveTimer = setTimeout(async () => {
        const t0 = performance.now();
        try {
          const res = await fetch(spec.network.endpoint, { method: 'GET' });
          const elapsed = Math.round(performance.now() - t0);
          const ok = String(res.status) === String(spec.network.status);
          setSpecStates((prev) => ({
            ...prev,
            [spec.id]: {
              status: ok ? 'pass' : 'fail',
              durationMs: elapsed,
              attempt: 1,
              failedStep: ok ? null : 1,
              errorInfo: ok
                ? null
                : {
                    errorTitle: `HTTPStatusError`,
                    expected: `${spec.network.status}`,
                    actual: `${res.status}`,
                    consoleError: `Endpoint returned unexpected HTTP ${res.status}`,
                  },
            },
          }));
        } catch (err) {
          const elapsed = Math.round(performance.now() - t0);
          setSpecStates((prev) => ({
            ...prev,
            [spec.id]: {
              status: 'fail',
              durationMs: elapsed,
              attempt: 1,
              failedStep: 1,
              errorInfo: {
                errorTitle: 'Network / CORS Notice',
                expected: `${spec.network.status} OK from browser fetch`,
                actual: err?.message || 'Blocked by CORS or offline',
                consoleError:
                  'Live browser fetch failed (target server must allow CORS headers)',
              },
            },
          }));
        }
        onDone?.();
      }, delayOffset + 220);
      timersRef.current.push(liveTimer);
      return;
    }

    if (forceChaos && spec.failureMock) {
      const failTimer = setTimeout(() => {
        setSpecStates((prev) => ({
          ...prev,
          [spec.id]: {
            status: 'fail',
            durationMs: baseMs + 140,
            attempt: 1,
            failedStep: spec.failureMock.stepIdx,
            errorInfo: spec.failureMock,
          },
        }));

        if (spec.failureMock.recoversOnRetry) {
          const retryStart = setTimeout(() => {
            setSpecStates((prev) => ({
              ...prev,
              [spec.id]: {
                status: 'retrying',
                durationMs: 0,
                attempt: 2,
                failedStep: null,
                errorInfo: spec.failureMock,
              },
            }));
          }, 360);
          timersRef.current.push(retryStart);

          const retryFinish = setTimeout(() => {
            setSpecStates((prev) => ({
              ...prev,
              [spec.id]: {
                status: 'flaky',
                durationMs: baseMs,
                attempt: 2,
                failedStep: null,
                errorInfo: spec.failureMock,
              },
            }));
            onDone?.();
          }, 780);
          timersRef.current.push(retryFinish);
        } else {
          onDone?.();
        }
      }, delayOffset + 280);
      timersRef.current.push(failTimer);
      return;
    }

    const doneTimer = setTimeout(() => {
      setSpecStates((prev) => ({
        ...prev,
        [spec.id]: {
          status: 'pass',
          durationMs: baseMs,
          attempt: 1,
          failedStep: null,
          errorInfo: null,
        },
      }));
      onDone?.();
    }, delayOffset + 260);
    timersRef.current.push(doneTimer);
  };

  const handleRunAll = () => {
    if (visibleSpecs.length === 0) return;
    clearTimers();
    setRunning(true);
    let completed = 0;

    visibleSpecs.forEach((spec, idx) => {
      executeSingleSpec(spec, idx * 140, failureMode, () => {
        completed += 1;
        if (completed >= visibleSpecs.length) {
          setRunning(false);
        }
      });
    });
  };

  const handleRerunSingle = (spec) => {
    clearTimers();
    setRunning(true);
    setSelectedSpecId(spec.id);
    executeSingleSpec(spec, 0, failureMode, () => {
      setRunning(false);
    });
  };

  const handleAddCustomSpec = (e) => {
    e.preventDefault();
    const id = `custom-${Date.now()}`;
    const safeFile = customForm.name.trim().startsWith('tests/')
      ? customForm.name.trim()
      : `tests/custom/${customForm.name.trim() || 'check.spec.ts'}`;
    const latencyNum = Math.max(40, parseInt(customForm.maxLatency, 10) || 250);
    const newSpec = {
      id,
      isCustom: true,
      tryLiveFetch: customForm.tryLiveFetch,
      suite: customForm.suite,
      file: safeFile,
      plainDesc: customForm.desc.trim() || 'Custom user-defined assertion check.',
      browser: customForm.browser,
      steps: [
        { label: `Dispatch request -> ${customForm.endpoint}`, ms: Math.round(latencyNum * 0.42) },
        { label: `Assert HTTP status === ${customForm.expectedStatus}`, ms: 24 },
        { label: `Assert response latency < ${latencyNum}ms`, ms: 18 },
      ],
      network: {
        method: 'GET',
        endpoint: customForm.endpoint.trim() || '/api/v1/health',
        status: Number(customForm.expectedStatus) || 200,
        reqJson: '// Custom test specification',
        resJson: `{\n  "endpoint": "${customForm.endpoint}",\n  "expectedStatus": ${customForm.expectedStatus},\n  "budgetMs": ${latencyNum}\n}`,
      },
      consoleLogs: [
        { level: 'info', time: '00:00.012', msg: `Registered custom spec ${safeFile}` },
      ],
      assertions: [
        { check: `Status equals ${customForm.expectedStatus}`, expected: customForm.expectedStatus, actual: customForm.expectedStatus },
        { check: `Latency under ${latencyNum}ms`, expected: `<${latencyNum}ms`, actual: `${Math.round(latencyNum * 0.5)}ms` },
      ],
      failureMock: {
        stepIdx: 1,
        errorTitle: 'CustomAssertionError',
        expected: `HTTP ${customForm.expectedStatus}`,
        actual: 'HTTP 503 Service Unavailable',
        consoleError: `Simulated fault injected on ${customForm.endpoint}`,
        recoversOnRetry: true,
      },
    };
    setSpecs((prev) => [newSpec, ...prev]);
    setSpecStates((prev) => ({
      ...prev,
      [id]: { status: 'pass', durationMs: Math.round(latencyNum * 0.42) + 42, attempt: 1, failedStep: null, errorInfo: null },
    }));
    setSuiteFilter('ALL');
    setBrowserFilter('ALL');
    setSelectedSpecId(id);
    setCustomModalOpen(false);
    executeSingleSpec(newSpec, 0, failureMode);
  };

  const handleRemoveCustom = (id) => {
    setSpecs((prev) => prev.filter((s) => s.id !== id));
    if (selectedSpecId === id) {
      setSelectedSpecId(INITIAL_SPECS[0].id);
    }
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG_SNIPPET);
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 1800);
    } catch {
      setCopiedConfig(false);
    }
  };

  const stats = visibleSpecs.reduce(
    (acc, sp) => {
      const st = specStates[sp.id]?.status || 'pass';
      if (st === 'pass') acc.passed += 1;
      else if (st === 'flaky') acc.flaky += 1;
      else if (st === 'fail') acc.failed += 1;
      acc.totalMs += specStates[sp.id]?.durationMs || 0;
      return acc;
    },
    { passed: 0, flaky: 0, failed: 0, totalMs: 0 }
  );

  const avgMs = visibleSpecs.length ? Math.round(stats.totalMs / visibleSpecs.length) : 0;
  const passRate = visibleSpecs.length
    ? Math.round(((stats.passed + stats.flaky) / visibleSpecs.length) * 1000) / 10
    : 0;

  const buildReportRows = () =>
    visibleSpecs.map((s, idx) => ({
      file: s.file,
      suite: s.suite,
      browser: s.browser,
      shard: `${(idx % shards) + 1}/${shards}`,
      status: specStates[s.id]?.status || 'pass',
      durationMs: specStates[s.id]?.durationMs || 0,
      attempts: specStates[s.id]?.attempt || 1,
    }));

  const handleCopyMarkdownReport = async () => {
    const rows = buildReportRows();
    const lines = [
      `# Sentinel QA Test Report (${passRate}% pass rate · ${shards} shards)`,
      `- Passed: ${stats.passed} | Flaky (retried): ${stats.flaky} | Failed: ${stats.failed} | Avg: ${avgMs}ms`,
      '',
      '| Spec | Suite | Browser | Shard | Status | Duration |',
      '| --- | --- | --- | --- | --- | --- |',
      ...rows.map(
        (r) =>
          `| \`${r.file}\` | ${r.suite} | ${r.browser} | ${r.shard} | ${r.status.toUpperCase()} | ${r.durationMs}ms |`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 1800);
    } catch {
      setCopiedReport(false);
    }
  };

  const handleDownloadJsonReport = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      failureMode,
      shards,
      summary: { ...stats, avgMs, passRate, totalSpecs: visibleSpecs.length },
      results: buildReportRows(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sentinel-qa-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectedSpecTotalMs = Math.max(
    1,
    selectedSpec.steps.reduce((acc, st) => acc + st.ms, 0)
  );

  // Dynamic shard assignment map across N shards
  const shardGroups = Array.from({ length: shards }, (_, shardIdx) => ({
    num: shardIdx + 1,
    items: visibleSpecs.filter((_, idx) => idx % shards === shardIdx),
  }));

  return (
    <div className="min-h-screen bg-[#08090b] text-[#f2f2f2]">
      {/* Platform Header */}
      <header className="sticky top-10 z-30 bg-[#08090b]/95 backdrop-blur-md border-b border-[#1e2025]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('sen-hero')}
            className="flex items-center gap-3 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
          >
            <span className="font-display text-2xl tracking-[0.08em] text-white hover:text-[#d91e24] transition-colors">
              SENTINEL QA
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 border uppercase tracking-[0.14em] tabular-nums ${
                stats.failed > 0
                  ? 'bg-red-500/15 border-red-500/35 text-red-400'
                  : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
              }`}
            >
              {passRate}% PASS
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] text-[#9b9b9b]">
            <button
              type="button"
              onClick={() => scrollTo('sen-runner')}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              LIVE RUNNER
            </button>
            <button
              type="button"
              onClick={() => scrollTo('sen-ci')}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              CI SHARDING
            </button>
            <button
              type="button"
              onClick={() => setCustomModalOpen(true)}
              className="hover:text-white transition-colors cursor-pointer px-1 py-0.5"
            >
              + ADD SPEC
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              scrollTo('sen-runner');
              handleRunAll();
            }}
            className="px-4 py-2 bg-[#d91e24] hover:bg-[#b8161b] hover:-translate-y-0.5 text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer"
          >
            {running ? 'RUNNING...' : 'RUN ALL SUITES'}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="sen-hero" className="scroll-mt-28 border-b border-[#1c1d22]">
        <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#d91e24] mb-3">
              SDET AUTOMATION ARCHITECTURE
            </p>
            <h1 className="font-display text-5xl sm:text-6xl leading-[0.88] text-white">
              SHIP ZERO-REGRESSION RELEASES AT {shards}X SPEED
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#a3a3a3]">
              Hybrid Playwright E2E + REST API contract automation designed with isolated worker fixtures,{' '}
              <code className="bg-[#16181f] border border-[#292d38] px-1.5 py-0.5 font-mono text-[12px] text-[#f0f0f0]">
                on-first-retry
              </code>{' '}
              traces, and merged CI HTML reports.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo('sen-runner')}
                className="px-6 py-3 bg-[#d91e24] hover:bg-[#b8161b] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer"
              >
                OPEN TEST WORKBENCH
              </button>
              <button
                type="button"
                onClick={() => {
                  setFailureMode(true);
                  scrollTo('sen-runner');
                }}
                className="px-5 py-3 border border-amber-500/40 hover:border-amber-400 text-amber-300 text-xs uppercase tracking-[0.14em] transition-all cursor-pointer"
              >
                TRY FAILURE MODE
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden border border-[#23252c] bg-[#0b0b0b] group">
              <img
                src={project.image}
                alt="Sentinel QA Automation Runner Visual"
                className="w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Live Test Runner & Trace Inspector */}
      <section id="sen-runner" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-14 border-b border-[#1c1d22]">
        {/* Header Row + Failure Mode + Custom Spec */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#d91e24]">
              INTERACTIVE WORKBENCH
            </p>
            <h2 className="text-2xl font-semibold uppercase tracking-[0.04em] text-white mt-1">
              PLAYWRIGHT + API TRACE INSPECTOR
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setFailureMode((prev) => !prev)}
              className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                failureMode
                  ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                  : 'border-[#272a32] bg-[#101216] text-[#9b9b9b] hover:text-white'
              }`}
            >
              {failureMode ? '● SIMULATE FAILURE: ON' : '○ SIMULATE FAILURE: OFF'}
            </button>

            <button
              type="button"
              onClick={() => setCustomModalOpen(true)}
              className="px-3 py-1.5 border border-[#d91e24]/70 text-[#ff6f73] hover:bg-[#d91e24] hover:text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              + ADD CUSTOM SPEC
            </button>
          </div>
        </div>

        {/* Live Suite Summary Bar + Export Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-5">
          {[
            { label: 'TOTAL SPECS', val: visibleSpecs.length, cls: 'text-white' },
            { label: 'PASSED', val: stats.passed, cls: 'text-emerald-400' },
            { label: 'FLAKY (RETRIED)', val: stats.flaky, cls: 'text-amber-300' },
            { label: 'FAILED', val: stats.failed, cls: 'text-red-400' },
            { label: 'AVG DURATION', val: `${avgMs}ms`, cls: 'text-[#e0e0e0]' },
            { label: 'PASS RATE', val: `${passRate}%`, cls: stats.failed > 0 ? 'text-red-400' : 'text-emerald-400' },
          ].map((kpi) => (
            <div key={kpi.label} className="border border-[#20232b] bg-[#0c0d10] px-3.5 py-2.5">
              <p className="text-[9px] uppercase tracking-[0.14em] text-[#808592]">{kpi.label}</p>
              <p className={`text-lg font-semibold tabular-nums mt-0.5 ${kpi.cls}`}>{kpi.val}</p>
            </div>
          ))}
        </div>

        {/* Filters Row: Suite + Browser + Export */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            {SUITES.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSuiteFilter(tag)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  suiteFilter === tag
                    ? 'border-[#d91e24] bg-[#d91e24] text-white'
                    : 'border-[#272a32] text-[#9b9b9b] hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}

            <select
              aria-label="Filter by browser or context"
              value={browserFilter}
              onChange={(e) => setBrowserFilter(e.target.value)}
              className="bg-[#101216] border border-[#272a32] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] text-[#d0d0d0] outline-none focus:border-[#d91e24] cursor-pointer"
            >
              {BROWSERS.map((b) => (
                <option key={b} value={b}>
                  {b === 'ALL' ? 'ALL BROWSERS' : b}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdownReport}
              className="px-3 py-1.5 border border-[#272a32] hover:border-white text-[10px] uppercase tracking-[0.14em] text-[#c8c8c8] hover:text-white transition-colors cursor-pointer"
            >
              {copiedReport ? 'COPIED MD ✓' : 'COPY REPORT'}
            </button>
            <button
              type="button"
              onClick={handleDownloadJsonReport}
              className="px-3 py-1.5 border border-[#272a32] hover:border-white text-[10px] uppercase tracking-[0.14em] text-[#c8c8c8] hover:text-white transition-colors cursor-pointer"
            >
              EXPORT JSON ↓
            </button>
          </div>
        </div>

        {/* Spec List + Step Waterfall Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 border border-[#22242b] bg-[#0c0d10] p-4 space-y-2.5">
            <div className="flex items-center justify-between border-b border-[#1c1e24] pb-3 mb-2">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#8d8d8d]">
                {running
                  ? 'EXECUTING SPECS LIVE...'
                  : `${visibleSpecs.length} SPECS SHOWN · CLICK ANY SPEC TO INSPECT`}
              </span>
              <button
                type="button"
                onClick={handleRunAll}
                disabled={running || visibleSpecs.length === 0}
                className="px-3.5 py-1.5 bg-[#d91e24] hover:bg-[#b8161b] disabled:opacity-60 text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                {running ? 'RUNNING...' : 'RUN SUITE'}
              </button>
            </div>

            {visibleSpecs.length === 0 ? (
              <div className="py-10 text-center text-xs text-[#8a8f9b] space-y-2">
                <p>No specs match this suite + browser filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSuiteFilter('ALL');
                    setBrowserFilter('ALL');
                  }}
                  className="px-3 py-1 border border-[#343844] text-white uppercase text-[10px] cursor-pointer"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              visibleSpecs.map((spec, idx) => {
                const st = specStates[spec.id] || { status: 'pass', durationMs: 0, attempt: 1 };
                const active = selectedSpec.id === spec.id;
                const shardLabel = `${(idx % shards) + 1}/${shards}`;
                return (
                  <div
                    key={spec.id}
                    onClick={() => setSelectedSpecId(spec.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSpecId(spec.id);
                      }
                    }}
                    className={`w-full text-left px-3.5 py-3 border transition-all cursor-pointer ${
                      active
                        ? 'border-[#d91e24] bg-[#141013]'
                        : 'border-[#1d1f26] bg-[#101216] hover:border-[#3c414f]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`text-[9px] font-semibold px-1.5 py-0.5 uppercase border shrink-0 ${getStatusBadgeClass(
                            st.status
                          )}`}
                        >
                          {getStatusLabel(st.status)}
                        </span>
                        <span className="font-mono text-xs truncate text-[#ececec]">
                          {spec.file}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0 text-[10px] text-[#888]">
                        <span className="hidden sm:inline px-1.5 py-0.5 bg-[#171a21] border border-[#252935] text-[#a6acb9]">
                          S{shardLabel}
                        </span>
                        <span className="tabular-nums w-12 text-right">
                          {st.status === 'running' || st.status === 'retrying'
                            ? '…'
                            : `${st.durationMs}ms`}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-[#8c919e]">
                      <span className="truncate">{spec.plainDesc}</span>
                      <div className="flex items-center gap-2 shrink-0 text-[9px] uppercase tracking-wider">
                        <span className="text-[#727784]">{spec.browser}</span>
                        {spec.isCustom && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveCustom(spec.id);
                            }}
                            className="text-red-400 hover:underline cursor-pointer"
                          >
                            DEL
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Step Waterfall & Failure Diff Panel */}
          <div className="lg:col-span-5 border border-[#22242b] bg-[#0c0d10] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#d91e24]">
                  TRACE WATERFALL · SHARD{' '}
                  {Math.max(
                    1,
                    (visibleSpecs.findIndex((s) => s.id === selectedSpec.id) % shards) + 1
                  )}
                  /{shards}
                </p>
                <span className="text-[10px] text-[#888]">
                  {selectedSpec.browser} · Attempt {selectedState.attempt}
                </span>
              </div>
              <h3 className="font-mono text-sm text-white break-all">{selectedSpec.file}</h3>
              <p className="text-xs text-[#9b9fa9] mt-1 mb-4">{selectedSpec.plainDesc}</p>

              <div className="space-y-2.5">
                {selectedSpec.steps.map((step, i) => {
                  const isFailedStep =
                    selectedState.status === 'fail' && selectedState.failedStep === i;
                  const pct = Math.max(8, Math.round((step.ms / selectedSpecTotalMs) * 100));
                  return (
                    <div
                      key={step.label}
                      className={`border px-3 py-2.5 font-mono text-[11px] space-y-1.5 ${
                        isFailedStep
                          ? 'border-red-500/50 bg-red-500/10 text-red-200'
                          : 'border-[#1d1f26] bg-[#111318] text-[#cfcfcf]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <span className={isFailedStep ? 'text-red-400' : 'text-emerald-400'}>
                            {isFailedStep ? '✕' : `0${i + 1}`}
                          </span>
                          <span className="leading-snug">{step.label}</span>
                        </div>
                        <span className="text-[10px] text-[#888] tabular-nums shrink-0">
                          {step.ms}ms
                        </span>
                      </div>
                      <div className="h-1 w-full bg-[#1d2028] overflow-hidden">
                        <div
                          className={isFailedStep ? 'h-full bg-red-500' : 'h-full bg-emerald-500/75'}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Error Diff Box when Failed or Flaky */}
              {selectedState.errorInfo &&
                (selectedState.status === 'fail' || selectedState.status === 'flaky') && (
                  <div
                    className={`mt-4 border p-3 font-mono text-[11px] space-y-1 ${
                      selectedState.status === 'fail'
                        ? 'border-red-500/40 bg-red-950/30 text-red-200'
                        : 'border-amber-500/35 bg-amber-950/20 text-amber-200'
                    }`}
                  >
                    <p className="font-semibold">
                      {selectedState.status === 'flaky'
                        ? 'ATTEMPT #1 FAILED → RECOVERED ON RETRY #1'
                        : selectedState.errorInfo.errorTitle}
                    </p>
                    <p className="text-emerald-300">- Expected: {selectedState.errorInfo.expected}</p>
                    <p className="text-red-300">+ Actual: {selectedState.errorInfo.actual}</p>
                  </div>
                )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#1c1e24] flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleRerunSingle(selectedSpec)}
                disabled={running}
                className="px-3.5 py-1.5 border border-[#2e313b] hover:border-white disabled:opacity-50 text-[10px] uppercase tracking-[0.14em] text-[#d0d0d0] transition-colors cursor-pointer"
              >
                {selectedState.status === 'running' || selectedState.status === 'retrying'
                  ? 'RE-RUNNING...'
                  : 'RE-RUN SPEC'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTraceTab('timeline');
                  setTraceModalOpen(true);
                }}
                className="px-3.5 py-1.5 bg-[#191c24] hover:bg-[#d91e24] border border-[#2e313b] hover:border-[#d91e24] text-[10px] uppercase tracking-[0.14em] text-white transition-colors cursor-pointer"
              >
                INSPECT TRACE SNAPSHOT
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CI Matrix Sharding Section with Dynamic Distribution */}
      <section id="sen-ci" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#d91e24]">
              CI MATRIX SHARDING
            </p>
            <h2 className="text-2xl font-semibold uppercase text-white">
              BLOB REPORTER &amp; MERGED HTML REPORTS
            </h2>
            <p className="text-xs leading-relaxed text-[#9e9e9e]">
              Distribute specs evenly across GitHub Actions runners using{' '}
              <code className="bg-[#16181f] border border-[#292d38] px-1.5 py-0.5 font-mono text-[11px] text-[#f0f0f0]">
                --shard=N/M
              </code>
              , upload blob artifacts regardless of failure, and merge into one unified report.
            </p>
            <div className="flex gap-2 pt-2">
              {[2, 4, 8].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setShards(n)}
                  className={`px-3.5 py-1.5 text-xs uppercase border transition-colors cursor-pointer ${
                    shards === n
                      ? 'border-[#d91e24] bg-[#d91e24] text-white'
                      : 'border-[#272a32] text-[#a0a0a0] hover:border-white hover:text-white'
                  }`}
                >
                  {n} SHARDS
                </button>
              ))}
            </div>
            <p className="text-xs text-emerald-400">
              Estimated CI wall-clock runtime with {shards} shards: ~
              {Math.max(1, Math.round(16 / shards))} min
            </p>
          </div>

          <div className="lg:col-span-7 border border-[#22242b] bg-[#0b0c0f]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1d1f26]">
              <span className="font-mono text-xs text-[#9b9b9b]">playwright.config.ts</span>
              <button
                type="button"
                onClick={handleCopyConfig}
                className="text-[10px] uppercase tracking-[0.14em] border border-[#2b2e37] hover:border-[#d91e24] px-2.5 py-1 text-[#d0d0d0] hover:text-white transition-colors cursor-pointer"
              >
                {copiedConfig ? 'COPIED!' : 'COPY CONFIG'}
              </button>
            </div>
            <pre className="p-4 font-mono text-xs text-[#e0e0e0] overflow-x-auto leading-relaxed">
              {CONFIG_SNIPPET}
            </pre>
          </div>
        </div>

        {/* Live Shard Matrix Visualization */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {shardGroups.map((g) => (
            <div key={g.num} className="border border-[#1f222a] bg-[#0c0d10] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[#d91e24] font-semibold">
                  RUNNER {g.num}/{shards}
                </span>
                <span className="text-[#787d8a]">{g.items.length} specs</span>
              </div>
              {g.items.length === 0 ? (
                <p className="text-[11px] font-mono text-[#5f6470]">Idle shard slot</p>
              ) : (
                g.items.map((item) => (
                  <p key={item.id} className="text-[10px] font-mono text-[#c5c9d3] truncate">
                    • {item.file.split('/').pop()}
                  </p>
                ))
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Tabbed Trace Viewer Modal */}
      {traceModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTraceModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl bg-[#0e1015] border border-[#282b34] overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1f222b] px-5 py-3.5">
              <span className="font-mono text-xs text-[#d91e24] truncate">
                TRACE VIEWER · {selectedSpec.file}
              </span>
              <button
                type="button"
                onClick={() => setTraceModalOpen(false)}
                className="text-xs uppercase tracking-[0.14em] text-[#9b9b9b] hover:text-white cursor-pointer shrink-0 ml-4"
              >
                CLOSE ✕
              </button>
            </div>

            {/* Trace Tabs */}
            <div className="flex border-b border-[#1f222b] bg-[#0a0b0f] px-5 gap-4 text-[10px] font-semibold uppercase tracking-[0.15em]">
              {[
                { key: 'timeline', label: 'TIMELINE' },
                { key: 'network', label: 'NETWORK JSON' },
                { key: 'console', label: 'CONSOLE' },
                { key: 'assertions', label: 'ASSERTIONS' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTraceTab(t.key)}
                  className={`py-2.5 border-b-2 transition-colors cursor-pointer ${
                    traceTab === t.key
                      ? 'border-[#d91e24] text-white'
                      : 'border-transparent text-[#818694] hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 overflow-y-auto space-y-3 flex-1">
              {traceTab === 'timeline' && (
                <div className="space-y-3">
                  {selectedSpec.steps.map((st, idx) => {
                    const failHere =
                      selectedState.status === 'fail' && selectedState.failedStep === idx;
                    const startOffset = selectedSpec.steps
                      .slice(0, idx)
                      .reduce((sum, prev) => sum + prev.ms, 0);
                    const leftPct = Math.round((startOffset / selectedSpecTotalMs) * 100);
                    const widthPct = Math.max(8, Math.round((st.ms / selectedSpecTotalMs) * 100));
                    return (
                      <div key={st.label} className="space-y-1">
                        <div className="flex justify-between font-mono text-[11px]">
                          <span className={failHere ? 'text-red-400' : 'text-[#e0e0e0]'}>
                            0{idx + 1}. {st.label}
                          </span>
                          <span className="text-[#888] tabular-nums">{st.ms}ms</span>
                        </div>
                        <div className="relative h-4 bg-[#151820] border border-[#232732] overflow-hidden">
                          <div
                            className={failHere ? 'absolute top-0 bottom-0 bg-red-500' : 'absolute top-0 bottom-0 bg-emerald-500/80'}
                            style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {traceTab === 'network' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 font-mono text-xs bg-[#12151c] border border-[#232732] px-3 py-2">
                    <span className="text-[#d91e24] font-bold">{selectedSpec.network.method}</span>
                    <span className="text-white truncate">{selectedSpec.network.endpoint}</span>
                    <span className="ml-auto px-2 py-0.5 bg-emerald-500/15 text-emerald-400 text-[10px]">
                      HTTP {selectedSpec.network.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                        REQUEST PAYLOAD
                      </p>
                      <pre className="bg-[#090a0d] border border-[#1f222b] p-3 font-mono text-[11px] text-[#cfd5e2] overflow-x-auto">
                        {selectedSpec.network.reqJson}
                      </pre>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                        RESPONSE JSON
                      </p>
                      <pre className="bg-[#090a0d] border border-[#1f222b] p-3 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                        {selectedSpec.network.resJson}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {traceTab === 'console' && (
                <div className="bg-[#090a0d] border border-[#1f222b] p-4 font-mono text-[11px] space-y-2">
                  {selectedSpec.consoleLogs.map((log) => (
                    <p
                      key={log.msg}
                      className={
                        log.level === 'warn' ? 'text-amber-300' : 'text-[#c9cedb]'
                      }
                    >
                      <span className="text-[#697080] mr-2">[{log.time}]</span>
                      <span className="uppercase mr-2 text-[#8ea0bd]">{log.level}</span>
                      {log.msg}
                    </p>
                  ))}
                  {selectedState.errorInfo &&
                    (selectedState.status === 'fail' || selectedState.status === 'flaky') && (
                      <p className="text-red-400 pt-1 border-t border-[#1e212a]">
                        <span className="text-[#697080] mr-2">[attempt #1]</span>
                        ERROR {selectedState.errorInfo.consoleError}
                      </p>
                    )}
                </div>
              )}

              {traceTab === 'assertions' && (
                <div className="space-y-2">
                  {selectedSpec.assertions.map((a) => (
                    <div
                      key={a.check}
                      className="border border-[#1f232d] bg-[#12151c] px-3.5 py-2.5 font-mono text-[11px] flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="text-emerald-400">✓ {a.check}</span>
                      <span className="text-[#9aa1b0]">
                        expected: <span className="text-white">{a.expected}</span> · actual:{' '}
                        <span className="text-emerald-300">{a.actual}</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Spec Modal */}
      {customModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCustomModalOpen(false)}
        >
          <form
            onSubmit={handleAddCustomSpec}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0e1015] border border-[#282b34] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#1f222b] pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d91e24]">
                + CREATE CUSTOM TEST SPEC
              </span>
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                className="text-xs text-[#9b9b9b] hover:text-white cursor-pointer"
              >
                CLOSE ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                  SPEC FILENAME
                </label>
                <input
                  type="text"
                  required
                  value={customForm.name}
                  onChange={(e) => setCustomForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full bg-[#13161e] border border-[#2a2e3a] px-3 py-2 text-xs text-white font-mono outline-none focus:border-[#d91e24]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                  SUITE
                </label>
                <select
                  value={customForm.suite}
                  onChange={(e) => setCustomForm((p) => ({ ...p, suite: e.target.value }))}
                  className="w-full bg-[#13161e] border border-[#2a2e3a] px-3 py-2 text-xs text-white outline-none focus:border-[#d91e24]"
                >
                  <option value="API">API</option>
                  <option value="UI E2E">UI E2E</option>
                  <option value="SMOKE">SMOKE</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                ENDPOINT / TARGET URL
              </label>
              <input
                type="text"
                required
                value={customForm.endpoint}
                onChange={(e) => setCustomForm((p) => ({ ...p, endpoint: e.target.value }))}
                placeholder="/api/v1/health or https://jsonplaceholder.typicode.com/todos/1"
                className="w-full bg-[#13161e] border border-[#2a2e3a] px-3 py-2 text-xs text-white font-mono outline-none focus:border-[#d91e24]"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                PLAIN-ENGLISH DESCRIPTION
              </label>
              <input
                type="text"
                value={customForm.desc}
                onChange={(e) => setCustomForm((p) => ({ ...p, desc: e.target.value }))}
                className="w-full bg-[#13161e] border border-[#2a2e3a] px-3 py-2 text-xs text-white outline-none focus:border-[#d91e24]"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                  EXPECTED HTTP
                </label>
                <input
                  type="text"
                  value={customForm.expectedStatus}
                  onChange={(e) =>
                    setCustomForm((p) => ({ ...p, expectedStatus: e.target.value }))
                  }
                  className="w-full bg-[#13161e] border border-[#2a2e3a] px-3 py-2 text-xs text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                  MAX MS
                </label>
                <input
                  type="number"
                  value={customForm.maxLatency}
                  onChange={(e) => setCustomForm((p) => ({ ...p, maxLatency: e.target.value }))}
                  className="w-full bg-[#13161e] border border-[#2a2e3a] px-3 py-2 text-xs text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#888] mb-1">
                  BROWSER
                </label>
                <select
                  value={customForm.browser}
                  onChange={(e) => setCustomForm((p) => ({ ...p, browser: e.target.value }))}
                  className="w-full bg-[#13161e] border border-[#2a2e3a] px-2 py-2 text-xs text-white outline-none"
                >
                  {BROWSERS.filter((b) => b !== 'ALL').map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#b8bcc8] cursor-pointer">
              <input
                type="checkbox"
                checked={customForm.tryLiveFetch}
                onChange={(e) =>
                  setCustomForm((p) => ({ ...p, tryLiveFetch: e.target.checked }))
                }
              />
              <span>Attempt real browser fetch for full https:// CORS-enabled URLs</span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#d91e24] hover:bg-[#b8161b] text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
            >
              ADD &amp; RUN SPEC
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
