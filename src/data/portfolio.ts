export interface ExperienceHighlight {
  lead: string;
  detail: string;
}

export interface ExperienceLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyDescription: string;
  role: string;
  period: string;
  summary: string;
  highlights: ExperienceHighlight[];
  stack: string[];
  links?: ExperienceLink[];
}

export interface ProjectHighlight {
  lead: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  eyebrow: string;
  status: 'Open Source' | 'In Progress';
  summary: string;
  highlights: ProjectHighlight[];
  stack: string[];
  links?: { label: string; href: string }[];
  note?: string;
}

export interface StackCategory {
  title: string;
  items: string[];
}

export const SITE = {
  name: 'Christopher Brum',
  shortBrand: 'cbrum',
  brandTld: '.dev',
  role: 'Software Engineer',
  location: 'Portland, OR',
  availability: 'Open to new roles',
  url: 'https://cbrum.dev',
  email: 'christopher.brum@gmail.com',
  github: 'https://github.com/ChristopherBrum',
  linkedin: 'https://www.linkedin.com/in/chris-brum/',
  // Centralized résumé link — swap to '/resume.pdf' if you prefer hosting the PDF in public/
  resumeUrl:
    'https://drive.google.com/file/d/11aco5-_OgTZhx_rhs0WB6xVntEA2vlk0/view?usp=sharing',
  title: 'Christopher Brum | Software Engineer',
  description:
    'Backend-leaning full-stack software engineer in Portland, OR building production APIs, search infrastructure, real-time systems, and side projects with Ruby on Rails, TypeScript, Python, and AWS.',
  ogImage: 'https://cbrum.dev/images/chris-bw.png',
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'loadup',
    company: 'LoadUp',
    companyDescription:
      'Nationwide on-demand moving and junk-removal logistics platform matching customers with local service providers.',
    role: 'Software Engineer III',
    period: 'Aug 2024 – Sep 2026',
    summary:
      'Owned core revenue, search, and customer booking infrastructure on the Ruby on Rails platform.',
    highlights: [
      {
        lead: 'Booking API (0 → 90%+ customer traffic):',
        detail:
          'Architected and launched the platform booking API end to end in 6 weeks; handles 90%+ of customer traffic across ~10,000 daily visits.',
      },
      {
        lead: 'Elasticsearch search infrastructure (70%+ latency cut):',
        detail:
          'Designed and implemented search from scratch, reindexing tens of millions of records into a dedicated Bonsai cluster.',
      },
      {
        lead: 'AI-assisted quoting & revenue pipelines:',
        detail:
          'Integrated Kustomer AI via a new API to automate thousands of quotes, shipped the first Rails/React custom quoting flow, and maintained Stripe payments, HubSpot sync, and Sidekiq reporting behind $35M/yr across 152,000+ transactions.',
      },
      {
        lead: 'Release reliability & event-driven comms:',
        detail:
          'Stabilized CI/CD, introduced Jest and React Testing Library coverage, added Datadog deployment failure alerts, and designed a pub-sub architecture consolidating customer, provider, partner, and internal notifications.',
      },
    ],
    stack: [
      'Ruby on Rails',
      'React',
      'PostgreSQL',
      'Elasticsearch',
      'Redis',
      'Sidekiq',
      'GraphQL',
      'Stripe',
      'HubSpot',
      'Kustomer AI',
      'Datadog',
      'Jest / RTL',
    ],
  },
  {
    id: 'twine',
    company: 'Twine Real-Time',
    companyDescription:
      'Open-source, self-hosted WebSocket infrastructure service for real-time web applications.',
    role: 'Software Engineer & Co-Creator',
    period: '2023 – 2024',
    summary:
      'Co-created an auto-scaling real-time service that sits between an application backend and its users—offloading stateful connections inside the team’s own AWS account.',
    highlights: [
      {
        lead: 'Multi-node Socket.IO scaling (20–40% → 2–4% failure rate):',
        detail:
          'Led the sticky-sessions and Redis adapter architecture that cut connection failures by an order of magnitude while load-testing to 96,000+ concurrent virtual users auto-scaling from 1 to 4 nodes.',
      },
      {
        lead: '24-hour connection state recovery:',
        detail:
          'Built tiered message replay using ElastiCache for Redis (<2 min) and DynamoDB (>2 min) so clients on unreliable networks reconnect and receive every missed message in order.',
      },
      {
        lead: 'One-command self-hosted AWS deployment:',
        detail:
          'Architected containerized deployment on Elastic Beanstalk with AWS CLI and CloudFormation, bridging the gap between raw Socket.IO and managed services like Ably.',
      },
    ],
    stack: [
      'TypeScript',
      'Node.js',
      'Express',
      'Socket.IO',
      'Redis',
      'Docker',
      'AWS Elastic Beanstalk',
      'DynamoDB',
      'ElastiCache',
      'CloudFormation',
      'ALB',
    ],
    links: [
      { label: 'Case Study', href: 'https://twine-realtime.github.io/#four' },
      { label: 'Tech Talk', href: 'https://twine-realtime.github.io/#two' },
      { label: 'Project Site', href: 'https://twine-realtime.github.io/' },
    ],
  },
  {
    id: 'launch-school',
    company: 'Launch School',
    companyDescription:
      'Mastery-based, fundamentals-first software engineering school built by working engineers.',
    role: 'Software Engineering TA',
    period: '2022 – 2023',
    summary:
      'Evaluated and mentored full-stack engineering students across Ruby, JavaScript, SQL, and backend web architecture.',
    highlights: [
      {
        lead: '250+ live coding interviews:',
        detail:
          'Assessed problem decomposition, debugging discipline, and idiomatic code quality in JavaScript, Ruby, and SQL under live interview conditions.',
      },
      {
        lead: '120+ written assessments & 50+ code reviews:',
        detail:
          'Reviewed OOP design, relational database schemas, networking, and HTTP fundamentals, delivering targeted written and live architectural feedback.',
      },
    ],
    stack: ['Ruby', 'JavaScript', 'PostgreSQL', 'Technical Mentoring', 'Code Review'],
    links: [{ label: 'launchschool.com', href: 'https://launchschool.com' }],
  },
];

