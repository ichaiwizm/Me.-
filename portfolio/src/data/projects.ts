export type Project = {
  id: string;
  title: string;
  oneLiner: string;
  description: string;
  technologies: string[];
  category: "primary" | "secondary";
  highlights: string[];
  metrics?: string[];
  architecture?: string;
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  problem: string;
  whyItMattered: string;
  whatIBuilt: string[];
  technicalChallenges: string[];
  tradeoffs: string[];
  stack: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "ariane",
    title: "Ariane",
    oneLiner: "A personal operating system: twenty-one modules, 256 typed actions, one broker every call has to go through.",
    description: "A system I have been building for months and use every day. Twenty-one modules cover my mail, WhatsApp, calendar, contacts, Drive, bank accounts, documents, app stores and my own machines. They expose 256 typed actions, and every one of them goes through a single broker. Nothing touches a real account any other way. Agents read what arrives, judge it and act on it; routines run unattended.",
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Drizzle", "Docker", "Claude Agent SDK"],
    category: "primary",
    metrics: [
      "21 modules",
      "256 typed actions",
      "~1,500 tests",
      "3 access levels per project",
    ],
    highlights: [
      "One broker in front of everything: no module reaches a real account on its own, and a static check enforces it",
      "Access granted per project and per family of capability, at three levels: closed, read, read and send",
      "Every call logged with its verdict and the reason it passed or was refused",
      "Routines run unattended: they read what arrives, judge it, and hand it to whoever should see it",
    ],
    architecture: "A kernel holding facts and cards, a broker in front of every capability, and twenty-one annexes declared by manifest. Access tokens live per project on disk, never in a repository. The conformity suite checks both the manifests and the running annexes against a disposable database created per run.",
    caseStudy: {
      problem: "Every agent session I ran needed the same things: read my mail, look at a WhatsApp thread, check a bank balance, put a file on Drive, tell me something. Each one grew its own scripts and its own credentials, scattered across projects, with no record of what had been done in my name.",
      whyItMattered: "Credentials copied into a dozen project folders is a leak waiting to happen, and an agent acting on a real account with no log is something you cannot audit after the fact. I wanted one place where a capability is added once and every session gets it, and one log that answers what was done, by whom, and whether it was allowed.",
      whatIBuilt: [
        "A kernel with a single broker: every capability is declared in a manifest, and nothing reaches an account except through it",
        "Twenty-one annexes covering mail, WhatsApp, calendar, contacts, Drive, banks, documents, app stores, YouTube, two personal machines and more, exposing 256 typed actions",
        "An access service: one grant per project, per family of capability, at three levels (closed, read, read and send), with tokens stored outside every repository",
        "A journal of every call with its verdict and the reason it passed or was refused, including refusals the annexes never saw",
        "Routines: standing instructions that read what arrives, judge it, and deliver it to the right place without me asking",
        "A conformity suite that refuses to pass unless it runs against a real database, plus a static check that no module can bypass the broker",
      ],
      technicalChallenges: [
        "Deriving what an access can reach from the manifests rather than a hand-written list, so a new annex is available the day it exists without touching the access layer",
        "Keeping the capability list cheap to read: the full list cost 6,000 tokens per session, so it is served by family instead",
        "Running the kernel suites against a database created and destroyed per execution, so a green test can never mean an untested path",
        "Renaming 158 identifiers across 51 files without touching a single string or a single line of what the interface displays",
      ],
      tradeoffs: [
        "One broker in front of everything is a bottleneck by design: it costs a hop on every call, and buys the only place where access and logging can be enforced",
        "Typed actions per capability rather than a generic passthrough — more code to write per annex, but a refusal can name what it refused and why",
        "Sessions all run as root on the machine: the per-project split protects against a mistake, not against a determined session, and that limit is stated rather than hidden",
      ],
      stack: ["TypeScript", "Node.js", "PostgreSQL", "Drizzle", "Docker", "Claude Agent SDK", "Vitest"],
    },
  },
  {
    id: "ai-gateway",
    title: "AI Gateway",
    oneLiner: "OpenAI-compatible multi-provider gateway with fallback, circuit breakers, deep search, image generation, transcription, and cost tracking.",
    description: "Unified API gateway centralizing access to 4 LLM providers (Claude, Codex, Gemini, GLM) behind a single OpenAI-compatible interface. Features automatic circuit breaker per provider, token fallback on rate-limit, streaming SSE, and per-model cost tracking.",
    technologies: ["Next.js", "TypeScript", "PocketBase", "Claude Agent SDK", "Deepgram", "SSE"],
    category: "secondary",
    metrics: [
      "4 LLM providers unified",
      "3-failure circuit breaker",
      "15-round iterative agents",
      "30 parallel search processes",
    ],
    highlights: [
      "Multi-provider abstraction with circuit breaker (3 failures → 60s cooldown)",
      "Autonomous code agents with iterative evaluation loops (up to 15 rounds, target ≥95%)",
      "Deep Search: 4-phase research engine (decompose → parallel search → verify → synthesize)",
      "OpenAI-compatible /v1/chat/completions and /v1/responses endpoints",
    ],
    architecture: "Provider Factory pattern with per-CLI subprocess spawning, circuit breaker wrapper, and SSE streaming pipeline. Mission engine runs iterative build→evaluate→refine loops with configurable scoring thresholds.",
    caseStudy: {
      problem: "Every app on the VPS needed LLM access, but calling providers directly meant duplicated API keys, no fallback when rate-limited, no cost visibility, and inconsistent interfaces across Claude, GPT, Gemini, and GLM.",
      whyItMattered: "Without centralization, adding a new AI feature to any app meant re-implementing auth, error handling, streaming, and cost tracking from scratch. Rate limits on one provider would silently break multiple apps.",
      whatIBuilt: [
        "A unified API gateway exposing OpenAI-compatible endpoints (/v1/chat/completions, /v1/responses, /v1/models) that any app can point to",
        "Provider Factory with 4 backends — each LLM CLI is spawned as a subprocess with stdout/stderr parsing for real-time streaming",
        "Circuit breaker per provider: after 3 consecutive failures, the provider is disabled for 60s with automatic recovery",
        "Token fallback system for Claude: detects rate-limit headers, auto-switches to a secondary API key, and tracks reset time",
        "Deep Search engine: decomposes complex queries into sub-questions, runs up to 30 parallel searches via Codex, cross-verifies results, and synthesizes with sources",
        "Mission system: autonomous code agents that execute multi-round build→evaluate→refine loops on live project codebases (up to 15 iterations, target score ≥95%)",
        "Per-model cost tracking with daily/monthly breakdowns stored in PocketBase",
      ],
      technicalChallenges: [
        "Parsing streaming output from CLI subprocesses (Claude, Codex, Gemini) with different output formats into a unified SSE stream",
        "Handling concurrent requests across providers with independent circuit breaker state — needed atomic state management without external dependencies",
        "Deep Search parallelism: running 30 concurrent Codex processes without exhausting system resources, with proper cleanup on timeout or cancellation",
        "Mission evaluation: building a reliable scoring system that can assess code quality, detect regressions, and decide whether to continue iterating or stop",
      ],
      tradeoffs: [
        "Chose CLI subprocess spawning over SDK integration — adds process management complexity but gains access to full CLI capabilities (file system, tool use) that SDKs don't expose",
        "PocketBase over PostgreSQL for persistence — lighter operational footprint, good enough for single-server scale, trades query flexibility for simplicity",
        "Fixed 60s circuit breaker cooldown rather than exponential backoff — simpler to reason about, and in practice rate limits reset on fixed windows anyway",
      ],
      stack: ["Next.js 16", "TypeScript", "PocketBase", "Claude Agent SDK", "Deepgram Nova 3", "SSE streaming"],
    },
  },
  {
    id: "ai-orchestrator",
    title: "AI Orchestrator",
    oneLiner: "Visual DAG editor for AI workflows with async BullMQ/Redis execution, immutable workflow versioning, and node-level run inspection.",
    description: "Platform for building AI pipelines as directed acyclic graphs. 6 node types (input, transform, LLM, image, HTTP, return) with topological execution, immutable versioning, and full run inspection with I/O snapshots per node.",
    technologies: ["Next.js", "React Flow", "BullMQ", "Redis", "PocketBase", "Zod"],
    category: "secondary",
    metrics: [
      "6 node types",
      "Immutable versioning",
      "Async BullMQ execution",
      "Full I/O snapshots per node",
    ],
    highlights: [
      "DAG execution with topological sort, cycle detection, and dependency resolution",
      "Durable async execution via BullMQ job queue with per-node persistence",
      "Immutable workflow versioning with Zod schema validation",
      "Run inspector with JSON snapshots of inputs, outputs, and errors per node",
    ],
    architecture: "React Flow visual editor → Zod-validated workflow definition → BullMQ queue → Worker processes nodes sequentially with upstream output propagation → PocketBase persistence at each step.",
    caseStudy: {
      problem: "AI features across apps were hardcoded as linear scripts — no reusability, no visibility into intermediate steps, no retry on failure, and no way to version or rollback a workflow.",
      whyItMattered: "As the number of AI-powered features grew, each new integration meant writing bespoke orchestration code. Debugging failures required reading logs line by line with no structured view of what happened at each step.",
      whatIBuilt: [
        "A visual DAG editor built on React Flow where you connect node types (input, transform, LLM, image, HTTP, return) into executable pipelines",
        "Execution engine that performs topological sort, detects cycles and unreachable nodes, then resolves dependencies to determine execution order",
        "BullMQ/Redis-backed job queue for durable async execution — each run is persisted immediately, then processed by a separate worker container",
        "Per-node state machine: queued → running → success/failed, with full input/output JSON snapshots stored at each transition",
        "Immutable versioning: publishing a workflow creates a frozen snapshot validated against a Zod schema — runs are always pinned to a specific version",
        "Template rendering in LLM/image prompts: {{ input.brief }}, {{ steps.node-id.field }}, {{ upstream.field }} resolved at runtime",
        "Run inspector panel: select any run, see every node's status, duration, attempt count, and expandable I/O data",
      ],
      technicalChallenges: [
        "Topological sort with proper error messages — not just 'cycle detected' but showing the exact cycle path and unreachable nodes",
        "Upstream output propagation: each node needs access to outputs from all ancestor nodes, not just direct parents — required building a resolution graph",
        "Keeping the visual editor in sync with the execution model — React Flow's data model doesn't map 1:1 to the execution plan, so there's a translation layer",
        "Worker isolation: the BullMQ worker runs in its own Docker container with its own Node process, needs access to PocketBase and AI providers independently",
      ],
      tradeoffs: [
        "BullMQ + Redis over a simpler in-process queue — adds operational complexity (Redis container, worker container) but gains durability, crash recovery, and horizontal scaling potential",
        "Zod for schema validation instead of JSON Schema — better TypeScript integration and more readable error messages, but less portable outside the Node ecosystem",
        "No fan-out/fan-in in v1 — kept the execution model strictly sequential per DAG path to avoid the complexity of parallel node execution and merge semantics",
      ],
      stack: ["Next.js 16", "React Flow (@xyflow/react)", "BullMQ", "Redis 7", "PocketBase", "Zod v4", "Vitest"],
    },
  },
  {
    id: "api-hub",
    title: "API Hub",
    oneLiner: "Fastify-based API facade centralizing six internal services with auth propagation, SSE streaming, rate limiting, and generated agent docs.",
    description: "Lightweight reverse proxy on port 3100 that unifies access to 6 internal apps behind a single API key. Handles PocketBase auth propagation, SSE/streaming passthrough, rate limiting, and auto-generates OpenAPI docs and agent skill files.",
    technologies: ["Fastify", "TypeScript", "Swagger/OpenAPI", "PocketBase SDK"],
    category: "secondary",
    metrics: [
      "~120 routes proxied",
      "6 services unified",
      "100 req/min rate limit",
      "10-min auth cache",
    ],
    highlights: [
      "~120 routes proxied across 6 services with transparent auth injection",
      "SSE/streaming passthrough with proper client disconnect handling",
      "Auto-generated Swagger UI + SKILL.md files for AI agent consumption",
      "PocketBase service account auth with 10-minute token cache",
    ],
    caseStudy: {
      problem: "6 internal apps each had their own API, auth mechanism, and port. External consumers (AI agents, automations, mobile) needed to know about each service individually — different URLs, different auth, different formats.",
      whyItMattered: "Every new integration point meant configuring a new service URL, handling its specific auth, and dealing with its particular streaming behavior. AI agents couldn't discover available APIs without hardcoded knowledge.",
      whatIBuilt: [
        "A Fastify-based API gateway that dynamically registers ~120 routes from a declarative config (apps.ts), mapping hub paths to internal service paths",
        "Transparent PocketBase auth propagation: the hub authenticates as a service account, caches the token for 10 minutes, and injects it into proxied requests",
        "SSE/streaming passthrough: routes marked as stream pipe the response body directly to the client via reply.raw, with proper handling of client disconnects",
        "Rate limiting at 100 req/min per API key via @fastify/rate-limit",
        "Auto-generated Swagger UI at /docs from Fastify route schemas",
        "SKILL.md generator (npm run generate-skills) that produces structured documentation for AI agents — each app gets a skill file with workflows and curl examples",
        "Health endpoint that pings all upstream services and returns their status",
      ],
      technicalChallenges: [
        "SSE passthrough: Fastify's reply abstraction doesn't support raw streaming well — had to bypass it with reply.raw and manually handle headers, chunked transfer, and client abort detection",
        "Auth diversity: some services use PocketBase cookies, others use internal API keys, one uses no auth — the proxy layer needed per-service auth strategies",
        "Dynamic route registration from config: Fastify expects routes at startup, but the config is data-driven — needed a registration loop that handles path params, query forwarding, and timeout overrides",
      ],
      tradeoffs: [
        "Fastify over Nginx/Traefik — more code to write but gains programmatic auth injection, per-route timeout control, and the ability to generate skill docs from the same config",
        "Single API key for all services rather than per-service keys — simpler for consumers, relies on the hub being the trust boundary",
        "No request/response transformation — the hub is a pure proxy, doesn't modify payloads, which keeps it simple but means consumers must match each service's API format",
      ],
      stack: ["Fastify 5", "TypeScript", "@fastify/swagger", "@fastify/rate-limit", "PocketBase SDK"],
    },
  },
  {
    id: "vps-dashboard",
    title: "VPS Dashboard",
    oneLiner: "Control plane for Docker services, monitoring, deployments, backups, alerts, migration exports, and automated resource protection.",
    description: "Full-featured server management dashboard: Docker container lifecycle, project deployment wizard (14 templates, auto SSL, PocketBase setup, GitHub CI/CD), real-time monitoring with alerts via Signal/push, automated resource protection (AutoWatch), and complete VPS export for migration.",
    technologies: ["Next.js", "TypeScript", "Docker API", "PocketBase", "Recharts", "web-push"],
    category: "secondary",
    metrics: [
      "14 project templates",
      "45+ deployed apps managed",
      "30+ API routes",
      "4 Docker services",
    ],
    highlights: [
      "Project wizard: template → build → deploy → SSL → PocketBase → GitHub in one flow",
      "AutoWatch: auto-kills runaway containers when RAM >92% or CPU >97%",
      "LogStack: centralized error ingestion with fingerprinting, grouping, and alerts",
      "Full VPS export system with install scripts for clean migration to new server",
    ],
    architecture: "Next.js standalone app in Docker, accesses Docker Engine via a socket-proxy (Tecnativa) on an internal network. PocketBase for auth/state, Signal CLI for notifications, Nginx Proxy Manager for SSL.",
    caseStudy: {
      problem: "Managing 45+ Docker containers, deploying new projects, monitoring resources, and handling alerts was all done via SSH and manual docker commands. No visibility, no automation, no single pane of glass.",
      whyItMattered: "Without a dashboard, deploying a new project meant 10+ manual steps (copy template, install deps, build Docker, configure proxy, setup SSL, create PocketBase, init git, setup CI/CD). Missed alerts led to downtime from resource exhaustion.",
      whatIBuilt: [
        "A project deployment wizard that automates the full lifecycle: select template (14 options) → npm install → Docker build → Nginx Proxy Manager SSL config → PocketBase superuser setup → GitHub repo creation → CI/CD webhook — all in one async flow",
        "AutoWatch: background process that monitors RAM/CPU every 30s and automatically stops the most resource-hungry non-system containers when thresholds are exceeded (92% RAM, 97% CPU), with cooldown and protected container lists",
        "LogStack: centralized log ingestion endpoint that fingerprints errors, groups duplicates, tracks first/last occurrence, and triggers alerts via Signal or web push",
        "Full VPS export: archives dashboard source + all app sources + PocketBase schemas + docker-compose templates + install/configure scripts into a single tar.gz for clean migration to a new server",
        "Real-time monitoring with Recharts: CPU, RAM, disk, network, per-container metrics with history",
        "Notification system: pluggable architecture supporting Signal CLI (via REST API) and web push (VAPID), with per-user config stored in PocketBase",
        "Docker access via socket-proxy: the dashboard container never mounts /var/run/docker.sock directly — all Docker API calls go through a Tecnativa socket-proxy with granular permission controls",
      ],
      technicalChallenges: [
        "Docker socket security: mounting the Docker socket gives root-equivalent access — solved with a dedicated socket-proxy container that whitelists specific API endpoints (containers, images, networks) and blocks dangerous operations",
        "Async deployment pipeline: each step can fail independently (npm install, Docker build, proxy config) — needed a job system with per-step status tracking and rollback guidance",
        "Export reproducibility: ensuring the export archive contains everything needed to recreate the entire server on a fresh Ubuntu — including VAPID key generation, PocketBase schema import with auth, and docker-compose template resolution",
        "Signal CLI integration: linking a Signal account via QR code from a web UI, then sending notifications through the REST API — required handling the device linking flow and account state management",
      ],
      tradeoffs: [
        "Next.js standalone in Docker over a lighter framework — heavier image but gains SSR for the dashboard, API routes co-located with the UI, and the same stack as all other apps on the VPS",
        "PocketBase over a dedicated database — simpler ops, single binary, but limits query complexity and doesn't support migrations well",
        "Socket-proxy over direct Docker socket mount — adds a container and network hop but eliminates the root-access security risk",
        "Signal over email/Slack for alerts — unconventional but works for a personal server where Signal is already used daily",
      ],
      stack: ["Next.js 16", "TypeScript", "Docker Engine API", "PocketBase", "Recharts", "web-push", "node-cron", "Nginx Proxy Manager API"],
    },
  },
  {
    id: "story-maker",
    title: "Story Maker",
    oneLiner: "Creative studio for building fictional worlds with AI-generated images, comics editor, and video clips.",
    description: "Platform for creating fictional universes — worlds, styles, characters, locations, scenes — with coherent AI image/video generation. Includes a full comic book editor (pages, panels, speech bubbles, print-ready PDF export) and video clip studio.",
    technologies: ["Next.js", "BullMQ", "Redis", "PocketBase", "Kie.ai", "jsPDF"],
    category: "secondary",
    metrics: ["6 AI models", "11 PB collections", "3-retry with backoff"],
    highlights: [
      "Prompt engine assembles world + style + entities + scene into provider-optimized prompts",
      "Comic editor with layouts, dialogue bubbles, continuity tracking, PDF export",
      "Async job queue with retry (3 attempts, exponential backoff) and circuit breaker",
    ],
  },
  {
    id: "axiom",
    title: "Axiom",
    oneLiner: "Personal knowledge base with vector search over WhatsApp exports, emails, and notes — chat with your memories via RAG.",
    description: "Import WhatsApp conversations, emails (MBOX), and text/audio notes. Everything is embedded with OpenAI text-embedding-3-small and stored in sqlite-vec for semantic search. RAG chatbot retrieves relevant memories with hybrid scoring (semantic 40%, recency 30%, quality 30%).",
    technologies: ["FastAPI", "Python", "SQLite-vec", "Vite", "React", "Deepgram"],
    category: "secondary",
    metrics: ["1536-dim embeddings", "Hybrid scoring", "Audio transcription"],
    highlights: [
      "Hybrid search: semantic embeddings + metadata filtering + context expansion",
      "Audio note transcription via Deepgram Nova 3 with automatic embedding",
      "Intent analysis decides whether to search memory or respond directly",
    ],
  },
  {
    id: "scribe",
    title: "Scribe",
    oneLiner: "Online LaTeX editor with live PDF preview, AI writing assistant, and auto-fix on compilation errors.",
    description: "Overleaf-like LaTeX editor with real-time PDF rendering (single/double page, RTL support for Hebrew). Integrated AI assistant can write, correct, and modify LaTeX in real-time with accept/reject per edit. Auto-fix: when compilation fails, AI automatically corrects the LaTeX (up to 3 retries).",
    technologies: ["Next.js", "CodeMirror 6", "PDF.js", "PocketBase", "AI Gateway"],
    category: "secondary",
    metrics: ["Live PDF preview", "RTL support", "3-retry auto-fix"],
    highlights: [
      "Live PDF preview with spread mode, RTL support, and zoom presets",
      "AI edits with per-change accept/reject workflow",
      "Auto-fix: compilation errors are sent to AI for automatic correction",
    ],
  },
  {
    id: "futur",
    title: "Futur",
    oneLiner: "Calibrated forecasting on markets, macro and geopolitics by a committee of agents, with a public Brier score.",
    description: "Binary questions go to a committee of headless agents that each produce a calibrated probability. The question is resolved on facts, the forecast is scored on Brier, and virtual bets are placed against the market price.",
    technologies: ["Next.js", "TypeScript", "PocketBase", "Claude Agent SDK"],
    category: "secondary",
    metrics: ["Committee of agents", "Public Brier score", "Virtual bets vs market"],
    highlights: [
      "Each forecast is produced by several agents and aggregated, not by a single call",
      "Resolution is factual and dated, so the score cannot be argued with afterwards",
      "Brier score published openly, including the bad ones",
    ],
  },
  {
    id: "uxreplay",
    title: "UXReplay",
    oneLiner: "An agent that walks through a product, films what it does, and reports where users get stuck.",
    description: "An AI agent drives a real browser through a user journey, records the video, and produces a structured report of the friction points it hit along the way.",
    technologies: ["Playwright", "TypeScript", "Node.js"],
    category: "secondary",
    metrics: ["Video + structured report", "Real browser", "Journey replay"],
    highlights: [
      "Runs the journey in a real browser rather than a simulation",
      "Every friction point is tied to the moment in the video where it happened",
      "Report is structured, so two runs of the same journey can be compared",
    ],
  },
  {
    id: "showroom",
    title: "Showroom",
    oneLiner: "4K studio imagery for second-hand watches, faithful to the watch rather than flattering to it.",
    description: "Upload a few phone photos of a second-hand watch and get studio presentation images in 4K, generated in parallel in the background. The rule is faithful re-photography: every scratch stays, nothing is retouched away.",
    technologies: ["Next.js", "TypeScript", "PocketBase", "Kie.ai"],
    category: "secondary",
    metrics: ["4K output", "Parallel background jobs", "No retouching"],
    highlights: [
      "Image-to-image so the result is the same watch, not a generated one",
      "Jobs run in parallel in the background, the seller does not wait on the page",
      "Deliberate constraint: never improve the object, it is being sold as used",
    ],
  },
];
