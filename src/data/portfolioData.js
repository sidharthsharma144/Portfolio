export const PROFILE = {
  topRolePrimary: 'SOFTWARE DEVELOPER',
  topRoleSecondary: 'SDET · SYSTEM ENGINEER',
  statusBadge: 'OPEN TO FULL-TIME & FREELANCE',
  greeting: "Hello, I'm",
  firstName: 'SIDHARTH',
  lastName: 'SHARMA',
  subtitleLine1: 'SOFTWARE DEVELOPER &',
  subtitleLine2: 'SDET / SYSTEM ENGINEER',
  bio: 'I engineer reliable full-stack applications, end-to-end test automation frameworks, and resilient production systems—backed by 1 year of hands-on experience as a System Engineer.',
  coreStack: ['React', 'Java / Python', 'Playwright', 'Selenium', 'Docker', 'Linux'],
  availability: 'AVAILABLE WORLDWIDE',
  floatingNote: 'Engineering reliable software & automated quality.',
  stats: [
    { value: '1+', labelLine1: 'YEAR AS', labelLine2: 'SYSTEM ENGINEER', target: 'page-experience' },
    { value: '15+', labelLine1: 'PROJECTS &', labelLine2: 'TEST SUITES', target: 'page-projects' },
    { value: '99.9%', labelLine1: 'SYSTEM', labelLine2: 'RELIABILITY', target: 'page-capabilities' },
  ],
};