export interface BuildNote {
  id: string;
  index: string;
  project: string;
  title: string;
  summary: string;
  readTime: string;
  paragraphs: string[];
  takeaway: string;
}

export const BUILD_NOTES: BuildNote[] = [
  {
    id: 'note-twine-scaling',
    index: '01',
    project: 'Twine Real-Time',
    title: 'Cutting multi-node Socket.IO connection failures from 20–40% to 2–4%',
    summary:
      'Why horizontal WebSocket scaling silently fails behind a load balancer—and how sticky sessions plus a Redis pub/sub adapter fixed it under 96k virtual users.',
    readTime: '2 min',
    paragraphs: [
      'A Socket.IO connection does not start as a WebSocket. It opens with HTTP long-polling handshakes that establish a session ID in server memory before upgrading the socket. Once Elastic Beanstalk auto-scaled Twine past a single EC2 node, our Artillery load tests immediately started dropping 20–40% of connections.',
      'The root cause was round-robin routing at the Application Load Balancer: request one created the handshake session on Node A, and request two landed on Node B, which rejected the unknown session ID with HTTP 400. On top of that, a message published to Node A had no way to reach clients connected to Node B.',
      'We solved both halves together: enabled ALB application-level sticky sessions so every handshake step and upgrade stayed pinned to the same node, and wired the official Socket.IO Redis adapter backed by ElastiCache so events published on any node fanned out across the entire cluster. Re-running the 20-minute Artillery test across 96,000+ concurrent virtual users auto-scaling 1 → 4 nodes dropped failures from 20–40% down to 2–4%.',
    ],
    takeaway:
      'Stateful protocols break stateless load-balancer defaults—pin the handshake at the edge and decouple cross-node fan-out with pub/sub.',
  },
  {
    id: 'note-loadup-search',
    index: '02',
    project: 'LoadUp',
    title: 'Reindexing tens of millions of Rails records into Elasticsearch (5–10s → <1s)',
    summary:
      'Moving global admin lookups off overloaded PostgreSQL wildcard queries onto a dedicated Bonsai Elasticsearch cluster without disrupting live operations.',
    readTime: '2 min',
    paragraphs: [
      'As LoadUp scaled past tens of millions of order, customer, and provider records, the global admin search backed by relational SQL queries degraded to 5–10 seconds per lookup—slowing down operations teams handling live customer calls.',
      'I introduced Elasticsearch on a dedicated Bonsai cluster and modeled denormalized search documents specifically around how admins actually look up records (names, addresses, phone numbers, order IDs, and partial matches). Instead of coupling web requests directly to index writes, ActiveRecord callbacks enqueued asynchronous Sidekiq jobs so write latency stayed flat and transient search hiccups never failed customer checkouts.',
      'Backfilling historical data in throttled Sidekiq batches let us index tens of millions of records without saturating PostgreSQL or Bonsai. Once cut over, common lookups dropped from 5–10 seconds to under a second—a 70%+ latency reduction.',
    ],
    takeaway:
      'Decouple index updates from the request cycle and design search documents for query shapes rather than mirroring normalized tables.',
  },
  {
    id: 'note-belli-three-valued',
    index: '03',
    project: 'Belli',
    title: 'Why missing ingredient data cannot equal zero in symptom correlation',
    summary:
      'Using three-valued logic (known grams, confirmed zero, or unknown None) inside recursive recipe composition so incomplete food labels never poison IBS trigger detection.',
    readTime: '2 min',
    paragraphs: [
      'In a gut-health diary, foods are rarely flat: a logged meal might contain a homemade sauce that itself references garlic powder, olive oil, and canned tomatoes. Belli models foods recursively with cycle protection so Food.grams_of(ingredient) can roll up total exposure across arbitrarily nested recipes.',
      'The subtle trap is incomplete data. If a user logs a restaurant dish whose ingredient breakdown has not been entered yet, treating missing ingredients as 0 grams tells the correlation engine "the user ate zero garlic and still had symptoms"—actively biasing delayed-trigger detection away from real triggers.',
      'Belli enforces three-valued semantics throughout the intake model: a confirmed positive amount returns a Decimal, a complete recipe without the ingredient returns 0, and any unverified branch propagates None (unknown). Downstream analysis excludes unknown windows instead of fabricating zeroes.',
    ],
    takeaway:
      'In health and analytics domains, distinguishing "confirmed absent" from "unknown" at the data model layer prevents silent statistical corruption later.',
  },
];

