// All site content lives here. Edit this file; the rendering and 3D code never needs to change.
// Rule: products are described by their public purpose, my role and general stack only. No internals.

export interface Project {
  id: string;
  kicker: string;
  status: 'production' | 'launching' | 'in progress' | 'open source';
  name: string;
  sub: string;
  description: string;
  stats?: { value: string; label: string }[];
  tags: string[];
  repo?: string;
  link?: string;
  featured?: boolean;
}

export interface StackItem { label: string; icon?: string; short?: string }

export const profile = {
  meta: {
    name: 'Ali Soleimani',
    fullName: 'Ali Soleimani Dorcheh',
    handle: 'AliSoleimaniNet',
    title: 'Tech Lead & Software Architect · .NET & Go',
    url: 'https://alisoleimaninet.github.io/',
    location: 'Isfahan, Iran',
    timeZone: 'Asia/Tehran',
    email: 'AliSoleimaniWorks@gmail.com',
    github: 'https://github.com/AliSoleimaniNet',
    linkedin: 'https://www.linkedin.com/in/ali-soleimani-net/',
  },

  hero: {
    eyebrow: 'Tech Lead & Software Architect @ Helpsy & Barnabus',
    roles: ['Tech Lead', 'Software Architect', 'Co-founder & CTO @ OjeAmoozesh & Gymivo', 'Founder @ KioSell', 'Backend .NET & Go Engineer'],
    tagline:
      'I lead teams and design the systems behind healthcare platforms, identity services, learning and fitness products, recycling logistics and payment kiosks: scalable, observable and built to last.',
    chips: ['.NET 10', 'Go', 'PostgreSQL', 'Kafka & RabbitMQ', 'Docker', 'AWS', 'OpenTelemetry'],
  },

  // Labels attached to nodes of the 3D mesh: the generic building blocks I work with.
  meshLabels: [
    'api gateway', 'identity', 'booking', 'billing', 'notifications', 'reporting', 'routing',
    'postgresql', 'redis', 'message broker', 'job scheduler', 'grpc', 'opentelemetry', 'watch', 'kiosk agent', 'ci/cd',
  ],

  about: {
    bio: [
      'I am a backend engineer who likes the hard parts: <strong>distributed systems, identity, payments and the infrastructure that keeps them honest</strong>. At <strong>Helpsy</strong> I am tech lead and architect of a mental-health clinic platform: I designed its system architecture, lead the backend and frontend teams, run the servers and delivery pipeline, and in 2026 led its move to the rebuilt platform with zero-downtime releases and full observability.',
      'At <strong>Barnabus</strong> I joined as a Go backend engineer to build the identity and access platform behind their healthcare products, and now lead the backend and development team: architecture, AWS infrastructure, DevOps and delivery across the whole product family. For both teams I built <strong>Watch</strong>, a monitoring dashboard with AI-assisted analysis that made our support much faster.',
      'I also build my own things. I am back at <strong>OjeAmoozesh</strong>, the study-planning platform I co-founded as a teenager, now as co-founder and CTO, rebuilding it from the ground up. I am also co-founder and CTO of <strong>Gymivo</strong>, a fitness platform launching soon, and I am building <strong>KioSell</strong>, a commerce and reservation SaaS I founded. <strong>Bazyaft</strong> is a recyclables pickup platform I designed and built as my own software: I am delivering it to a collection team now, and may offer it to other teams or open-source it later. With a partner I am building a <strong>smart greenhouse platform</strong>, from the IoT engine to our own greenhouse. Before all that I designed, built and still operate a self-service payment kiosk network that has processed thousands of transactions a day for years.',
      'I am a graduate student in Software Engineering at the University of Isfahan, with a paper on temporal reasoning with small language models submitted and a thesis on interpretable ECG arrhythmia detection. I care a lot about clean architecture, developer tooling and documentation that engineers actually read.',
    ],
    facts: [
      { icon: 'lead', title: 'Tech Lead & Architect @ Helpsy', sub: 'Architecture, teams, servers & delivery · since 2024' },
      { icon: 'lead', title: 'Tech Lead @ Barnabus', sub: 'Backend & dev team, AWS infrastructure, DevOps · since 2026' },
      { icon: 'code', title: 'Co-founder & CTO @ OjeAmoozesh', sub: 'Also co-founder & CTO @ Gymivo, founder of KioSell' },
      { icon: 'edu', title: 'M.Sc. Software Engineering', sub: 'University of Isfahan · TA, Advanced Software Engineering' },
      { icon: 'pin', title: 'Isfahan, Iran', sub: 'Open to remote collaboration' },
    ],
  },

  principles: [
    { title: 'Boring infrastructure, interesting products', text: 'PostgreSQL, Redis and a message broker cover most problems. Novelty goes into the domain, not the plumbing.' },
    { title: 'Outbox or it did not happen', text: 'Every cross-service side effect goes through a transactional outbox with retries and a dead-letter queue. No fire-and-forget.' },
    { title: 'Fail closed at the edge', text: 'The gateway rate-limits, validates and denies by default. Services trust the gateway, never the client.' },
    { title: 'Measure before tuning', text: 'Traces and dashboards first. I only optimise what a p99 or a dashboard panel proves is slow.' },
    { title: 'Docs are part of the code', text: 'Architecture decisions, runbooks and team commands live in the repo, next to the code they describe.' },
    { title: 'Offline is a feature', text: 'Kiosks, mobile clients and flaky networks taught me store-and-forward, idempotency keys and reconciliation jobs.' },
  ],

  // Order is curated by hand, not sorted.
  experience: [
    {
      role: 'Tech Lead & Software Architect',
      org: 'Helpsy',
      orgUrl: 'https://helpsy.ir',
      period: 'Aug 2024 — Present',
      bullets: [
        'Designed the system architecture of a multi-tenant healthcare platform: .NET microservices behind a gateway, gRPC between services and message-driven integration with a transactional outbox.',
        'Lead the backend and frontend teams, set the engineering standards, code review and documentation practices, and turn product requirements into technical plans.',
        'Run the infrastructure end to end: Linux servers, data stores, GitLab CI/CD pipelines, containerised deployments across environments and the shared development server.',
        'Led the 2026 move to the rebuilt platform: migrated every account, clinic and booking from the previous system, and switched to build-once versioned releases that roll out with zero downtime and roll back with one command.',
        'Built the observability: distributed tracing from the edge to every service and job, central logs, business metrics, alerting, encrypted nightly backups with restore tests, and Watch, a live dashboard with AI-assisted analysis that made support much faster.',
      ],
    },
    {
      role: 'Tech Lead · Backend, Infrastructure & DevOps',
      org: 'Barnabus',
      orgUrl: 'https://barnabus.ai',
      period: 'May 2026 — Present',
      bullets: [
        'Joined as a Go backend engineer and now lead the backend and development team: planning, reviews, technical decisions and taking over code handed in by outside vendors.',
        'Designed and built the Go identity and access platform every Barnabus product signs in through: single sign-on, MFA, OAuth2 / OIDC, multi-tenant roles and a one-login portal across the product family.',
        'Own the architecture, infrastructure and DevOps across healthcare, learning and operations products: AWS EC2 hosts, dev, staging and production environments, CI/CD and security hardening.',
        'Built Barnabus Watch, the monitoring app for the whole estate (Go and React over metrics, logs and traces) with AI-assisted analysis.',
      ],
    },
    {
      role: 'Co-founder & CTO',
      org: 'OjeAmoozesh',
      orgUrl: 'https://ojeamoozesh.ir',
      period: 'Nov 2026 — Present',
      bullets: [
        'Back at the study-planning and counseling platform I co-founded in 2016, now responsible for all of its technology.',
        'Rebuilding it from a legacy monolith into a .NET 10 Clean Architecture backend and a Next.js web app, feature by feature: student and counselor dashboards, a counselor marketplace, payments and wallet, messenger mini-apps, and an MCP server so AI assistants can work with the platform under each user\'s own permissions.',
      ],
    },
    {
      role: 'Co-founder & CTO',
      org: 'Gymivo',
      orgUrl: 'https://gymivo.ir',
      period: 'Sep 2025 — Present',
      bullets: [
        'Co-founded Gymivo, a fitness platform that connects athletes with coaches for workout plans, progress tracking and challenges, launching soon at gymivo.ir. I am responsible for all of its technology.',
        'Designed the backend: an ASP.NET Core 10 API with Clean Architecture, EF Core on PostgreSQL, JWT auth, a media pipeline and integration tests, shipped with Docker.',
        'Work design-to-API with the product and frontend team, and built frontend pieces myself, such as the 3D exercise viewer and muscle maps.',
      ],
    },
    {
      role: 'Founder & Software Architect',
      org: 'KioSell',
      orgUrl: 'https://kiosell.ir',
      period: 'Jun 2026 — Present',
      bullets: [
        'Founded KioSell, a multi-tenant commerce and reservation SaaS, now in development for launch at kiosell.ir.',
        'Designed it as a .NET 10 modular monolith with its own auth server, tenant data isolation in PostgreSQL, event-driven messaging with outbox and inbox, Go gRPC gateways and a Next.js monorepo.',
      ],
    },
    {
      role: 'Creator & Software Architect',
      org: 'Bazyaft',
      period: 'Nov 2026 — Present',
      bullets: [
        'Designed and built Bazyaft as my own software product: a door-to-door recyclables pickup platform for households, shops, offices and factories. I am delivering it to a collection team now, and may offer it to other teams or open-source it later.',
        'Four apps on one .NET modular monolith: customer, driver (offline-ready), field marketer and an admin panel with a live operations map, built to keep running on Iran\'s national network during internet cutoffs.',
      ],
    },
    {
      role: 'Partner · Engineering, Research & Cultivation',
      org: 'Smart Greenhouse Platform',
      period: 'Nov 2026 — Present',
      bullets: [
        'Joined a smart greenhouse venture started by my partner; we now build everything together, from the device ingestion engine to the dashboards, and I also lead research and will run our own greenhouse to grow and test with.',
        'An IoT platform where ESP32 boards report over MQTT 5 (EMQX), a gateway and worker on Redis Streams validate and store readings in TimescaleDB with acknowledged, duplicate-safe delivery, and a Next.js dashboard shows each zone live, starting with mushroom cultivation.',
      ],
    },
    {
      role: 'Teaching Assistant · Advanced Software Engineering (M.Sc.)',
      org: 'University of Isfahan',
      period: 'Sep 2026 — Present',
      bullets: [
        'Teaching assistant for the graduate Advanced Software Engineering course, taught by Dr. Sharbaf.',
      ],
    },
    {
      role: 'Teaching Assistant · three undergraduate courses',
      org: 'University of Isfahan',
      period: 'Sep 2022 — Mar 2023',
      bullets: [
        'TA for three undergraduate courses in the same semester, working with Dr. Maryam Hosseini-Pozveh: Introductory Programming, Data Structures & Algorithms, and Social Networks.',
      ],
    },
    {
      role: 'Full-Stack Developer',
      org: 'Bar1',
      orgUrl: 'https://bar1.ir',
      period: 'Oct 2023 — Apr 2024',
      bullets: [
        'Worked full stack on the internal panels of a freight-transport single-window platform: shipping workflows, bank B2B API integration and internal tooling in .NET.',
      ],
    },
    {
      role: 'Owner & Software Architect · Self-service kiosks',
      org: 'Kiosk Management',
      orgUrl: 'https://varzesh.kish.ir',
      period: '2023 — Present',
      bullets: [
        'Designed and built a self-service payment kiosk platform end to end: a central admin API, an offline-first kiosk agent, bank POS terminal and receipt-printer integration, and fleet auto-update.',
        'In production for years as the self-service kiosks behind varzesh.kish.ir; I still ship updates when needed.',
      ],
    },
    {
      role: 'Co-founder · where it started',
      org: 'OjeAmoozesh',
      orgUrl: 'https://ojeamoozesh.ir',
      period: '2016 — 2019',
      bullets: [
        'Co-founded OjeAmoozesh, an online study-planning and university-entrance counseling platform, and built its early versions.',
        'As a teenager, built websites for companies and online stores and ran a small hosting reseller business, hosting and maintaining client sites myself.',
      ],
    },
  ],

  education: [
    { degree: 'M.Sc. Software Engineering', org: 'University of Isfahan', period: '2025 — Present' },
    { degree: 'B.Sc. Computer Engineering', org: 'University of Isfahan', period: '2020 — 2024' },
  ],

  research: [
    {
      kind: 'Paper · submitted',
      title: 'TOTEM: Temporal On-the-Fly Evidence Micro-Graphs for Computational Temporal Reasoning with Small Language Models',
      authors: 'Ali Soleimani Dorcheh*, Ali Moeinian*, Afsaneh Fatemi, MohammadReza Khayyambashi · University of Isfahan · * equal contribution',
      text: 'Small language models often fail when a question needs dates found in a document and then a duration computed or compared. TOTEM splits the work: the model makes one extraction call, and software builds a small evidence-linked graph, runs a fixed calendar program and verifies the run by replay. Evaluated on the TIME benchmark across fourteen small models.',
    },
    {
      kind: 'M.Sc. thesis · proposal',
      title: 'Interpretable beat- and episode-level arrhythmia detection from ECG with a patient-specific rhythm digital twin, without labels',
      authors: 'M.Sc. Software Engineering · University of Isfahan',
      text: 'A per-patient digital twin of the heart rhythm that flags arrhythmic beats and episodes without labelled data and explains each decision, evaluated on public PhysioNet databases. A follow-up phase studies federated training across hospital sites on an edge, fog and cloud architecture.',
    },
  ],

  projects: <Project[]>[
    {
      id: 'helpsy',
      kicker: 'Tech Lead & Architect',
      status: 'production',
      name: 'Helpsy',
      sub: 'Mental-health clinic & therapy platform',
      description:
        'A multi-tenant platform for clinics, therapists and organizations: online booking, payments, psychology tests, ticketing, SMS notifications and per-tenant sites. I designed its architecture and lead the backend, frontend and infrastructure.',
      tags: ['.NET', 'gRPC', 'RabbitMQ', 'PostgreSQL', 'Redis', 'Docker', 'Next.js', 'GitLab CI'],
      link: 'https://helpsy.ir',
      featured: true,
    },
    {
      id: 'barnabus',
      kicker: 'Tech Lead',
      status: 'production',
      name: 'Barnabus',
      sub: 'Identity, platform & delivery for a healthcare product family',
      description:
        'I lead the backend and development team. I designed and built the Go identity provider every product signs in through (single sign-on, multi-factor authentication, OAuth2 / OIDC, multi-tenant and fully audited), and I own the architecture, AWS infrastructure, CI/CD and releases across healthcare, learning and operations products.',
      tags: ['Go', 'OAuth2 / OIDC', 'PostgreSQL', 'Redis', 'AWS EC2', 'Docker', 'OpenTelemetry', 'Prometheus'],
      link: 'https://barnabus.ai',
    },
    {
      id: 'watch',
      kicker: 'Built for Helpsy & Barnabus',
      status: 'production',
      name: 'Watch',
      sub: 'Monitoring dashboards with AI-assisted analysis',
      description:
        'One place to see whether production is healthy: services, errors, releases, alerts, logs and traces, signed in through the company identity provider. An AI analysis step reads the signals around a problem and writes up what happened, which made our support much faster.',
      tags: ['Go', 'React', 'Prometheus', 'Loki', 'Tempo', 'Grafana', 'OpenTelemetry', 'LLM'],
    },
    {
      id: 'ojeamoozesh',
      kicker: 'Co-founder & CTO',
      status: 'in progress',
      name: 'OjeAmoozesh',
      sub: 'Study planning & counseling platform for students',
      description:
        'Students plan and track their study, work with counselors, take exams and find a counselor in the marketplace. I am rebuilding it from a legacy monolith into a .NET 10 backend and a Next.js web app, with messenger mini-apps, an Android shell and an MCP server for AI assistants.',
      tags: ['.NET 10', 'Clean Architecture', 'PostgreSQL', 'Redis', 'Hangfire', 'SignalR', 'Next.js', 'MCP'],
      link: 'https://ojeamoozesh.ir',
    },
    {
      id: 'bazyaft',
      kicker: 'Creator & Architect',
      status: 'in progress',
      name: 'Bazyaft',
      sub: 'Recyclables pickup platform for homes, businesses and industry',
      description:
        'Customers book a pickup, drivers collect and weigh on site or at a weighbridge, field marketers sign up shops and factories, and operators plan routes, settle balances and issue per-load invoices. My own software, being delivered to a collection team, with features switched on per edition so other teams can use it later. Built to keep working on Iran\'s national network during internet cutoffs.',
      tags: ['.NET 11', 'Modular monolith', 'PostgreSQL', 'PostGIS', 'SignalR', 'Next.js', 'PWA', 'MapLibre'],
    },
    {
      id: 'greenhouse',
      kicker: 'Partner',
      status: 'in progress',
      name: 'Smart Greenhouse Platform',
      sub: 'IoT monitoring for greenhouses, zone by zone',
      description:
        'ESP32 sensor boards publish telemetry over MQTT 5 to EMQX; a gateway and worker on Redis Streams check every packet, store it in TimescaleDB and acknowledge it, so devices clear their local buffers only after a reading is safe. Customers open their greenhouse, pick a zone and see live and historical readings, device health and reports. I build it with my partner, and we will run our own greenhouse, starting with mushrooms.',
      tags: ['TypeScript', 'Express', 'MQTT 5', 'EMQX', 'Redis Streams', 'TimescaleDB', 'ESP32', 'Next.js'],
    },
    {
      id: 'gymivo',
      kicker: 'Co-founder & CTO',
      status: 'launching',
      name: 'Gymivo',
      sub: 'Fitness platform connecting athletes and coaches',
      description:
        'Find a coach, get a workout plan, follow the exercises with 3D animations and muscle maps, and see your progress, with challenges and coach chat along the way. I co-founded Gymivo and am its CTO: an ASP.NET Core 10 API behind a Next.js app. Launching soon at gymivo.ir.',
      tags: ['.NET 10', 'ASP.NET Core', 'Clean Architecture', 'EF Core', 'PostgreSQL', 'JWT', 'Docker', 'Next.js'],
      link: 'https://gymivo.ir',
    },
    {
      id: 'kiosk',
      kicker: 'Owner & Architect',
      status: 'production',
      name: 'Kiosk Management',
      sub: 'Self-service payment kiosks for a public-sector client',
      description:
        'Designed and built end to end, in use as the self-service kiosks behind varzesh.kish.ir: a central admin API plus an offline-first kiosk agent with bank POS terminal and receipt-printer integration, local store-and-forward with background sync, fleet auto-update and locked-down Windows kiosk mode.',
      stats: [
        { value: 'Dozens', label: 'of kiosks' },
        { value: '1000s', label: 'transactions / day' },
        { value: 'Years', label: 'in production' },
      ],
      tags: ['.NET 8', 'Clean Architecture', 'CQRS', 'EF Core', 'PostgreSQL', 'SQLite', 'Docker', 'Windows Services'],
      link: 'https://varzesh.kish.ir',
    },
    {
      id: 'kiosell',
      kicker: 'Founder & Architect',
      status: 'in progress',
      name: 'KioSell',
      sub: 'Multi-tenant commerce & reservation SaaS',
      description:
        'A .NET 10 modular monolith with a dedicated auth server, tenant data isolation in PostgreSQL, event-driven messaging with outbox and inbox, OpenTelemetry tracing and container-based integration tests. Go gRPC gateways and a Next.js monorepo on the edges.',
      tags: ['.NET 10', 'OpenIddict', 'Kafka', 'Redis', 'MinIO', 'OpenTelemetry', 'Testcontainers', 'Go', 'Next.js'],
      link: 'https://kiosell.ir',
    },
    {
      id: 'uber',
      kicker: 'Open source',
      status: 'open source',
      name: 'Uber Data Intelligence Platform',
      sub: 'End-to-end data platform on .NET Aspire',
      description:
        'Medallion-architecture lakehouse on PostgreSQL, semantic search with Qdrant, a local LLM through Ollama and a React + Tailwind front end, orchestrated with .NET Aspire.',
      tags: ['.NET Aspire', 'PostgreSQL', 'Qdrant', 'Ollama', 'React'],
      repo: 'https://github.com/AliSoleimaniNet/Uber-Data-Intelligence-Platform',
    },
    {
      id: 'quizdsl',
      kicker: 'Open source',
      status: 'open source',
      name: 'QuizDSL Studio',
      sub: 'LLM-assisted model-driven development',
      description:
        'An Xtext DSL plus a .NET 10 service that turns natural-language prompts into DSL models and generates working quiz applications from them.',
      tags: ['Xtext', 'MDSD', '.NET 10', 'LLM'],
      repo: 'https://github.com/AliSoleimaniNet/QuizDSL-Studio',
    },
  ],

  stack: <{ group: string; items: StackItem[] }[]>[
    {
      group: 'Backend',
      items: [
        { label: 'C#', icon: 'csharp' }, { label: '.NET 9 / 10', icon: 'dot-net' }, { label: 'ASP.NET Core', icon: 'dotnetcore' },
        { label: 'Go', icon: 'go' }, { label: 'gRPC', icon: 'grpc' }, { label: 'EF Core', short: 'EF' }, { label: 'Dapper', short: 'Dp' },
        { label: 'MediatR / CQRS', short: 'CQ' }, { label: 'YARP', short: 'YP' }, { label: 'Hangfire', short: 'HF' }, { label: 'OpenIddict', short: 'OI' }, { label: 'Python', icon: 'python' },
      ],
    },
    {
      group: 'Data & Messaging',
      items: [
        { label: 'PostgreSQL', icon: 'postgresql' }, { label: 'SQL Server', icon: 'microsoftsqlserver' }, { label: 'SQLite', icon: 'sqlite' },
        { label: 'Redis', icon: 'redis' }, { label: 'RabbitMQ', icon: 'rabbitmq' }, { label: 'Kafka / Redpanda', icon: 'apachekafka' },
        { label: 'MassTransit', short: 'MT' }, { label: 'MinIO', icon: 'minio' }, { label: 'Qdrant', icon: 'qdrant' },
      ],
    },
    {
      group: 'Infra & Observability',
      items: [
        { label: 'Docker', icon: 'docker' }, { label: 'Kubernetes', icon: 'kubernetes' }, { label: 'AWS', short: 'AWS' }, { label: 'nginx', icon: 'nginx' }, { label: 'Linux', icon: 'linux' },
        { label: 'GitLab CI', icon: 'gitlab' }, { label: 'GitHub Actions', icon: 'githubactions' }, { label: 'Grafana', icon: 'grafana' },
        { label: 'Prometheus', icon: 'prometheus' }, { label: 'Loki & Tempo', short: 'LT' }, { label: 'OpenTelemetry', icon: 'opentelemetry' }, { label: 'Testcontainers', short: 'TC' },
      ],
    },
    {
      group: 'Frontend & Tooling',
      items: [
        { label: 'TypeScript', icon: 'typescript' }, { label: 'Next.js', icon: 'nextjs' }, { label: 'React', icon: 'react' },
        { label: 'Tailwind', icon: 'tailwindcss' }, { label: 'Three.js', icon: 'threejs' }, { label: 'Git', icon: 'git' }, { label: 'Ollama', icon: 'ollama' },
      ],
    },
  ],

  githubFallback: {
    followers: 11,
    public_repos: 23,
    repos: [
      { name: 'Uber-Data-Intelligence-Platform', description: '.NET Aspire data platform: medallion lakehouse, Qdrant semantic search, local LLM.', language: 'JavaScript', stargazers_count: 0, html_url: 'https://github.com/AliSoleimaniNet/Uber-Data-Intelligence-Platform', pushed_at: '2026-02-18T00:00:00Z' },
      { name: 'QuizDSL-Studio', description: 'LLM-powered MDSD framework with Xtext and .NET 10.', language: 'Java', stargazers_count: 0, html_url: 'https://github.com/AliSoleimaniNet/QuizDSL-Studio', pushed_at: '2026-02-18T00:00:00Z' },
      { name: 'ProxyChainer', description: 'Xray-core config builder chaining VLESS traffic through SOCKS proxies.', language: 'Python', stargazers_count: 2, html_url: 'https://github.com/AliSoleimaniNet/ProxyChainer', pushed_at: '2026-03-12T00:00:00Z' },
      { name: 'ExpressFinder', description: 'Automates the ExpressVPN CLI to find working locations.', language: 'Python', stargazers_count: 2, html_url: 'https://github.com/AliSoleimaniNet/ExpressFinder', pushed_at: '2026-05-27T00:00:00Z' },
      { name: 'ShamsiDate', description: 'Persian (Shamsi) calendar events and holidays.', language: 'C#', stargazers_count: 0, html_url: 'https://github.com/AliSoleimaniNet/ShamsiDate', pushed_at: '2022-02-18T00:00:00Z' },
      { name: 'Chess', description: 'WinForms chess with online play and chat.', language: 'C#', stargazers_count: 0, html_url: 'https://github.com/AliSoleimaniNet/Chess', pushed_at: '2022-03-14T00:00:00Z' },
    ],
  },
};

export type Profile = typeof profile;