export const PROJECTS = [
  {
    id: '01',
    slug: 'kinfolk-decor',
    title: 'KINFOLK HOME DECOR',
    category: 'CURATED DECOR E-COMMERCE',
    filterTag: 'DEVELOPMENT',
    year: '2025',
    role: 'Full-Stack Storefront & E2E Automation',
    summary:
      'Editorial home decor storefront curated around handcrafted vases, woven textiles, brass taper candles, and sculptural tabletop accents with seamless cart state and Playwright checkout verification.',
    description: {
      overview:
        'Kinfolk Home Decor is a quiet-luxury online storefront built for browsing sculptural vases, artisan candleware, woven throws & cushions, and travertine tabletop objects across calm slate-blue and oxblood-burgundy rooms.',
      problem:
        'Editorial decor storefronts often break under variant-heavy galleries, stale wishlist/bag synchronization across quick-view drawers, or brittle manual regression testing.',
      solution:
        'Architected a unified React storefront with live search, category/finish filtering, quick-view product modals, persistent wishlist/cart drawer math, and optimized studio photography.',
      testingStrategy:
        'Automated end-to-end Playwright user journeys covering category browsing, variant selection, promo codes, wishlist-to-bag transfers, and checkout totals in CI.',
    },
    highlights: [
      'Built 3-slide editorial hero carousel, arched category showcase & live search catalog',
      'Implemented Quick-View variant picker, persistent Wishlist & promo-ready Cart drawer',
      'Verified shopping bag, stock limits & checkout math with Playwright E2E regression specs',
    ],
    metrics: [
      { label: 'TEST PASS RATE', value: '99.4%' },
      { label: 'LIGHTHOUSE', value: '98 / 100' },
    ],
    deliverables: ['React Storefront', 'Interactive Lookbook', 'Cart & Wishlist', 'Playwright E2E'],
    theme: 'slate-burgundy',
    image: '/images/kinfolk/hero-still-life.jpg',
    featured: true,
  },
  {
    id: '02',
    slug: 'woodcraft',
    title: 'WOODCRAFT',
    category: 'WEB PLATFORM & QA SUITE',
    filterTag: 'SDET & QA',
    year: '2025',
    role: 'Frontend Engineering & SDET',
    summary:
      'Clean architectural product catalog built with accessible UI patterns, strict state validation, and cross-browser automated test coverage for zero-regression releases.',
    description: {
      overview:
        'Woodcraft is a minimal furniture storefront built around tactile leather and timber swatch switching, clean typographic hierarchy, and reliable cross-browser behavior.',
      problem:
        'Multi-variant product catalogs frequently break across Safari/Firefox rendering engines or silently drift when backend catalog schemas change.',
      solution:
        'Implemented an accessible React catalog paired with a maintainable Selenium WebDriver Page Object Model (POM) test framework and strict API schema validation.',
      testingStrategy:
        'Combined cross-browser UI checks (Chrome, Firefox, Safari) with automated REST payload contract assertions, cutting regression cycles from hours to 6 minutes.',
    },
    highlights: [
      'Engineered Selenium + Page Object Model framework across Chrome, Firefox & Safari',
      'Added automated REST API schema validation & edge-case payload assertions',
      'Cut manual regression verification cycles from hours to under 6 minutes',
    ],
    metrics: [
      { label: 'REGRESSION SPEED', value: '6 MIN' },
      { label: 'COVERAGE', value: '94%' },
    ],
    deliverables: ['UI Engineering', 'API Contract Tests', 'Cross-Browser QA', 'Performance Audit'],
    theme: 'light-furniture',
    image: '/images/woodcraft-chair.jpg',
    featured: true,
  },
  {
    id: '03',
    slug: 'gazu',
    title: 'GAZU',
    category: 'STREETWEAR E-COMMERCE',
    filterTag: 'SYSTEMS',
    year: '2025',
    role: 'Full-Stack Storefront & System Reliability',
    summary:
      'Editorial streetwear e-commerce platform pairing oversized monochrome typography with category discovery, instant search/filtering, wishlist & cart state, and containerized high-uptime delivery.',
    description: {
      overview:
        'GAZU is a contemporary fashion and streetwear storefront blending bold editorial typography with a fast multi-category shopping experience across Men, Women, Outerwear, and Beauty collections.',
      problem:
        'Editorial apparel storefronts often suffer slow hero image painting, sluggish client-side filtering across product categories, and inconsistent cart/wishlist synchronization.',
      solution:
        'Built an optimized React storefront with pre-sized responsive imagery, instant client search & category tabs, persistent wishlist/cart drawers, and containerized edge caching.',
      testingStrategy:
        'Verified cart subtotal calculations, category filters, order tracking modals, and mobile responsiveness through automated smoke checks and sub-120ms TTFB health probes.',
    },
    highlights: [
      'Built oversized editorial hero layering with transparent walking model cutout',
      'Engineered instant category filtering, live product search, wishlist & cart drawers',
      'Containerized runtime with automated post-deploy smoke checks and 99.9% uptime SLA',
    ],
    metrics: [
      { label: 'UPTIME SLA', value: '99.9%' },
      { label: 'TTFB', value: '<120ms' },
    ],
    deliverables: ['React Storefront', 'Docker Setup', 'Cart & Wishlist UX', 'Smoke Tests'],
    theme: 'light-gazu',
    image: '/images/gazu/hero-banner.jpg',
    featured: true,
  },
  {
    id: '04',
    slug: 'sentinel-qa',
    title: 'SENTINEL QA',
    category: 'TEST AUTOMATION FRAMEWORK',
    filterTag: 'SDET & QA',
    year: '2025',
    role: 'Lead SDET Architecture',
    summary:
      'Reusable hybrid UI + API automation framework supporting parallel sharding, isolated test data factories, retry diagnostics, and merged HTML trace reporting in CI.',
    description: {
      overview:
        'Sentinel QA is an enterprise-ready SDET automation architecture combining Playwright browser journeys with fast REST API state seeding so teams can ship multiple times daily with confidence.',
      problem:
        'Sequential UI test suites grow slow and flaky as products scale, creating developer bottlenecks and blind spots when shared test state collides across parallel workers.',
      solution:
        'Built an isolated fixture engine using fullyParallel execution, per-worker API authentication & seed factories, and GitHub Actions matrix sharding with unified blob-to-HTML report merging.',
      testingStrategy:
        'Configured trace: "on-first-retry" and automatic failure screenshots/console logs so engineers can diagnose root causes in Playwright Trace Viewer without rerunning locally.',
    },
    highlights: [
      'Unified Playwright browser testing with REST API fixture seeding for speed',
      'Implemented blob reporter merging across 8 parallel CI shards into one HTML report',
      'Captured traces, screenshots, and console logs automatically on first retry',
    ],
    metrics: [
      { label: 'PARALLEL WORKERS', value: '8x' },
      { label: 'FLAKY RATE', value: '<0.5%' },
    ],
    deliverables: ['Playwright', 'REST API Seeding', 'Blob + HTML Reports', 'GitHub Actions'],
    theme: 'dark-sentinel',
    image: '/images/sentinel-qa.jpg',
    featured: false,
  },
  {
    id: '05',
    slug: 'pulseops-monitor',
    title: 'PULSEOPS',
    category: 'SYSTEM OBSERVABILITY TOOL',
    filterTag: 'SYSTEMS',
    year: '2024',
    role: 'System Engineer & Backend Dev',
    summary:
      'Linux service health monitor and journald log triage utility built to track systemd unit states, catch error spikes early, and automate recovery playbooks.',
    description: {
      overview:
        'PulseOps is a lightweight Linux observability and incident-response toolkit born directly from hands-on System Engineering experience keeping production services healthy under tight SLAs.',
      problem:
        'Relying solely on CPU or memory graphs misses silent systemd crash loops, volatile RAM logs lost after reboots, and slow manual log-grepping during live outages.',
      solution:
        'Built a low-overhead Python + Bash watcher tracking systemd unit states, persistent journald JSON streams (PRIORITY <= 3), and bounded OnFailure= restart/alert hooks.',
      testingStrategy:
        'Verified alert thresholds and automated socket/pool recovery runbooks against simulated fault injections and transient upstream timeouts in staging containers.',
    },
    highlights: [
      'Tracked systemd unit health states, crash-loop restarts, and latency anomalies',
      'Filtered persistent journald JSON logs (PRIORITY <= 3) to eliminate alert fatigue',
      'Automated recovery runbooks cutting mean time to resolve recurring incidents by 45%',
    ],
    metrics: [
      { label: 'MTTR REDUCTION', value: '-45%' },
      { label: 'OVERHEAD', value: '<1% CPU' },
    ],
    deliverables: ['Linux & Bash', 'Python Telemetry', 'Systemd & Journald', 'Runbooks'],
    theme: 'dark-pulseops',
    image: '/images/pulseops-ops.jpg',
    featured: false,
  },
  {
    id: '06',
    slug: 'apiforge-gateway',
    title: 'APIFORGE',
    category: 'NODE.JS SERVICE & CONTRACT SUITE',
    filterTag: 'DEVELOPMENT',
    year: '2024',
    role: 'Full-Stack & API Engineer',
    summary:
      'Modular Node.js REST service featuring rate-limiting, request schema guards, structured logging, and automated integration test suites running in ephemeral Docker containers.',
    description: {
      overview:
        'ApiForge is a production-styled Node.js & SQL service blueprint engineered for predictable request latency, strict input/output contracts, and containerized local + CI reproducibility.',
      problem:
        'Unvalidated API payloads, leaky error responses, and tests coupled to shared staging databases regularly cause broken client integrations and non-deterministic CI failures.',
      solution:
        'Designed clean controller-service-repository layers with schema validation middleware, per-route rate limiting, structured JSON request IDs, and Docker Compose test orchestration.',
      testingStrategy:
        'Backed every endpoint with 60+ automated API contract and negative-path integration tests running against ephemeral seeded SQL containers in CI.',
    },
    highlights: [
      'Clean layered Node.js / Express architecture with strict payload validation',
      'Ephemeral SQL test database seeding for isolated integration test runs',
      'Comprehensive Postman & automated contract verification suite (60+ assertions)',
    ],
    metrics: [
      { label: 'P95 LATENCY', value: '38ms' },
      { label: 'API TESTS', value: '60+' },
    ],
    deliverables: ['Node.js & SQL', 'Schema Validation', 'Docker Compose', 'API Tests'],
    theme: 'dark-apiforge',
    image: '/images/apiforge-gateway.jpg',
    featured: false,
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    title: 'SOFTWARE DEVELOPMENT',
    subtitle: 'FULL-STACK & UI ENGINEERING',
    description:
      'Designing and shipping responsive web applications, modular React interfaces, and maintainable Node.js / Java / Python backends.',
    points: [
      'Component-driven React & Tailwind interfaces',
      'RESTful APIs, SQL modeling & state architecture',
      'Clean, readable, performance-tuned codebases',
    ],
    serviceTag: 'Software Development',
  },
  {
    num: '02',
    title: 'SDET & TEST AUTOMATION',
    subtitle: 'END-TO-END QUALITY ASSURANCE',
    description:
      'Building reliable UI, API, and regression test frameworks that catch defects early and turn CI pipelines into confident quality gates.',
    points: [
      'Playwright & Selenium Page-Object automation',
      'API contract, auth & edge-case test suites',
      'CI/CD parallel test execution & failure diagnostics',
    ],
    serviceTag: 'SDET / QA Automation',
  },
  {
    num: '03',
    title: 'SYSTEM ENGINEERING',
    subtitle: 'INFRASTRUCTURE & RELIABILITY',
    description:
      'Applying 1 year of System Engineering experience to keep Linux environments, deployments, and production services fast and resilient.',
    points: [
      'Linux server administration & shell scripting',
      'Incident triage, root-cause analysis & log debugging',
      'Docker containers, uptime checks & release support',
    ],
    serviceTag: 'System Engineering',
  },
];

