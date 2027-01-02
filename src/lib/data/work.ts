export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudyDecision {
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  number?: string;
  title: string;
  shortTitle: string;
  kind: 'Case Study' | 'Project';
  status: 'Production' | 'Prototype' | 'Open Source';
  companyOrContext: string;
  domain: string;
  timeframe: string;
  role: string;
  anonymised?: boolean;
  summary: string;
  tags: string[];
  image?: string;
  imageAspect?: 'banner' | 'standard';
  metrics: CaseStudyMetric[];
  problem: string[];
  decisionsIntro: string;
  decisions: CaseStudyDecision[];
  keyInsight?: string;
  whatChanged: string[];
  wouldDoDifferently: string[];
  myContribution: string;
  footnote?: string;
  hidden?: boolean;
  links?: {
    github?: string;
    docs?: string;
    live?: string;
  };
}

export interface TimelineEntry {
  id: string;
  years: string;
  role: string;
  company: string;
  bullets: string[];
  tags: string[];
  caseStudySlugs: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'voice-ai-pipeline',
    number: '01',
    title: 'Voice AI at Scale: 95% Faster Outbound Call Cold Starts',
    shortTitle: 'Voice AI Cold Starts',
    kind: 'Case Study',
    status: 'Production',
    companyOrContext: 'Generative Studio',
    domain: 'B2B SaaS · Voice AI · Performance Engineering',
    timeframe: '05/2025 — PRESENT',
    role: 'Full Stack Developer',
    anonymised: true,
    summary:
      'Reduced outbound call cold-start latency by 95% across telephony and WebRTC pipelines by pre-loading Silero VAD at startup, pooling ElevenLabs TTS connections, prewarming LiveKit bot subprocesses, and caching initial greetings during call setup.',
    tags: [
      'STT · LLM · TTS',
      'SILERO VAD',
      'ELEVENLABS POOLING',
      'LIVEKIT / PIPECAT',
      'TELNYX',
      'WEBRTC'
    ],
    image: '/assets/case-studies/voice-ai-pipeline.jpg',
    imageAspect: 'banner',
    metrics: [
      { label: 'Cold-Start Latency', value: '-95%' },
      { label: 'VAD Weight Load Saved', value: '300–500ms' },
      { label: 'Call Transports', value: 'Telnyx · WebRTC' }
    ],
    problem: [
      'Businesses using AI-powered outbound calling services rely on fast, natural interactions to engage their customers.',
      "However, customers answering outbound AI calls experienced an awkward silence before hearing the AI's first greeting.",
      'Profiling revealed two main bottlenecks at call start: loading PyTorch weights for Silero Voice Activity Detection (VAD) took 300–500ms per call, and opening fresh HTTP/WebSocket sessions with ElevenLabs TTS added heavy TCP/TLS handshake latency—compounded by subprocess spin-up and on-demand greeting generation.',
      'The challenge was to eliminate cold-start setup from the critical path so the AI was ready to speak the instant the customer answered.'
    ],
    decisionsIntro:
      "Rather than optimising the voice pipeline indiscriminately, I isolated every per-call initialisation cost and moved it either to application startup, connection pools, or the outbound ringing window.",
    decisions: [
      {
        title: 'Startup VAD Pre-loading',
        description:
          'Added a startup lifecycle prewarm routine that loads the PyTorch-based SileroVADAnalyzer once when the server boots and caches it globally, saving 300–500ms of weight loading on every subsequent call.'
      },
      {
        title: 'Keyed ElevenLabs TTS Connection Pooling',
        description:
          'Built lazy asyncio.Queue pools keyed by (voice_id, language). When a call ends, its active TTS instance is returned to the pool instead of closed; the next call checks out a warm connection and avoids fresh TCP/TLS/WebSocket handshakes.'
      },
      {
        title: 'Pre-warmed Bot Pool & Connection-Window Greeting Cache',
        description:
          'Initialized an idle LiveKit/Pipecat bot subprocess pool to eliminate on-demand process spin-up, and generated/cached the initial greeting as soon as the Telnyx outbound call request fired—before the customer even heard ringing.'
      }
    ],
    keyInsight:
      'Shift heavyweight model loading to boot time, reuse external TTS sockets across calls, and use the Telnyx call-connection window to prepare the first greeting before the customer picks up.',
    whatChanged: [
      'Achieved a 95% reduction in outbound call cold-start latency.',
      'Eliminated the 300–500ms per-call Silero VAD PyTorch initialization penalty and repeated ElevenLabs WebSocket handshakes.',
      'Removed awkward post-answer silence so customers hear a natural, immediate greeting on B2B outbound calls.'
    ],
    wouldDoDifferently: [
      'I would introduce granular per-stage latency telemetry from day one—separating VAD checkout, bot allocation, TTS handshake/pool wait, greeting generation, and first-audio playback—to validate regressions automatically as outbound call concurrency scales.'
    ],
    myContribution:
      'Identified the VAD, handshake, and greeting bottlenecks, designed the startup prewarming and asyncio.Queue pooling architecture, and implemented the end-to-end changes.',
    footnote:
      'Product context and implementation details have been anonymised to protect confidential information.'
  },
  {
    slug: 'full-day-prospecting-engine',
    number: '02',
    title: 'AI-Powered Prospecting for B2B Customer Acquisition',
    shortTitle: 'B2B Prospecting Engine',
    kind: 'Case Study',
    status: 'Prototype',
    companyOrContext: 'Independent GTM Initiative · Full Day',
    domain: 'B2B SaaS · Appointment Management',
    timeframe: 'GTM ENGINEERING · AI AUTOMATION',
    role: 'Developer · Self-Initiated GTM & AI Automation',
    anonymised: true,
    summary:
      'Took the initiative as a developer to help grow Full Day by finding high-fit B2B clients—identifying ~108 prospective clients and building an OpenClaw-powered prospecting prototype connecting AI-agent research with custom tools and backend APIs.',
    tags: [
      'OPENCLAW',
      'NODE.JS',
      'TYPESCRIPT',
      'DOCKER',
      'HETZNER VPS',
      'REST APIS',
      'AGENT ORCHESTRATION'
    ],
    image: '/assets/case-studies/prospecting-engine.jpg',
    imageAspect: 'banner',
    metrics: [
      { label: 'Prospective Clients', value: '~108 Found' },
      { label: 'Initial Market', value: 'Estonia (B2B)' },
      { label: 'Project Status', value: 'Prototype' }
    ],
    problem: [
      'Full Day, a B2B SaaS platform for appointment-based businesses, needed a repeatable way to identify potential customers in its target market, initially focusing on Estonia.',
      'As a developer on the application, I wanted to help grow the product beyond engineering features and take an active part in finding good-fit clients—so I took the initial charge on my own accord.',
      'Finding relevant businesses required researching individual companies, understanding their operations, identifying potential needs, and collecting contact information. I wanted to move beyond manual lead lists and build an internal prospecting system that could support the acquisition workflow from discovery to prioritization.'
    ],
    decisionsIntro:
      "Rather than building disconnected scraping scripts, I separated AI-driven research in OpenClaw from a dedicated GTM backend with explicit contracts for submission, enrichment, deduplication, scoring, and sales stages.",
    decisions: [
      {
        title: 'OpenClaw agent runtime bridged via custom plugin',
        description:
          'Deployed an OpenClaw Gateway on a Hetzner VPS using Docker for agent sessions, browser-based research, and tool execution, paired with a custom Full Day plugin to coordinate discovery against structured API operations.'
      },
      {
        title: 'Strict submission, deduplication & enrichment contracts',
        description:
          'OpenClaw submits full candidates to POST /api/candidates with a fixed schema for business fields, evidence, and contacts—never scores. GET /api/candidates/exclusions and server-side checks block duplicate domains, name+city, phone, or email, while repeat branch submissions merge new facts and evidence without overwriting status, notes, or outreach history.'
      },
      {
        title: 'Deterministic server-side scoring & sales lifecycle',
        description:
          'Server-side scoreLead() evaluates category, operations, booking, need, activity, and sourced phone/email (listing leads scoring ≥ 50 as prospects while keeping manual sales qualification separate). Leads move through new → qualified → contacted → replied → demo_scheduled → won (plus lost and disqualified), with CLI outreach events stored via add-contact.'
      }
    ],
    keyInsight:
      'Keep AI-driven research separate from prospect data governance—let the agent supply evidence and facts while the backend enforces deduplication, scoring, and stage transitions.',
    whatChanged: [
      'Identified ~108 prospective B2B clients for Full Day across the initial target market.',
      'Deployed the OpenClaw Gateway on a dedicated Hetzner VPS connected to the separate GTM backend.',
      'Implemented end-to-end backend contracts for submission (POST /api/candidates), exclusion checks (GET /api/candidates/exclusions), idempotent enrichment, scoreLead() qualification, and sales lifecycle tracking.'
    ],
    wouldDoDifferently: [
      'The data contracts and sales stages are already in place, but status changes and contactHistory events currently live only on the CLI—the API cannot yet record when a prospect replies, books a demo, or converts to a customer.',
      'Next, I would close the conversion feedback loop so won, lost, and contactHistory feed back into scoring, ranking, and choosing which businesses to research next—judging runs by qualified opportunities and conversions rather than volume (received, created, updated, excluded).'
    ],
    myContribution:
      'Took the initial charge on my own accord as a developer wanting to grow the application—identifying ~108 prospective clients, designing the system architecture, deploying the OpenClaw infrastructure, and building the backend contracts, scoring, and custom plugin integration.',
    footnote:
      'Project status: Prototype. Discovery, enrichment, deduplication, deterministic scoring, and lifecycle contracts are implemented and ~108 prospective clients were identified; API-level conversion recording and a closed-loop feedback cycle into scoring and targeting remain future work.'
  },
  {
    slug: 'ai-landing-page-builder',
    number: '03',
    title: 'From Prompt to Published: An AI-Powered Landing Page Platform',
    shortTitle: 'AI Landing Page Platform',
    kind: 'Case Study',
    status: 'Production',
    companyOrContext: 'Generative Studio',
    domain: 'AI Code Generation · Ephemeral Sandboxes · Live Preview',
    timeframe: '05/2025 — PRESENT',
    role: 'Full Stack Developer',
    anonymised: true,
    summary:
      'Contributed to an AI-powered landing page builder executing Anthropic Agent SDK edits inside isolated Daytona sandboxes, with Git-bundle state resurrection via Supabase Storage and real-time iframe previews.',
    tags: [
      'DAYTONA SANDBOXES',
      'ANTHROPIC AGENT SDK',
      'GIT BUNDLES',
      'SUPABASE STORAGE',
      'SVELTEKIT',
      'IFRAME PREVIEW'
    ],
    image: '/assets/case-studies/landing-page-builder.jpg',
    imageAspect: 'banner',
    metrics: [
      { label: 'Execution Isolation', value: 'Daytona Sandbox' },
      { label: 'State Persistence', value: 'Git → Supabase' },
      { label: 'Preview Architecture', value: 'Port 3000 Iframe' }
    ],
    problem: [
      'Allowing an AI agent to generate, edit, and serve web files (index.html, styles.css, script.js) directly on host infrastructure creates security and isolation risks.',
      'At the same time, keeping dedicated remote developer containers running indefinitely for every user project wastes cloud compute, yet users expect their entire workspace and edit history to still be there when they return.',
      'Users also needed an interactive, real-time visual preview inside the browser as they iterated with the AI, alongside reliable export and billing workflows.'
    ],
    decisionsIntro:
      'To balance strict execution isolation, low idle infrastructure cost, and instant conversational editing, I built around ephemeral sandboxes backed by portable Git snapshots.',
    decisions: [
      {
        title: 'Isolate AI file edits inside Daytona ephemeral sandboxes',
        description:
          'Ran the Anthropic Agent SDK inside remote Daytona developer sandboxes so the AI can safely create and modify index.html, styles.css, and script.js without ever touching host servers.'
      },
      {
        title: 'Git-bundle state persistence & resurrection in Supabase Storage',
        description:
          'Because sandboxes are ephemeral and garbage-collected to save cloud costs, each chat turn commits the workspace to a local Git repo, bundles it, and uploads it to Supabase Storage. When a user returns, the backend fetches the bundle, unpacks it into a fresh Daytona sandbox, and restores the full Git history.'
      },
      {
        title: 'Static HTTP preview server streamed into a SvelteKit iframe',
        description:
          'Started a static HTTP server on port 3000 inside the sandbox and passed its preview URL back to the SvelteKit frontend, rendering live edits inside a secure iframe right alongside the AI chat.'
      }
    ],
    keyInsight:
      'Treat remote sandboxes as disposable compute and Git bundles in object storage as the durable source of truth.',
    whatChanged: [
      'Safely sandboxed AI-generated code execution away from production hosts.',
      'Enabled seamless workspace resurrection across garbage-collected sandboxes while preserving full Git commit history.',
      'Delivered interactive real-time iframe previews, export workflows, and platform-wide billing and UX improvements.'
    ],
    wouldDoDifferently: [
      'Pre-warm a pool of base Daytona sandbox templates and stream incremental diffs for larger workspaces so returning users experience near-instant resurrection before the first preview paint.'
    ],
    myContribution:
      'Implemented the Daytona sandbox orchestration, Git-bundle persistence/resurrection flow with Supabase Storage, live iframe preview integration, export workflows, and billing/UX upgrades.',
    footnote:
      'Product context and internal service identifiers have been anonymised to protect confidential information.'
  },
  {
    slug: 'embeddable-ai-support-widget',
    number: '04',
    title:
      'Intelligent Customer Support: Multilingual Search & AI Tool Calling',
    shortTitle: 'Multilingual Support & Tools',
    kind: 'Case Study',
    status: 'Production',
    companyOrContext: 'Generative Studio',
    domain: 'Multi-Tenant SaaS · Real-Time SSE · PostgreSQL FTS · LLM Agents',
    timeframe: '05/2025 — PRESENT',
    role: 'Full Stack Developer',
    anonymised: true,
    summary:
      'Built a multi-tenant embeddable AI chat widget powered by SSE streaming with keepalives, dynamic availability and usage quotas, English/French PostgreSQL TSVECTOR search, and skill-gated OpenAI tool calling.',
    tags: [
      'SSE STREAMING',
      'POSTGRESQL FTS',
      'TSVECTOR / GIN',
      'OPENAI TOOLS',
      'MULTI-TENANT',
      'EN / FR LOCALIZATION'
    ],
    image: '/assets/case-studies/support-widget-search.jpg',
    imageAspect: 'banner',
    metrics: [
      { label: 'Transport', value: 'SSE + Keepalive' },
      { label: 'Search Engine', value: 'Postgres EN/FR FTS' },
      { label: 'Tool Routing', value: 'Skill-Gated Schemas' }
    ],
    problem: [
      'External businesses needed to embed a customizable AI support widget onto their own websites with predictable monthly usage limits, localized tone/language settings, and active-hour/weekend availability rules.',
      'At the backend, long-running LLM responses risked proxy timeouts over standard HTTP, teams needed fast accent-insensitive search across English and French chat transcripts without running a separate Elasticsearch cluster, and AI agents needed safe, context-lean access to internal FAQ and database search tools.'
    ],
    decisionsIntro:
      'I combined real-time SSE streaming, multi-tenant quota & schedule enforcement, native PostgreSQL bilingual search, and a skill-scoped tool framework inside one unified backend.',
    decisions: [
      {
        title: 'Multi-tenant widget config, availability & monthly usage limits',
        description:
          'Modelled per-widget settings (active_from, active_to, weekend_enabled, preferred_language, tone) enforced at query and session-creation time, paired with a usage service checking monthly conversation quotas via indexed year/month SQL counts.'
      },
      {
        title: 'Resilient Server-Sent Events (SSE) with keepalives',
        description:
          'Streamed widget responses over SSE with custom stream headers and periodic keepalive heartbeats so intermediate proxies and browsers do not drop long-lived inference streams.'
      },
      {
        title: 'Bilingual English & French PostgreSQL Full-Text Search',
        description:
          'Avoided Elasticsearch dual-write overhead by adding separate search_vector_en and search_vector_fr TSVECTOR columns with GIN indexes. Query-time language detection routes searches dynamically using unaccent + plainto_tsquery and ranks matches with ts_rank.'
      },
      {
        title: 'Skill-gated LLM tool-calling framework',
        description:
          'Created an abstract Tool base class exporting OpenAI-compatible function schemas, a @requires_skill decorator + ToolManager so agents only receive tools matching their configured skills, and an isolated ToolContext carrying scoped DB, user, and chat history.'
      }
    ],
    keyInsight:
      'Keep search transactional inside PostgreSQL and keep LLM context windows lean by gating tool schemas to declared agent skills.',
    whatChanged: [
      'Enabled external customer sites to embed configurable, localized AI support widgets with strict availability and monthly usage controls.',
      'Delivered fast, accent-insensitive English and French ranked transcript search without separate search-cluster infrastructure.',
      'Standardised how AI agents invoke FAQ and knowledge-base tools safely through scoped ToolContext execution.'
    ],
    wouldDoDifferently: [
      'Add automated bilingual search relevance benchmarks and per-tool latency/failure tracing early so prompt and schema changes can be regression-tested against real multi-tenant transcripts.'
    ],
    myContribution:
      'Built the widget configuration, availability, and usage-limit services, SSE streaming router with keepalives, EN/FR PostgreSQL TSVECTOR search with GIN indexes, and the skill-gated LLM tool-calling architecture.',
    footnote:
      'Product context and internal identifiers have been anonymised to protect confidential information.'
  },
  {
    slug: 'timechain-platform',
    hidden: true,
    title: 'FinTech Infrastructure: High-Throughput APIs & STAS-20',
    shortTitle: 'FinTech APIs & STAS-20',
    kind: 'Case Study',
    status: 'Production',
    companyOrContext: 'Timechain Labs',
    domain: 'FinTech · Backend Systems · Cloud Delivery',
    timeframe: 'OCT 2023 — APR 2025',
    role: 'Software Developer',
    summary:
      'Engineered 50+ Go and TypeScript REST APIs, reduced query latency by 60%, integrated CRM/payment gateways, and built a modular STAS-20 token wrapper with full event traceability.',
    tags: ['GO / GOLANG', 'TYPESCRIPT', 'AWS', 'DOCKER', 'REST APIS', 'CI / CD'],
    metrics: [
      { label: 'Query Latency', value: '-60%' },
      { label: 'Endpoints Shipped', value: '50+' },
      { label: 'Delivery Efficiency', value: '+30%' }
    ],
    problem: [
      'Client platforms needed reliable real-time transaction visibility across finance and support teams, auditable token operations, and predictable query performance under growing transactional workloads.'
    ],
    decisionsIntro:
      'I focused on unifying backend query efficiency, traceable token abstractions, and automated deployment pipelines across client deliveries.',
    decisions: [
      {
        title: 'Optimise query retrieval and API contracts',
        description:
          'Constructed and updated 50+ backend API endpoints covering transactional queries, offset pagination, and JWT authentication, redesigning retrieval paths to reduce query latency by 60%.'
      },
      {
        title: 'Build a modular STAS-20 token wrapper & CRM integrations',
        description:
          'Implemented transaction event logging for 100% token traceability and integrated CRM systems and payment gateways for real-time tracking by 15+ finance and support staff.'
      },
      {
        title: 'Standardise Docker + GitHub Actions delivery on AWS',
        description:
          'Containerized services on AWS EC2 and bridged technical and business requirements directly with stakeholders.'
      }
    ],
    whatChanged: [
      'Cut backend query latency by 60% across transactional API endpoints.',
      'Delivered 100% transaction event traceability via the STAS-20 token wrapper.',
      'Raised team delivery efficiency by 30% while supporting 15+ internal finance and support staff.'
    ],
    wouldDoDifferently: [
      'Introduce shared contract tests and automated query-plan regression checks early across client repositories as endpoint count scaled past 50 routes.'
    ],
    myContribution:
      'Led and contributed to Go/TypeScript REST APIs, query optimisation, CRM/payment integrations, STAS-20 wrapper architecture, and AWS CI/CD workflows.'
  },
  {
    slug: 'meta-ads-campaign-generator',
    number: '05',
    title: 'AI-Powered Meta Ads Campaign Generator',
    shortTitle: 'Meta Ads Campaign Generator',
    kind: 'Case Study',
    status: 'Prototype',
    companyOrContext: 'Proof of Concept (PoC)',
    domain: 'AI Marketing Automation · Meta Ads · Campaign Generation',
    timeframe: 'PROOF OF CONCEPT',
    role: 'Full Stack Developer',
    summary:
      'An AI-powered campaign generation platform that transforms a business website and its Meta advertising data into ready-to-review Facebook and Instagram campaigns.',
    tags: [
      'TYPESCRIPT',
      'SVELTEKIT',
      'NODE.JS',
      'VERCEL AI SDK',
      'ZOD',
      'OPENAI',
      'OPENROUTER',
      'GEMINI',
      'SPIDER CLOUD',
      'META MARKETING API'
    ],
    image: '/assets/case-studies/meta-ads-campaign-generator.jpg',
    imageAspect: 'banner',
    metrics: [
      { label: 'Project Status', value: 'PoC' },
      { label: 'Workflow Stages', value: '5 Steps' },
      { label: 'Campaign Default', value: 'Paused' }
    ],
    problem: [
      'Launching Meta ad campaigns involves several manual steps: researching a business, understanding its audience, analyzing existing ad performance, writing ad copy, creating visuals, and configuring campaigns.',
      'For agencies and businesses managing multiple advertising campaigns, this process can become repetitive and time-consuming.'
    ],
    decisionsIntro:
      'Instead of manually handling each stage, businesses can use AI to streamline campaign research, strategy, copywriting, creative generation, and campaign setup.',
    decisions: [
      {
        title: 'Business Discovery',
        description:
          'Provide a business website URL and connect a Meta advertising account. The system extracts website content and retrieves existing campaign performance insights.'
      },
      {
        title: 'AI Marketing Research',
        description:
          'An LLM analyzes the business, its offerings, audience, pain points, and advertising performance to generate a structured marketing brief.'
      },
      {
        title: 'Ad Concept Generation',
        description:
          'Generate multiple marketing angles, audience-focused messaging, and multilingual ad copy tailored to the business.'
      },
      {
        title: 'AI Creative Generation',
        description:
          'Turn approved ad concepts into visual creatives using configurable image-generation providers.'
      },
      {
        title: 'Campaign Creation',
        description:
          'Review and approve the generated creatives before creating campaigns, ad sets, and ads through the Meta Marketing API. Campaigns are created in a paused state, ensuring human control before advertising spend begins.'
      }
    ],
    keyInsight:
      'Campaigns are created in a paused state, ensuring human control before advertising spend begins.',
    whatChanged: [
      'Reduces repetitive campaign research and setup work.',
      'Accelerates ad copy and creative production.',
      'Makes campaign workflows more consistent and structured.',
      'Enables businesses and agencies to manage campaign creation through one workflow.',
      'Maintains human oversight over advertising decisions and campaign activation.'
    ],
    wouldDoDifferently: [
      'Campaign generation and the publishing workflow are implemented; successful end-to-end ad publishing remains to be validated.'
    ],
    myContribution:
      'Website content extraction and automated business discovery; Meta Marketing API integration for advertising insights and campaign management; LLM-powered marketing research and structured ad concept generation; schema-validated AI workflows using Zod; multi-provider AI integration for text and image generation; human-in-the-loop approvals and controlled campaign creation; and independent publishing error handling and execution tracking.',
    footnote:
      'Project Status: Proof of Concept (PoC). Campaign generation and the publishing workflow are implemented; successful end-to-end ad publishing remains to be validated.'
  },
  {
    slug: 'support-iq',
    number: '06',
    title: 'SupportIQ — AI Customer Support Copilot',
    shortTitle: 'SupportIQ',
    kind: 'Project',
    status: 'Open Source',
    companyOrContext: 'Personal Project',
    domain: 'RAG · Semantic Search · Full Stack AI',
    timeframe: 'FEATURED BUILD',
    role: 'Full Stack & AI Engineer',
    summary:
      'A full-stack RAG-based AI support assistant enabling companies to query internal documentation using semantic search, pgvector cosine similarity, and grounded LLM responses.',
    tags: ['FASTAPI', 'NEXT.JS', 'PGVECTOR', 'REDIS'],
    image: '/assets/generated/event_management_laptop.png',
    metrics: [
      { label: 'Vector Store', value: 'pgvector' },
      { label: 'API Layer', value: 'FastAPI' },
      { label: 'Caching', value: 'Redis' }
    ],
    problem: [
      'Keyword-only search misses user intent when querying internal documentation, while ungrounded LLM chats hallucinate answers without verifiable citations.'
    ],
    decisionsIntro:
      'Structured the application around an explicit ingestion, vector retrieval, and caching pipeline.',
    decisions: [
      {
        title: 'PostgreSQL + pgvector cosine similarity retrieval',
        description:
          'Implemented document chunking and OpenAI embeddings stored in pgvector so LLM answers stay grounded in retrieved documentation chunks.'
      },
      {
        title: 'FastAPI + Redis + Next.js separation',
        description:
          'Served embedding and retrieval APIs via FastAPI with Redis caching in front of a Next.js interface.'
      }
    ],
    whatChanged: [
      'Delivered an end-to-end RAG copilot grounding answers in internal documentation with fast repeat-query caching.'
    ],
    wouldDoDifferently: [
      'Add hybrid BM25 + vector reranking and automated evaluation sets to score retrieval precision across documentation updates.'
    ],
    myContribution:
      'Designed and built the full-stack ingestion pipeline, pgvector retrieval backend, Redis caching, and Next.js frontend.',
    links: {
      github: 'https://github.com/Riteek712/SupportIQ',
      docs: 'https://github.com/Riteek712/SupportIQ/blob/main/README.md'
    }
  },
  {
    slug: 'event-management-system',
    hidden: true,
    title: 'Queue-Based Event & Ticket Allocation System',
    shortTitle: 'Event Management System',
    kind: 'Project',
    status: 'Open Source',
    companyOrContext: 'Systems Engineering',
    domain: 'Distributed Queues · High Concurrency',
    timeframe: 'FEATURED BUILD',
    role: 'Backend Architect',
    summary:
      'A queue-based ticket distribution system built with Go and Fiber, decoupling burst traffic via RabbitMQ task queues and Redis to cut ticket allocation latency by 30%.',
    tags: ['GO', 'FIBER', 'RABBITMQ', 'REDIS'],
    image: '/assets/generated/drugx_abstract.png',
    metrics: [
      { label: 'Allocation Latency', value: '-30%' },
      { label: 'Message Broker', value: 'RabbitMQ' },
      { label: 'Runtime', value: 'Go + Fiber' }
    ],
    problem: [
      'Synchronous database locking during concurrent ticket launches creates heavy write contention and degrades checkout latency.'
    ],
    decisionsIntro:
      'Decoupled request ingestion from inventory allocation using asynchronous message queues.',
    decisions: [
      {
        title: 'RabbitMQ task queue ingestion',
        description:
          'Moved booking requests onto RabbitMQ worker queues with Go and Fiber handlers so bursts do not block HTTP threads.'
      },
      {
        title: 'Redis state coordination',
        description:
          'Used Redis to keep fast inventory checks and allocation coordination low-latency.'
      }
    ],
    whatChanged: [
      'Reduced ticket allocation latency by 30% under concurrent booking workloads.'
    ],
    wouldDoDifferently: [
      'Add dead-letter queue replay tooling and synthetic load benchmarks in CI to track p99 latency under peak traffic.'
    ],
    myContribution:
      'Architected and implemented the Go/Fiber API, RabbitMQ worker pipeline, and Redis integration.',
    links: {
      github: 'https://github.com/Riteek712/ticket-booking-system'
    }
  },
  {
    slug: 'ai-ads-campaign-manager',
    hidden: true,
    title: 'AI-Powered Ads Campaign Manager',
    shortTitle: 'AI Ads Manager',
    kind: 'Project',
    status: 'Open Source',
    companyOrContext: 'Backend Platform',
    domain: 'AdTech · OAuth 2.0 · LLM Integration',
    timeframe: 'FEATURED BUILD',
    role: 'Backend Engineer',
    summary:
      'A NestJS and Prisma backend platform managing Google Ads campaigns, performance analytics, OAuth 2.0 authentication, and AI-assisted ad copy generation.',
    tags: ['NESTJS', 'PRISMA', 'GOOGLE ADS API', 'OPENAI'],
    metrics: [
      { label: 'Auth Flow', value: 'OAuth 2.0' },
      { label: 'ORM', value: 'Prisma' },
      { label: 'Framework', value: 'NestJS' }
    ],
    problem: [
      'Campaign managers often switch between separate tools for Google Ads configuration, analytics reporting, and ad copy drafting.'
    ],
    decisionsIntro:
      'Unified campaign orchestration and AI copy generation inside a modular NestJS backend.',
    decisions: [
      {
        title: 'Modular NestJS + Prisma architecture',
        description:
          'Built structured REST modules with Prisma data modelling, OAuth 2.0 authentication, Google Ads API integration, and OpenAI copy generation endpoints.'
      }
    ],
    whatChanged: [
      'Consolidated campaign lifecycle management, analytics retrieval, and AI-assisted ad copy generation in one backend.'
    ],
    wouldDoDifferently: [
      'Add background token refresh workers and rate-limit-aware retry queues for large multi-account Google Ads syncs.'
    ],
    myContribution:
      'Built the OAuth 2.0 flows, Prisma schema, Google Ads REST modules, and OpenAI copy generation service.',
    links: {
      github: 'https://github.com/Riteek712/AI-Ads-Campaign-Manager-backend'
    }
  },
  {
    slug: 'drug-x',
    hidden: true,
    title: 'DrugX — Drug Discovery Platform',
    shortTitle: 'DrugX',
    kind: 'Project',
    status: 'Open Source',
    companyOrContext: 'Research Platform',
    domain: 'BioAI · Collaborative Research',
    timeframe: 'FEATURED BUILD',
    role: 'Full Stack Developer',
    summary:
      'A generative AI-powered drug discovery platform enabling protein structure prediction, collaborative research, and secure authentication using Resend.',
    tags: ['NEXT.JS', 'NVIDIA AI', 'MONGODB', 'TYPESCRIPT'],
    metrics: [
      { label: 'AI Platform', value: 'NVIDIA AI' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Stack', value: 'Next.js + TS' }
    ],
    problem: [
      'Protein prediction tooling and experiment tracking are often fragmented across CLI scripts, making collaborative review difficult.'
    ],
    decisionsIntro:
      'Brought prediction workflows and team collaboration into a single TypeScript web workspace.',
    decisions: [
      {
        title: 'Next.js + NVIDIA AI + MongoDB workspace',
        description:
          'Connected NVIDIA AI protein prediction interfaces with MongoDB experiment persistence and Resend-powered authentication.'
      }
    ],
    whatChanged: [
      'Enabled researchers to run predictions and review collaborative experiments from an interactive browser UI.'
    ],
    wouldDoDifferently: [
      'Persist versioned prediction parameters alongside output structures for side-by-side experiment diffs.'
    ],
    myContribution:
      'Developed the Next.js TypeScript workspace, NVIDIA AI integration, MongoDB models, and Resend authentication.',
    links: {
      github: 'https://github.com/Riteek712/drugX',
      docs: 'https://github.com/Riteek712/drugX'
    }
  }
];

