export interface MetricItem {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  sublabel: string;
  detail: string;
}

export interface ExperienceItem {
  period: string;
  year: string;
  role: string;
  company: string;
  location: string;
  badge?: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  metricHighlight: string;
  problem: string;
  architectureAnalysis: string[];
  solution: string[];
  results: { label: string; value: string; detail: string }[];
}

export interface ArchitectureNode {
  id: string;
  title: string;
  category: string;
  tech: string;
  role: string;
  resilience: string;
  throughput: string;
  keyDesign: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  metrics: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  architectureHighlights: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: "Advanced" | "Expert" | "Production Proficient";
    context: string;
    years: string;
  }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Sadman Sakib Radh",
    role: "Full-Stack Software Engineer",
    tagline: "I BUILD SYSTEMS THAT DON'T FALL APART.",
    subheadline:
      "Specializing in enterprise ERP engineering, high-throughput financial ledgers, idempotent payment systems, and resilient cloud architectures with Laravel, Vue.js, Next.js, React, and PostgreSQL — backed by strong problem-solving skills, algorithmic efficiency, and full-stack execution.",
    location: "Dhaka, Bangladesh",
    email: "sakibradh@gmail.com",
    phone: "+880 1766 175701",
    github: "https://github.com/Sakib-Radh",
    linkedin: "https://www.linkedin.com/in/sadmansakibradh",
    avatar: "/images/sakib-radh.jpg",
    cvUrl: "/Sadman_Sakib_Radh_Full_Stack_CV.pdf",
    availability: "Available for Senior / Full-Stack Opportunities",
    education: {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "Rajshahi University of Engineering & Technology (RUET)",
      year: "Passing Year: 2021",
      location: "Rajshahi, Bangladesh",
    },
  },

  metrics: [
    {
      id: "experience",
      value: "5+",
      numericValue: 5,
      suffix: "+",
      label: "Years Experience",
      sublabel: "Full-Stack & Backend",
      detail: "Deep production expertise from schema design to distributed deployment.",
    },
    {
      id: "clients",
      value: "70+",
      numericValue: 70,
      suffix: "+",
      label: "Enterprise Clients",
      sublabel: "Hospitals, Wholesalers, Retail",
      detail: "Mission-critical business systems running 24/7 with zero unscheduled downtime.",
    },
    {
      id: "modules",
      value: "12+",
      numericValue: 12,
      suffix: "+",
      label: "Core ERP Modules",
      sublabel: "GL, Inventory, HR, Hospital",
      detail: "Modular service architecture ensuring high isolation and maintainability.",
    },
    {
      id: "ledger",
      value: "1M+",
      numericValue: 1000000,
      suffix: "+",
      label: "Ledger Entries Optimized",
      sublabel: "Sub-second Balances",
      detail: "Transformed 40–50s multi-table queries into 1–2s pre-aggregated summaries.",
    },
    {
      id: "workers",
      value: "30+",
      numericValue: 30,
      suffix: "+",
      label: "Asynchronous Queues",
      sublabel: "Redis & Horizon Managed",
      detail: "Decoupled heavy computation, fiscal closings, and real-time push notifications.",
    },
    {
      id: "performance",
      value: "25–50×",
      numericValue: 35,
      suffix: "×",
      label: "Query Speedup Factor",
      sublabel: "Ledger Latency Reductions",
      detail: "Optimized indexing, query execution plans, and intelligent multi-tier caching.",
    },
  ] as MetricItem[],

  experiences: [
    {
      period: "2023 – Present",
      year: "2023",
      role: "Software Engineer (Core ERP & Systems)",
      company: "Musketeers Idea Ltd",
      location: "Dhaka, Bangladesh",
      badge: "Current Role",
      description:
        "Lead engineer driving core system architecture, database optimization, and transaction safety for the flagship miSoftware enterprise ERP suite used by 70+ organizations.",
      achievements: [
        "Architected and deployed 12+ enterprise modules across General Ledger, Accounts Receivable/Payable, Inventory Control, Hospital Patient Flow, and Payroll.",
        "Engineered an idempotent payment processing engine using PostgreSQL row-level locks (SELECT FOR UPDATE) to completely eliminate race condition duplicate debits during high-concurrency gateway webhook retries.",
        "Redesigned the central general ledger reporting engine, shrinking calculation times from 40–50 seconds down to 1–2 seconds across 1,000,000+ financial transaction rows.",
        "Built a metadata-driven dynamic dashboard rendering engine supporting 16 distinct KPI visualizer cards driven purely by tenant database configuration without code releases.",
        "Orchestrated 30+ background queue workers with Redis and Laravel Horizon handling asynchronous ledger recalculations, bank reconciliations, and automated notifications.",
      ],
      techStack: [
        "Laravel",
        "PostgreSQL",
        "React",
        "Redis",
        "Docker",
        "REST APIs",
        "Linux",
        "Nginx",
      ],
    },
    {
      period: "2021 – 2023",
      year: "2021",
      role: "Software Engineer (Intern → Junior Software Engineer)",
      company: "DreamOnline Limited",
      location: "Dhaka, Bangladesh",
      badge: "2 Years",
      description:
        "Engineered scalable web applications, RESTful microservices, and reactive user interfaces for international education platforms and enterprise client reservations.",
      achievements: [
        "Constructed analytical reporting portals for an educational management ecosystem serving over 50 schools and universities with role-based access control (RBAC).",
        "Built an interactive real-time sports club and gym scheduling platform utilizing Vue.js, Vuex, and Laravel with zero double-booking concurrency guarantees.",
        "Refactored legacy MySQL schemas with composite indexes and normalized tables, cutting average API response latency by 45%.",
        "Implemented automated unit and feature test suites with PHPUnit, preventing regression anomalies across release cycles.",
      ],
      techStack: [
        "PHP",
        "Laravel",
        "Vue.js",
        "MySQL",
        "JavaScript",
        "REST APIs",
        "Git",
        "Bootstrap/Tailwind",
      ],
    },
    {
      period: "Passing Year: 2021",
      year: "2021",
      role: "B.Sc. in Computer Science & Engineering",
      company: "Rajshahi University of Engineering & Technology (RUET)",
      location: "Rajshahi, Bangladesh",
      badge: "Academic Foundation",
      description:
        "Completed rigorous curriculum in computer science fundamentals, data structures, algorithms, relational database theory, operating systems, and distributed computing.",
      achievements: [
        "Graduated with honors, focusing on software engineering, database management systems, and system optimization.",
        "Participated actively in national competitive programming contests and university hackathons.",
        "Authored capstone project on automated distributed resource allocation and scheduling.",
      ],
      techStack: [
        "C/C++",
        "Java",
        "SQL",
        "Data Structures",
        "Algorithms",
        "Computer Networks",
        "Database Systems",
      ],
    },
  ] as ExperienceItem[],

  caseStudies: [
    {
      id: "ledger-optimization",
      title: "Ledger Query Optimization: 40–50s to 1–2s",
      subtitle: "High-Volume Financial Aggregation at Scale",
      category: "Database & Performance Engineering",
      metricHighlight: "97.7% Latency Drop",
      problem:
        "In miSoftware ERP, business clients with over 1,000,000 ledger rows suffered severe dashboard freezes. Generating balance sheets and profit & loss statements required full table scans across multiple joined tables, taking 40–50 seconds and pegging database CPU usage at 89%.",
      architectureAnalysis: [
        "Raw transactional tables (journal_entries, voucher_lines) contained unindexed composite queries filtered by fiscal period, cost center, and account class.",
        "Runtime SQL GROUP BY and SUM aggregations were executed repeatedly for identical date ranges on every page reload.",
        "Lack of tenant-level caching led to repeated lock contention during concurrent accounting close cycles.",
      ],
      solution: [
        "Architected pre-aggregated daily ledger balance summary tables updated automatically via atomic transaction observers.",
        "Implemented composite B-Tree indexes: (tenant_id, account_id, fiscal_year, entry_date).",
        "Introduced a multi-tier caching layer: Redis handles hot fiscal balance lookups with tag-based cache invalidation when new vouchers commit.",
        "Refactored raw queries into optimized CTEs (Common Table Expressions) and covered index scans.",
      ],
      results: [
        {
          label: "Query Execution Time",
          value: "1.1s",
          detail: "Down from 48.6 seconds (~44× performance boost)",
        },
        {
          label: "Database Peak CPU",
          value: "14%",
          detail: "Reduced from 89% peak utilization during month-end closing",
        },
        {
          label: "Memory Consumption",
          value: "-72%",
          detail: "Eliminated memory-swapping from large group-by temp tables",
        },
      ],
    },
    {
      id: "payment-concurrency",
      title: "Zero Duplicate Charges: Concurrency-Safe Payments",
      subtitle: "Idempotent Financial State Machine & Pessimistic Locking",
      category: "Transaction Safety & Concurrency",
      metricHighlight: "0 Over-charges in 100k+ Transactions",
      problem:
        "Payment gateways and Mobile Financial Services (MFS such as bKash and Nagad) dispatch automated webhook callbacks. During transient network latency, duplicate webhooks hit the endpoint simultaneously within a 20ms window, risking race conditions and duplicate ledger balance credits.",
      architectureAnalysis: [
        "Standard optimistic database reads checked if payment_status === 'pending' before updating, but two concurrent threads both read 'pending' simultaneously before either wrote.",
        "Lack of strict transaction isolation boundaries allowed double-crediting customer account ledgers.",
      ],
      solution: [
        "Implemented PostgreSQL row-level pessimistic locks (SELECT ... FOR UPDATE) scoped inside strict DB transaction boundaries.",
        "Enforced an immutable 8-state payment lifecycle: INITIATED -> PROCESSING -> VERIFIED -> AUTHORIZED -> CAPTURED -> SETTLED (with branching FAILED and REFUNDED states).",
        "Introduced distributed Redis idempotency locks based on SHA-256 (tenant_id + gateway_transaction_id) with 60-second TTL.",
        "Integrated HMAC payload signature verification to prevent replay and spoofing attacks.",
      ],
      results: [
        {
          label: "Duplicate Charges",
          value: "0.00%",
          detail: "Zero duplicate transactions recorded across 100,000+ real payments",
        },
        {
          label: "Concurrency Window",
          value: "< 5ms",
          detail: "Thread serialization resolves in single-digit milliseconds",
        },
        {
          label: "Reconciliation Discrepancy",
          value: "$0.00",
          detail: "100% automated ledger matching with bank settlement batches",
        },
      ],
    },
    {
      id: "dynamic-erp-dashboard",
      title: "Config-Driven ERP Dashboard Engine",
      subtitle: "16 Dynamic Card Types Without Code Deployments",
      category: "Enterprise System Design",
      metricHighlight: "5-Min Client Onboarding",
      problem:
        "With 70+ clients spanning hospitals, wholesale distribution, manufacturing, and retail, each company demanded vastly different analytics on their home screen. Writing hardcoded views resulted in code branching chaos and slow feature releases.",
      architectureAnalysis: [
        "Maintaining custom UI views per client created technical debt and high regression risk.",
        "Changes in business KPIs required frontend engineering cycles, code reviews, and production deployments.",
      ],
      solution: [
        "Engineered a metadata-driven declarative dashboard engine with 16 swappable card archetypes (Trend lines, Balance bars, Velocity meters, Alert lists, Target gauges, Revenue heatmaps).",
        "Defined a typed JSON schema stored in PostgreSQL that specifies card layout, position, metric data sources, permission masks, and refresh intervals.",
        "Built a unified backend Data Aggregator Pipeline that resolves dynamic card queries in parallel with memoized cache pooling.",
      ],
      results: [
        {
          label: "Deployment Overhead",
          value: "0 min",
          detail: "Tailor dashboard views for new clients with zero code deployment",
        },
        {
          label: "Supported Card Types",
          value: "16 Types",
          detail: "Covers financial, inventory, patient, and operational telemetry",
        },
        {
          label: "Client Retention",
          value: "99.2%",
          detail: "High customer satisfaction through deeply personalized dashboards",
        },
      ],
    },
    {
      id: "integration-hub",
      title: "Multi-Tenant Integration Hub & Sync Pipeline",
      subtitle: "Resilient Asynchronous Data Flow Across Distributed Nodes",
      category: "Distributed Architecture",
      metricHighlight: "99.98% Sync Reliability",
      problem:
        "Clients operating branch offices and external e-commerce portals required real-time synchronization with the central ERP for stock levels, price books, and sales journals over intermittent internet connections.",
      architectureAnalysis: [
        "Synchronous HTTP calls blocked transaction threads when branch servers experienced high packet loss or network dropouts.",
        "Unordered payload delivery caused out-of-sequence updates (e.g. price update overwriting newer sale price).",
      ],
      solution: [
        "Designed an asynchronous sync hub leveraging Redis queues with sequenced idempotency vectors and monotonic revision clocks.",
        "Engineered automatic exponential backoff with jitter and isolated Dead Letter Queues (DLQ) for anomalous payloads.",
        "Built a visual Sync Telemetry Console allowing system administrators to inspect, replay, and monitor queue health in real time.",
      ],
      results: [
        {
          label: "Delivery Reliability",
          value: "99.98%",
          detail: "Automatic self-healing recovers from packet drops and network outages",
        },
        {
          label: "Queue Backlog Handling",
          value: "10k/min",
          detail: "High burst tolerance without degrading core ERP responsiveness",
        },
        {
          label: "Data Consistency",
          value: "Strict",
          detail: "Revision-vector timestamps eliminate out-of-order state overwrites",
        },
      ],
    },
  ] as CaseStudy[],

  architectureNodes: [
    {
      id: "client-tier",
      title: "Client & Presentation Tier",
      category: "Frontend",
      tech: "Next.js 16, React 19, Tailwind CSS v4, Vue.js 3",
      role: "Renders reactive dashboards, initiates requests, manages client state, and renders telemetry visualizers.",
      resilience: "Optimistic UI mutations, client-side route caching, responsive mobile viewport adaptivity.",
      throughput: "Client-side virtualized lists handling 10,000+ DOM rows smoothly.",
      keyDesign: "Component modularity with strict TypeScript typing and accessibility standards.",
    },
    {
      id: "gateway-tier",
      title: "Edge / Reverse Proxy Gateway",
      category: "Networking",
      tech: "Nginx, SSL/TLS Termination, Brotli, HTTP/2",
      role: "Directs incoming client traffic, enforces rate limiting, terminates SSL, and compresses payloads.",
      resilience: "DDoS mitigation rules, automated failover routing, upstream health checks.",
      throughput: "Sub-10ms proxy overhead handling 5,000+ concurrent connections.",
      keyDesign: "Custom header injection for distributed tracing and request ID propagation.",
    },
    {
      id: "app-tier",
      title: "Application & Domain Service Layer",
      category: "Backend Core",
      tech: "Laravel 11/12 (PHP 8.3), Modular Domain Architecture",
      role: "Enforces business logic, domain services, authorization policies, validation, and transaction orchestrations.",
      resilience: "Strict database transaction boundaries, custom exception sanitization, structured logging.",
      throughput: "Stateless container instances horizontally scalable behind load balancers.",
      keyDesign: "Hexagonal service layer decoupling controllers from ORM and external gateway drivers.",
    },
    {
      id: "cache-tier",
      title: "In-Memory Cache & Message Broker",
      category: "Cache & Broker",
      tech: "Redis 7.x, Redis Sentinel / Cluster",
      role: "Caches hot fiscal balances, session state, and powers Laravel Horizon queue dispatchers.",
      resilience: "AOF (Append Only File) persistence, automated replica failover, memory eviction policies.",
      throughput: "Sub-millisecond read/write latency at 100,000+ ops/sec.",
      keyDesign: "Tag-based cache invalidation linked to database mutation observers.",
    },
    {
      id: "worker-tier",
      title: "Asynchronous Worker Fleet",
      category: "Async Processing",
      tech: "Supervisor, Laravel Horizon, 30+ Dedicated Queues",
      role: "Executes long-running jobs: monthly ledger recalculations, payroll generation, bank sync, and PDF rendering.",
      resilience: "Automatic exponential backoff retries, dead letter queue quarantine, timeout alarms.",
      throughput: "Processes thousands of jobs/minute without starving web request threads.",
      keyDesign: "Strict job idempotency ensuring re-running failed jobs never duplicates side effects.",
    },
    {
      id: "db-tier",
      title: "Relational Persistence & Storage",
      category: "Database",
      tech: "PostgreSQL 16 & MySQL 8, WAL Logging",
      role: "Stores all financial records, audit trails, tenant configurations, and ledger balances.",
      resilience: "Row-level pessimistic locking (SELECT FOR UPDATE), read replicas, automated point-in-time recovery.",
      throughput: "Optimized B-tree and composite indexing delivering 1–2s queries on 1M+ rows.",
      keyDesign: "Foreign key constraints, partial indexes for active tenants, strict ACID isolation.",
    },
    {
      id: "gateways-tier",
      title: "Third-Party & Integration Layer",
      category: "External Services",
      tech: "bKash, Nagad, SSLCommerz, Stripe, Cloudinary, Twilio",
      role: "Facilitates real-time payment collections, cloud asset storage, and multi-channel transactional SMS alerts.",
      resilience: "Circuit breakers, webhook idempotency guards, cryptographic HMAC validation.",
      throughput: "Decoupled asynchronous webhooks prevent gateway downtime from freezing the ERP.",
      keyDesign: "Pluggable driver pattern allowing new payment providers to be added in hours.",
    },
    {
      id: "infra-tier",
      title: "Containerization & DevOps",
      category: "Infrastructure",
      tech: "Docker, Docker Compose, Linux (Ubuntu), GitHub Actions",
      role: "Standardizes development and production environments, executes CI/CD test suites, and orchestrates releases.",
      resilience: "Zero-downtime rolling deployments, automated database migration rollback tests.",
      throughput: "Lightweight Alpine/Debian slim images optimized for minimal resource footprints.",
      keyDesign: "Infrastructure-as-code manifests with environment variable secret segregation.",
    },
  ] as ArchitectureNode[],

  projects: [
    {
      id: "saas-erp",
      title: "Multi-Tenant SaaS ERP Engine",
      subtitle: "Enterprise Resource Planning Platform",
      category: "Enterprise Full-Stack",
      description:
        "A modular, scalable SaaS ERP platform engineered with Laravel 12 and React. Features tenant data isolation, dynamic chart of accounts, double-entry bookkeeping, automated fiscal period closing, and granular role-based access control.",
      metrics: ["12+ Core Modules", "Zero Cross-Tenant Leakage", "Sub-second Ledger Balance Querying"],
      tags: ["Laravel 12", "React 19", "PostgreSQL", "Redis", "Docker", "Tailwind CSS"],
      githubUrl: "https://github.com/Sakib-Radh/saas-erp",
      featured: true,
      architectureHighlights: [
        "Multi-tenant schema routing with strict tenant isolation barriers.",
        "Double-entry bookkeeping validation engine guaranteeing zero unbalanced journals.",
        "Dynamic chart of accounts supporting custom multi-level nested hierarchies.",
      ],
    },
    {
      id: "warehouse-management",
      title: "Warehouse Management System (WMS)",
      subtitle: "High-Concurrency Inventory Movement & Allocation",
      category: "Systems & Database",
      description:
        "High-performance inventory movement engine engineered to handle concurrent stock transfers, receiving, and dispatching. Built with Laravel 11 and PostgreSQL pessimistic locking to eliminate race condition overselling.",
      metrics: ["Zero Negative Inventory", "Pessimistic Locking", "Sub-10ms Stock Allocation"],
      tags: ["Laravel 11", "PostgreSQL", "Redis", "Docker Sail", "Pessimistic Locking"],
      githubUrl: "https://github.com/Sakib-Radh/warehouse-management-system",
      featured: true,
      architectureHighlights: [
        "SELECT FOR UPDATE row-level locking ensures parallel orders never cause negative inventory.",
        "Automatic bin-location routing and FIFO/LIFO dispatch logic.",
        "Real-time stock threshold notifications dispatched via Redis queues.",
      ],
    },
    {
      id: "buddy-script",
      title: "Buddy Script Social Platform",
      subtitle: "Next.js App Router & Prisma Architecture",
      category: "Modern Web Platform",
      description:
        "Full-stack social communication platform built with the Next.js App Router, Prisma ORM, PostgreSQL, and Cloudinary. Features threaded nested comments, optimistic UI like reactions, media upload pipelines, and server actions.",
      metrics: ["Live Production App", "Optimistic Mutations", "Server-Side Rendered SEO"],
      tags: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary", "Vercel", "TypeScript"],
      githubUrl: "https://github.com/Sakib-Radh/buddy-script",
      liveUrl: "https://buddy-script-ashen.vercel.app",
      featured: true,
      architectureHighlights: [
        "Utilizes React Server Components (RSC) for minimal client bundle size.",
        "Optimistic UI state updates for immediate user feedback on comments and likes.",
        "Cloudinary integration with automated image resizing, WebP conversion, and CDN caching.",
      ],
    },
    {
      id: "event-reminder",
      title: "Automated Event Reminder & Dispatcher",
      subtitle: "Asynchronous Notification Scheduling Platform",
      category: "Full-Stack Application",
      description:
        "High-throughput event notification scheduler with bulk CSV contact ingestion and asynchronous queue dispatching. Built with Laravel, Vue.js, MySQL, and Laravel Sanctum for secure token-based authentication.",
      metrics: ["Chunked CSV Ingestion", "Async Queue Dispatching", "Sanctum Auth"],
      tags: ["Laravel", "Vue.js 3", "MySQL", "Laravel Sanctum", "Queued Jobs"],
      githubUrl: "https://github.com/Sakib-Radh/event-reminder-app",
      featured: false,
      architectureHighlights: [
        "Chunked stream processing handles multi-thousand-row CSV uploads without memory spikes.",
        "Cron-driven scheduler checks upcoming milestones and triggers SMS/Email queue jobs.",
        "Single Page Application (SPA) frontend with reactive status boards in Vue.js.",
      ],
    },
  ] as ProjectItem[],

  skillCategories: [
    {
      category: "Backend & Systems",
      description: "Production-grade backend architectures, API protocols, and transaction management.",
      skills: [
        { name: "PHP & Laravel", level: "Expert", context: "12+ ERP modules, Horizon, custom service providers, Eloquent tuning", years: "5+ yrs" },
        { name: "Node.js & Express", level: "Production Proficient", context: "REST APIs, asynchronous event processing, microservices", years: "3+ yrs" },
        { name: "RESTful API Design", level: "Expert", context: "Clean JSON specs, versioning, rate-limiting, OAuth2/Sanctum", years: "5+ yrs" },
        { name: "Microservices & Queue Architecture", level: "Expert", context: "Redis Queues, Horizon, job serialization, dead-letter recovery", years: "4+ yrs" },
      ],
    },
    {
      category: "Databases & Optimization",
      description: "Relational modeling, indexing strategies, transaction isolation, and caching layers.",
      skills: [
        { name: "PostgreSQL", level: "Expert", context: "Row-level locks (SELECT FOR UPDATE), partial indexes, CTEs, schema design", years: "4+ yrs" },
        { name: "MySQL", level: "Expert", context: "Query execution plan analysis, index tuning, composite keys, replication", years: "5+ yrs" },
        { name: "Redis", level: "Expert", context: "Hot cache pooling, idempotency locks, Horizon queues, pub/sub", years: "4+ yrs" },
        { name: "Query Optimization", level: "Expert", context: "40-50s down to 1-2s ledger optimizations on 1M+ rows", years: "5+ yrs" },
      ],
    },
    {
      category: "Frontend & Reactive UI",
      description: "Modern component-driven web applications, server rendering, and responsive design.",
      skills: [
        { name: "React.js", level: "Expert", context: "Custom hooks, performance profiling, component hierarchies, state management", years: "4+ yrs" },
        { name: "Next.js", level: "Expert", context: "App Router, React Server Components (RSC), server actions, SEO", years: "3+ yrs" },
        { name: "Vue.js", level: "Advanced", context: "Vue 3 Composition API, Vuex/Pinia, interactive reservation systems", years: "3+ yrs" },
        { name: "TypeScript & JavaScript", level: "Expert", context: "Strict typing, ESNext features, asynchronous programming", years: "5+ yrs" },
        { name: "Tailwind CSS", level: "Expert", context: "Custom design systems, CSS variables, dark-first UI, responsive layouts", years: "4+ yrs" },
      ],
    },
    {
      category: "DevOps & Infrastructure",
      description: "Server administration, containerized environments, and continuous delivery.",
      skills: [
        { name: "Docker & Docker Compose", level: "Advanced", context: "Multi-stage builds, isolated service stacks, Sail environments", years: "3+ yrs" },
        { name: "Linux (Ubuntu/Debian)", level: "Advanced", context: "Server administration, systemd, shell scripting, cron management", years: "5+ yrs" },
        { name: "Nginx", level: "Advanced", context: "Reverse proxy, SSL termination, rate limiting, gzip/brotli compression", years: "4+ yrs" },
        { name: "Git & GitHub CI/CD", level: "Expert", context: "Branching strategies, automated test pipelines, semantic releases", years: "5+ yrs" },
      ],
    },
    {
      category: "Problem Solving & CS Foundations",
      description: "Algorithmic thinking, advanced data structures, complexity analysis, and mathematical problem solving.",
      skills: [
        { name: "Data Structures & Algorithms", level: "Expert", context: "Graph theory, dynamic programming, trees, amortized complexity", years: "5+ yrs" },
        { name: "Competitive Programming", level: "Advanced", context: "Contest problem solving on Codeforces, LeetCode, and HackerRank", years: "4+ yrs" },
        { name: "System Optimization & Profiling", level: "Expert", context: "Execution plans, memory-leak mitigation, CPU bottleneck resolution", years: "5+ yrs" },
        { name: "Design Patterns & Clean Code", level: "Expert", context: "SOLID principles, domain-driven design, transactional state machines", years: "5+ yrs" },
      ],
    },
  ] as SkillCategory[],

  terminalCommands: [
    { cmd: "help", desc: "List all available interactive CLI commands" },
    { cmd: "whoami", desc: "Display engineer identity, specialization, and background" },
    { cmd: "skills", desc: "List categorized engineering skill set and expertise levels" },
    { cmd: "projects", desc: "Output featured open-source and enterprise projects" },
    { cmd: "experience", desc: "Show career trajectory across Musketeers Idea Ltd & DreamOnline" },
    { cmd: "benchmark", desc: "Run simulated ledger query latency comparison (48.6s vs 1.1s)" },
    { cmd: "stats", desc: "Display core production telemetry and engineering statistics" },
    { cmd: "contact", desc: "Show direct channels (Email, GitHub, Phone, LinkedIn)" },
    { cmd: "clear", desc: "Clear the terminal screen" },
  ],
};