export const EXPERIENCE = [
  {
    role: 'System Engineer',
    organization: 'Production Systems, Troubleshooting & Infrastructure Reliability',
    period: '1 Year',
  },
  {
    role: 'Software Developer & SDET',
    organization: 'Full-Stack Applications, API & UI Test Automation Frameworks',
    period: 'Core Focus',
  },
];

export const EXPERIENCE_DETAILS = [
  {
    id: '01',
    role: 'System Engineer',
    period: '1 YEAR EXPERIENCE',
    focus: 'PRODUCTION OPERATIONS · LINUX · RELIABILITY',
    summary:
      'Managed production system health, environment deployments, and incident resolution across multi-service workloads while automating repetitive diagnostics.',
    achievements: [
      'Diagnosed server, network, and application bottlenecks via Linux logs and system metrics to maintain high availability.',
      'Automated routine health checks, log parsing, and environment verification workflows using Shell & Python scripts.',
      'Collaborated across dev and QA teams to streamline release handoffs, staging parity, and post-deployment verification.',
    ],
  },
  {
    id: '02',
    role: 'Software Developer & SDET',
    period: 'ENGINEERING TRACK',
    focus: 'FULL-STACK DEV · TEST AUTOMATION · CI/CD',
    summary:
      'Combining software craftsmanship with quality engineering to build end-to-end applications paired with automated regression protection.',
    achievements: [
      'Developed responsive web apps in React, JavaScript, and Node.js backed by clean SQL schemas and REST APIs.',
      'Architected Playwright & Selenium test suites covering UI journeys, API contracts, and cross-browser edge cases.',
      'Integrated automated smoke and regression pipelines into GitHub Actions for fast developer feedback.',
    ],
  },
];