export const FLAGSHIP_PROJECT: ProjectItem = {
  id: 'jobpilot',
  name: 'JobPilot',
  eyebrow: 'Flagship · Local-First AI Workstation',
  status: 'Open Source',
  summary:
    'A ~9,300-LOC local-first Django workstation that automates multi-ATS job ingestion, transparent fit scoring, tailored 1-page resume/cover letter PDFs, and human-in-the-loop Playwright form pre-filling—keeping all candidate data local.',
  highlights: [
    {
      lead: 'Multi-ATS ingestion & deduplication:',
      detail:
        'Ingests public Greenhouse, Lever, Ashby, SmartRecruiters, Workable, Remotive, Arbeitnow, and HN feeds with deterministic dedupe keys and salary false-positive filtering.',
    },
    {
      lead: 'Transparent 4-axis fit scoring (0–100):',
      detail:
        'Deterministic profile-driven rubric scoring stack/keywords (45), location & city aliases (20), extracted seniority/YoE (20), and salary floor (15).',
    },
    {
      lead: 'Resilient multi-provider LLM layer & dual-engine PDFs:',
      detail:
        'Ordered Anthropic → OpenAI → Gemini fallback with full offline deterministic degradation, 7-day cached company research grounding, and Playwright Chromium + ReportLab 1-page PDF rendering.',
    },
    {
      lead: 'Human-in-the-loop Playwright pre-filler:',
      detail:
        'Single and multi-tab batch ATS form filling with CAPTCHA/login detection, stdlib HTML sanitization, and a hard guarantee never to click Submit—verified by 43 tests in GitHub Actions CI.',
    },
  ],
  stack: [
    'Python',
    'Django 5',
    'SQLite',
    'Playwright',
    'Anthropic / OpenAI / Gemini',
    'ReportLab',
    'Pydantic',
    'GitHub Actions',
  ],
  links: [
    { label: 'GitHub Repository', href: 'https://github.com/ChristopherBrum/jobpilot' },
    {
      label: 'Architecture Diagram',
      href: 'https://github.com/ChristopherBrum/jobpilot#architecture',
    },
  ],
};

