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
      { label: 'Case Study', href: 'https://twine-realtime.github.io/case-study' },
      { label: 'Tech Talk', href: 'https://twine-realtime.github.io/#tech-talk-container' },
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

export interface WritingItem {
  id: string;
  kind: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export const WRITING_AND_TALKS: WritingItem[] = [
  {
    id: 'twine-case-study',
    kind: 'Case Study · Co-Authored',
    title: 'Twine Real-Time — Full Case Study',
    description:
      'Deep technical write-up covering WebSocket scaling, tiered connection state recovery with Redis and DynamoDB, and Artillery load testing up to 96,000 concurrent virtual users.',
    href: 'https://twine-realtime.github.io/case-study',
    cta: 'Read Case Study',
  },
  {
    id: 'twine-tech-talk',
    kind: 'Tech Talk · Dec 2023',
    title: 'Twine Real-Time — Live Presentation',
    description:
      'Recorded presentation walking through why we built Twine, the tradeoffs we ran into scaling WebSockets on AWS, and how we tested it.',
    href: 'https://twine-realtime.github.io/#tech-talk-container',
    cta: 'Watch Tech Talk',
  },
  {
    id: 'claude-howto',
    kind: 'Docs · HOW-TO.md',
    title: "Claude Code Setup — Operator's Guide",
    description:
      'How I organize ~/.claude by stability layers, splitting stack-agnostic specialist agents from per-repo context with deterministic pre-tool hooks and an allowlist .gitignore.',
    href: 'https://github.com/ChristopherBrum/claude-setup/blob/main/HOW-TO.md',
    cta: 'Read Guide',
  },
  {
    id: 'jobpilot-overview',
    kind: 'Docs · README',
    title: 'JobPilot — System Overview & Engineering Notes',
    description:
      'How JobPilot handles multi-ATS ingestion, profile-driven 0–100 fit scoring, optional multi-provider LLM fallback, and human-in-the-loop Playwright pre-filling locally.',
    href: 'https://github.com/ChristopherBrum/jobpilot#how-it-works',
    cta: 'Read Overview',
  },
];

export interface CaseStudyExcerptSection {
  number: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  afterBullets?: string[];
}

export const TWINE_CASE_STUDY_EXCERPT = {
  sourceLabel: 'Excerpt from the Twine Case Study · Sections 7.2 & 7.3',
  title: 'Scaling WebSockets to Multiple Servers & Load Testing Twine',
  fullUrl: 'https://twine-realtime.github.io/case-study',
  intro:
    'Selected directly from the engineering challenges section of the Twine case study we wrote while building and load-testing the service on AWS.',
  sections: [
    {
      number: '7.2.1',
      heading: 'Load Balancing WebSocket Connections',
      paragraphs: [
        "When we started using AWS' Application Load Balancer to distribute traffic amongst multiple EC2 instances, we ran into difficulty establishing WebSocket connections due to the process that Socket.IO uses to establish WebSocket connections between clients and the Twine server when long-polling is enabled.",
        'When long-polling is enabled as a fallback, Socket.IO takes the following actions to establish WebSocket connections by default:',
      ],
      bullets: [
        'The client sends an HTTP request to establish a connection via long-polling.',
        'In response, a 20-character unique identifier (socket.id) is generated on the server and sent to the client.',
        'A second HTTP request is sent automatically from the client to upgrade the connection to WebSocket, including that socket.id.',
        'If the upgrade succeeds, the WebSocket connection is established using the same socket.id and the long-polling connection closes; otherwise long-polling stays open.',
      ],
      afterBullets: [
        'The challenge is that the HTTP request to upgrade must be sent to the same server that generated the socket.id. Failure to do so results in a Socket.IO HTTP 400 error, stating "Session Id unknown," leading to a failed connection upgrade and fallback to long-polling.',
        'The solution was to enable sticky sessions in our load balancer settings. Sticky sessions are used to bind a user to a specific target server. With sticky sessions enabled, the two initial requests to establish a WebSocket connection went to the same server, and WebSocket connections could be established.',
      ],
    },
    {
      number: '7.2.2',
      heading: 'Redis Adapters',
      paragraphs: [
        'Now that we were able to establish WebSocket connections, we encountered another issue while scaling: synchronizing state across multiple Twine Server instances.',
        'We have two clients — Client A and Client B — and two Twine Server instances — Server A and Server B. Client A is connected to Server A, Client B is connected to Server B, and both are subscribed to Room C. When a backend publishes data to Server A for Room C, Server B has no way of knowing that data was published. Client A receives it; Client B never does.',
        "To solve this issue, we implemented the Socket.IO Redis adapter. Now, when data is received by one Twine server instance, it is also published by that instance to Redis using the socket.io-redis adapter logic. Redis, in turn, broadcasts that data to all Twine servers so they can access it. This functionality of Redis is separate from our use of Redis for connection state recovery.",
      ],
    },
    {
      number: '7.3.0',
      heading: 'Load Testing Twine',
      paragraphs: [
        'Load testing Twine with 96,000 concurrent virtual users placed too much strain on the AWS EC2 instance running Artillery: maintaining tens of thousands of WebSocket connections created with the Socket.IO client library quickly reached the server’s memory limit. We also found that the Artillery server had a limited number of ephemeral ports and open file descriptors, and each WebSocket connection required one of each. To resolve these issues, we increased the CPU, memory, and network performance of the EC2 instance and added another, to load test Twine with both concurrently.',
        'Phase one load tested a Twine deployment by ramping up to 96,000 concurrent virtual users over 20 minutes: the Twine servers auto-scaled from 1 to 4 based on a CPU threshold and breach duration trigger, and handled the load successfully.',
        'Phase two ramped up to 40,800 virtual users over 20 minutes, subscribing each virtual user to a room and emitting 1 message per second to all users in that room. The test report initially showed 20–40% of virtual users connected yet failed to receive a message while Twine server CPU and memory stayed low. Upgrading the Artillery load-generator servers immediately dropped that failure rate to 2–4% across 6,000-user runs, and a simplified 48,000-connection run brought message receipt errors down to 0.7%.',
      ],
    },
  ] as CaseStudyExcerptSection[],
};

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
      label: 'How It Works',
      href: 'https://github.com/ChristopherBrum/jobpilot#how-it-works',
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