export const TECH_STACK = [
  { name: 'Java', category: 'DEVELOPMENT', note: 'OOP & backend services' },
  { name: 'Python', category: 'DEVELOPMENT', note: 'Scripting & automation' },
  { name: 'JavaScript (ES6+)', category: 'DEVELOPMENT', note: 'Frontend & async logic' },
  { name: 'React & Tailwind', category: 'DEVELOPMENT', note: 'Modular UI systems' },
  { name: 'Node.js & Express', category: 'DEVELOPMENT', note: 'REST APIs & services' },
  { name: 'SQL / Relational DBs', category: 'DEVELOPMENT', note: 'Queries & schema design' },
  { name: 'Playwright', category: 'SDET & QA', note: 'Fast E2E & trace debugging' },
  { name: 'Selenium WebDriver', category: 'SDET & QA', note: 'Cross-browser POM suites' },
  { name: 'REST API Testing', category: 'SDET & QA', note: 'Contract & payload validation' },
  { name: 'Pytest / Jest / TestNG', category: 'SDET & QA', note: 'Unit & integration runners' },
  { name: 'Linux & Bash Shell', category: 'SYSTEMS', note: 'Diagnostics & automation' },
  { name: 'Docker & Containers', category: 'SYSTEMS', note: 'Consistent environments' },
  { name: 'Git & GitHub Actions', category: 'SYSTEMS', note: 'Version control & CI/CD' },
  { name: 'System Monitoring & Logs', category: 'SYSTEMS', note: 'Incident triage & RCA' },
];