export const SECONDARY_PROJECTS: ProjectItem[] = [
  {
    id: 'belli',
    name: 'Belli',
    eyebrow: 'Building · Health Case Study',
    status: 'In Progress',
    summary:
      'An iOS and web gut-health diary helping people with IBS and bowel dysfunction correlate food, stress, sleep, medications, and lifestyle with delayed symptoms—and bring concise clinician-ready summaries to 15-minute visits.',
    highlights: [
      {
        lead: 'Domain modeling (Django 6 + Postgres 18):',
        detail:
          'Structured logging across bowel/bladder events, symptoms, intake, and daily check-ins with per-event timezone capture for accurate local-day correlation windows.',
      },
      {
        lead: 'Recursive ingredient math with unknown semantics:',
        detail:
          'Computes nested recipe composition with cycle protection and three-valued unknown handling (None vs 0) so missing ingredient data is never misread as absence of a trigger.',
      },
      {
        lead: 'Clinical safety rules & USDA ingestion:',
        detail:
          'Signal-driven RedFlag detection for warning symptoms, a transactional USDA Survey Foods importer, and 47 unit tests—with Expo, Apple Health sync, and de-identified AI meal extraction next.',
      },
    ],
    stack: [
      'Python',
      'Django 6',
      'PostgreSQL 18',
      'pgvector',
      'Expo / React Native',
      'Celery',
      'uv',
      'Ruff',
    ],
    note: 'Private repo · Backend built; API & Expo next',
  },
  {
    id: 'claude-setup',
    name: 'Claude Code Engineering Harness',
    eyebrow: 'AI Engineering · Dev Tooling',
    status: 'Open Source',
    summary:
      'A multi-agent, test-backed configuration (~/.claude) that replaces ad-hoc prompting with deterministic guardrail hooks, isolated specialist subagents, automated skill evals, and transcript-driven telemetry.',
    highlights: [
      {
        lead: '7 specialist subagents & 12 workflow skills:',
        detail:
          'Pairs 4 structurally read-only agents (explorer, reviewer, architect, qa-engineer) with 3 opt-in write agents that return diffs for human review rather than auto-committing.',
      },
      {
        lead: '8 deterministic safety & boundary hooks:',
        detail:
          'Enforces destructive-command denies, append-only git history, secret-file blocks, employer publish-leak checks, and Ruby parallel-checkout isolation (agent_clone_boundary.rb).',
      },
      {
        lead: 'Mutation-tested suites & ablation evals:',
        detail:
          'Backed by 7 hook regression suites (~197 cases), frontmatter linting, a sandboxed claude plugin eval runner, and a parallel flaky-test-hunter workflow.',
      },
    ],
    stack: [
      'Bash',
      'Ruby',
      'Node.js',
      'Claude Code Hooks',
      'Ablation Evals',
      'Multi-Agent Workflows',
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/ChristopherBrum/claude-setup' },
      {
        label: "Operator's Guide",
        href: 'https://github.com/ChristopherBrum/claude-setup/blob/main/HOW-TO.md',
      },
    ],
  },
];

export const FUN_PROJECTS = [
  {
    name: 'Snake Brains',
    description:
      'A post-apocalyptic Snake Plissken twist on classic Snake that speeds up every 10 brains eaten—built in React, TypeScript & Vite with 31 Jest/RTL tests.',
    stack: ['React', 'TypeScript', 'Vite', 'Jest'],
    playUrl: 'https://cbrum.dev/snake-brains/',
    codeUrl: 'https://github.com/ChristopherBrum/snake-brains',
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: 'Backend & APIs',
    items: [
      'Ruby on Rails',
      'TypeScript & Node.js',
      'Python & Django',
      'REST & GraphQL APIs',
      'WebSockets (Socket.IO)',
    ],
  },
  {
    title: 'Data & Search',
    items: [
      'PostgreSQL',
      'Elasticsearch & Bonsai',
      'Redis & Sidekiq',
      'DynamoDB',
      'SQLite',
    ],
  },
  {
    title: 'Cloud & Reliability',
    items: [
      'AWS (EC2, ALB, ElastiCache, CloudFormation, S3)',
      'Docker & Elastic Beanstalk',
      'GitHub Actions CI/CD',
      'Datadog & AppSignal',
    ],
  },
  {
    title: 'Frontend & AI',
    items: [
      'React & Astro',
      'Hotwire (Turbo / Stimulus)',
      'Tailwind CSS',
      'Playwright Automation',
      'Multi-LLM Pipelines & Evals',
    ],
  },
];