export const timeline: TimelineEntry[] = [
  {
    id: 'generative-studio',
    years: '05/2025 — PRESENT',
    role: 'Full Stack Developer',
    company: 'Generative Studio',
    bullets: [
      'Architected and optimized real-time Voice AI pipelines (STT → LLM → TTS) across telephony and WebRTC environments, reducing outbound call cold-start latency by 95% via Silero VAD preloading, ElevenLabs connection pooling, and greeting caching.',
      'Contributed to an AI-powered Landing Page Builder running inside Daytona ephemeral sandboxes with Git-bundle persistence in Supabase Storage and live iframe previews.',
      'Implemented English and French full-text search for chat conversations using PostgreSQL TSVECTOR/TSQUERY ranking, GIN indexes, and unaccent matching.',
      'Built an embeddable multi-tenant AI customer support widget with SSE keepalive streaming, availability schedules, and monthly usage quotas.',
      'Contributed to a skill-gated LLM tool-calling framework converting definitions to OpenAI-compatible function schemas with scoped execution contexts.',
      'Developed responsive SvelteKit and TypeScript interfaces and led product flows and feature scoping.'
    ],
    tags: ['VOICE AI', 'DAYTONA', 'POSTGRESQL FTS', 'SSE', 'LLM TOOLS', 'SVELTEKIT'],
    caseStudySlugs: [
      'voice-ai-pipeline',
      'ai-landing-page-builder',
      'embeddable-ai-support-widget'
    ]
  },
  {
    id: 'timechain-labs',
    years: 'OCT 2023 — APR 2025',
    role: 'Software Developer',
    company: 'Timechain Labs',
    bullets: [
      'Led and contributed to developing backend REST APIs and UI workflows across multiple client projects using Go, TypeScript, and AWS.',
      'Assumed product management duties bridging technical and business requirements, raising team delivery efficiency by 30%.',
      'Integrated CRM systems and payment gateways for real-time transaction tracking utilized by 15+ finance and support staff.',
      'Built a modular token wrapper for STAS-20 tokens, featuring transaction event logging for 100% traceability.',
      'Architected high-performance APIs for backend infrastructure, optimizing query retrieval processes to achieve a 60% reduction in query latency.',
      'Streamlined deployments using Docker containers on AWS EC2 and configured automated GitHub Actions CI/CD pipelines.',
      'Constructed and updated 50+ backend API endpoints covering transactional queries, offset pagination, and JWT authentication.'
    ],
    tags: ['GO / GOLANG', 'TYPESCRIPT', 'AWS', 'DOCKER', 'REST APIS', 'CI / CD'],
    caseStudySlugs: ['timechain-platform']
  },
  {
    id: 'ultraforms-tsoc',
    years: 'MAY 2023 — OCT 2023',
    role: 'Project Lead (Ultraforms) — Timechain Summer of Code',
    company: 'Timechain Labs',
    bullets: [
      "Led a team of 6 engineers to build 'Ultraforms' and authored the project's technical architecture white paper.",
      'Designed UI wireframes and authored backend REST APIs using Node.js, Nest.js, and MongoDB, fully documenting them via Swagger.',
      'Recognized as a top contributor in the open-source program, earning an invitation to collaborate with the core engineering team.'
    ],
    tags: ['NESTJS', 'MONGODB', 'SWAGGER', 'LEADERSHIP', 'OPEN SOURCE'],
    caseStudySlugs: []
  }
];

export const education = {
  degree: 'B.Tech, Computer Science & Business Systems',
  institution: 'Heritage Institute of Technology, West Bengal'
};

export const visibleCaseStudies: CaseStudy[] = caseStudies.filter(
  (study) => !study.hidden
);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return visibleCaseStudies.find((study) => study.slug === slug);
}