export const SKILLS = [
  'JAVA / PYTHON',
  'JAVASCRIPT',
  'REACT',
  'NODE.JS',
  'SELENIUM',
  'PLAYWRIGHT',
  'API TESTING',
  'LINUX & SHELL',
  'DOCKER & CI/CD',
  'SQL',
  'GIT & GITHUB',
];

export const WORK_PROCESS = [
  {
    step: '01',
    icon: 'discover',
    title: 'DISCOVER',
    description: 'Analyzing system requirements, edge cases, and failure modes.',
  },
  {
    step: '02',
    icon: 'ideate',
    title: 'ARCHITECT',
    description: 'Designing scalable code structure and modular test strategies.',
  },
  {
    step: '03',
    icon: 'design',
    title: 'DEVELOP',
    description: 'Writing clean, maintainable software and responsive interfaces.',
  },
  {
    step: '04',
    icon: 'develop',
    title: 'AUTOMATE QA',
    description: 'Building UI, API, and regression suites to catch issues early.',
  },
  {
    step: '05',
    icon: 'deliver',
    title: 'DEPLOY',
    description: 'Monitoring system health, optimizing reliability, and shipping.',
  },
];

export const QUOTE = {
  text: 'Great engineering is not just how code runs, but how reliably it scales.',
  author: 'Sidharth',
  cta: "LET'S BUILD SOMETHING RELIABLE TOGETHER.",
};

export const CONTACT = {
  headingLine1: "LET'S WORK",
  headingLine2: 'TOGETHER',
  description:
    'Open to Software Developer, SDET, and System Engineering opportunities. Let’s build reliable software that delivers.',
  ctaLabel: 'AVAILABLE FOR OPPORTUNITIES',
  email: 'sidharthsharma2358@gmail.com',
  phone: '+91 9056110958',
  github: 'https://github.com/sidharthsharma144',
  items: [
    {
      type: 'email',
      label: 'sidharthsharma2358@gmail.com',
      href: 'mailto:sidharthsharma2358@gmail.com',
      copyValue: 'sidharthsharma2358@gmail.com',
    },
    {
      type: 'web',
      label: 'github.com/sidharthsharma144',
      href: 'https://github.com/sidharthsharma144',
      copyValue: 'https://github.com/sidharthsharma144',
    },
    {
      type: 'phone',
      label: '+91 9056110958',
      href: 'tel:+919056110958',
      copyValue: '+91 9056110958',
    },
    {
      type: 'location',
      label: 'India · Remote Worldwide',
      href: '#page-contact',
      copyValue: null,
    },
  ],
};
