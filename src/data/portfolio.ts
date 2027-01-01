export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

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
  role: 'Backend-Leaning Full-Stack Software Engineer',
  location: 'Portland, OR',
  availability: 'Open to Senior Full-Stack & Backend roles',
  url: 'https://cbrum.dev',
  email: 'christopher.brum@gmail.com',
  github: 'https://github.com/ChristopherBrum',
  linkedin: 'https://www.linkedin.com/in/chris-brum/',
  // Centralized résumé link — swap to '/resume.pdf' if you prefer hosting the PDF in public/
  resumeUrl:
    'https://drive.google.com/file/d/11aco5-_OgTZhx_rhs0WB6xVntEA2vlk0/view?usp=sharing',
  title: 'Christopher Brum | Software Engineer',
  description:
    'Backend-leaning full-stack software engineer in Portland, OR building production APIs, search infrastructure, real-time systems, and AI-enabled products with Ruby on Rails, TypeScript, Python, and AWS.',
  ogImage: 'https://cbrum.dev/images/chris-bw.png',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '90%+',
    label: 'Customer Booking Traffic',
    context: 'End-to-end API built in 6 weeks at LoadUp',
  },
  {
    value: '70%+',
    label: 'Faster Search Queries',
    context: 'Elasticsearch cluster across tens of millions of records',
  },
  {
    value: '$35M/yr',
    label: 'Production Revenue Systems',
    context: 'Stripe, HubSpot & Sidekiq across 152k+ transactions',
  },
  {
    value: '96,000+',
    label: 'Concurrent WebSocket Users',
    context: 'Auto-scaling load test on Twine Real-Time',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'loadup',
    company: 'LoadUp',
    role: 'Software Engineer III',
    period: 'Aug 2024 – Sep 2026',
    summary:
      'Owned core revenue, search, and customer booking infrastructure on a nationwide moving and junk-removal logistics platform built on Ruby on Rails.',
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
    role: 'Software Engineer & Co-Creator',
    period: '2023 – 2024',
    summary:
      'Co-created an open-source, auto-scaling WebSocket infrastructure service that sits between an application backend and its users—offloading stateful connections while letting teams deploy inside their own AWS account.',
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
    role: 'Software Engineering Instructor',
    period: '2023 – 2024',
    summary:
      'Evaluated and mentored full-stack engineering students through mastery-based backend and JavaScript curricula.',
    highlights: [
      {
        lead: '250+ live coding interviews:',
        detail:
          'Assessed problem decomposition, debugging discipline, and idiomatic code quality in Ruby, JavaScript, SQL, and web architecture under live interview conditions.',
      },
    ],
    stack: ['Ruby', 'JavaScript', 'PostgreSQL', 'Technical Mentoring', 'Code Review'],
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
