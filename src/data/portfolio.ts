import { portfolioConfigSchema, type PortfolioConfig } from "@/core/config/schema";

const rawPortfolio: PortfolioConfig = {
  meta: {
    siteTitle: "Daniel Hartono | Full-Stack Software Engineer",
    siteDescription:
      "Reusable full-stack engineer portfolio template featuring case studies, grouped technical stack, timeline, and print-ready CV.",
    defaultTheme: "soft-sage",
    copyrightName: "Daniel Hartono",
  },
  sections: {
    about: true,
    projects: true,
    skills: true,
    experience: true,
    services: true,
    achievements: true,
    testimonials: true,
    contact: true,
  },
  profile: {
    name: "Daniel Hartono",
    handle: "@danielhartono",
    role: "Full-Stack Software Engineer",
    tagline:
      "I design and ship resilient web products, clean APIs, and calm user interfaces from database schema to browser frame.",
    bio: [
      "Over the past six years I have built multi-tenant SaaS platforms, high-throughput billing services, and internal developer tooling across fintech and logistics teams.",
      "This template showcases a structured way to present engineering work: problem framing, architecture trade-offs, measurable outcomes, and honest technical depth without noisy visual gimmicks.",
    ],
    location: "Jakarta, Indonesia",
    timezone: "UTC+7 (WIB)",
    email: "hello@example.dev",
    availability: {
      status: "available",
      label: "Open to freelance and senior roles",
    },
    stats: [
      { label: "Years building", value: "6+" },
      { label: "Production launches", value: "28" },
      { label: "API uptime target", value: "99.95%" },
    ],
    principles: [
      "Model data contracts before writing interface code.",
      "Measure latency, errors, and bundle size before optimizing.",
      "Prefer boring, observable infrastructure over trendy complexity.",
      "Keep components small, accessible, and easy to delete.",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/example", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com/in/example", icon: "linkedin" },
      { label: "X / Twitter", href: "https://x.com/example", icon: "x" },
      { label: "Website", href: "https://example.dev", icon: "globe" },
    ],
  },
  projects: [
    {
      slug: "kestrel-ledger",
      title: "Kestrel Ledger",
      summary:
        "Double-entry invoicing and reconciliation workspace built for distributed B2B finance teams.",
      category: "Fullstack",
      year: "2026",
      featured: true,
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Go", "Docker"],
      role: "Lead Full-Stack Engineer",
      problem:
        "Finance analysts spent 14 hours every week reconciling Stripe webhooks, bank CSV exports, and manual journal entries across three disconnected spreadsheets.",
      approach:
        "Designed an immutable double-entry schema in PostgreSQL with idempotent Go webhook workers, transactional outbox dispatch, and a keyboard-first Next.js reconciliation grid.",
      outcome:
        "Cut weekly closing time from 14 hours to 90 minutes while eliminating duplicate ledger postings during retry spikes.",
      lessons:
        "Treating webhook ingestion as an append-only event log simplified auditing and made backfill scripts safe to run repeatedly.",
      highlights: [
        "Idempotent webhook processing with dead-letter retry controls",
        "Strict role-based access control and audit trail export",
        "Server-side virtualized tables handling 50k+ ledger rows",
      ],
      metrics: [
        { label: "Close time", value: "-89%" },
        { label: "P95 API", value: "42ms" },
        { label: "Monthly entries", value: "1.4M" },
      ],
      liveUrl: "https://example.dev/projects/kestrel-ledger",
      repoUrl: "https://github.com/example/kestrel-ledger",
    },
    {
      slug: "harbor-queue",
      title: "Harbor Queue",
      summary:
        "Observable background job orchestration API and dashboard for multi-region webhook delivery.",
      category: "Backend",
      year: "2025",
      featured: true,
      tags: ["Go", "Redis", "PostgreSQL", "OpenTelemetry", "Docker"],
      role: "Backend Architect",
      problem:
        "Customer webhook endpoints experienced intermittent timeouts, causing silent event drops and overloaded cron workers during peak traffic.",
      approach:
        "Implemented exponential backoff scheduling backed by Redis Streams, PostgreSQL durable metadata, structured OpenTelemetry traces, and a lightweight inspection UI.",
      outcome:
        "Raised successful delivery rate to 99.94% and gave support engineers self-serve replay tools without SSH access.",
      lessons:
        "Explicit circuit-breaking per tenant kept one slow downstream receiver from starving healthy customers.",
      highlights: [
        "Per-tenant concurrency limits and adaptive backoff",
        "End-to-end trace IDs linking producer API to delivery attempt",
        "One-click replay with dry-run payload diff preview",
      ],
      metrics: [
        { label: "Delivery rate", value: "99.94%" },
        { label: "Peak throughput", value: "8.2k/s" },
        { label: "Support tickets", value: "-64%" },
      ],
      repoUrl: "https://github.com/example/harbor-queue",
    },
    {
      slug: "linden-ui",
      title: "Linden Design System",
      summary:
        "Accessible React component kit and token pipeline shared across four internal web applications.",
      category: "Frontend",
      year: "2025",
      featured: true,
      tags: ["React", "TypeScript", "Tailwind CSS", "Playwright", "Storybook"],
      role: "Frontend Engineer",
      problem:
        "Product squads maintained separate modal, table, and form styles, causing inconsistent keyboard focus behavior and slow QA cycles.",
      approach:
        "Authored WAI-ARIA compliant primitives styled with CSS custom properties, automated visual regression checks with Playwright, and documented migration guides.",
      outcome:
        "Reduced duplicate UI code by 41% and cut new feature screen assembly time across product squads.",
      lessons:
        "Keeping styling tokens in plain CSS variables allowed dark and warm editorial themes without runtime style recalculation.",
      highlights: [
        "32 accessible primitives with full keyboard navigation",
        "Zero-runtime CSS variable theming for light and dark modes",
        "Automated contrast and screenshot checks in CI",
      ],
      metrics: [
        { label: "UI code cut", value: "41%" },
        { label: "Bundle delta", value: "-18KB" },
        { label: "Adopted apps", value: "4" },
      ],
      liveUrl: "https://example.dev/projects/linden-ui",
      repoUrl: "https://github.com/example/linden-ui",
    },
    {
      slug: "driftwatch-cli",
      title: "Driftwatch",
      summary:
        "Open-source CLI that detects schema drift between local migration files and staging databases.",
      category: "Open Source",
      year: "2024",
      featured: false,
      tags: ["Rust", "PostgreSQL", "Git", "Docker", "Linux"],
      role: "Creator and Maintainer",
      problem:
        "Hotfix columns added directly in staging caused recurring production deployment failures when migrations ran out of order.",
      approach:
        "Built a fast Rust CLI that diffs normalized catalog snapshots, prints readable SQL remediation hints, and exits non-zero on destructive drift.",
      outcome:
        "Adopted by small engineering teams and used internally as a pre-release verification gate.",
      lessons:
        "Deterministic JSON output made the tool trivial to wire into both shell scripts and local git hooks.",
      highlights: [
        "Snapshot comparison for tables, indexes, and constraints",
        "Human-readable diff and machine-readable JSON modes",
        "Single static binary with zero runtime dependencies",
      ],
      metrics: [
        { label: "Diff time", value: "120ms" },
        { label: "Contributors", value: "11" },
        { label: "Binary size", value: "4.6MB" },
      ],
      repoUrl: "https://github.com/example/driftwatch",
    },
    {
      slug: "relay-docs",
      title: "Relay Docs Platform",
      summary:
        "Versioned API documentation portal with interactive request playground and fast local search.",
      category: "Fullstack",
      year: "2024",
      featured: false,
      tags: ["Next.js", "TypeScript", "MDX", "Tailwind CSS", "Node.js"],
      role: "Full-Stack Engineer",
      problem:
        "Developer onboarding stalled because OpenAPI specs and narrative guides lived in separate repositories and drifted out of sync.",
      approach:
        "Unified MDX guides with parsed OpenAPI schemas at build time, adding instant client-side search and copyable cURL/TypeScript snippets.",
      outcome:
        "Shortened average time-to-first-API-call for new integrators and removed manual doc synchronization tasks.",
      lessons:
        "Generating typed request examples directly from the spec caught two mismatched parameter names before launch.",
      highlights: [
        "Build-time OpenAPI validation and typed snippet generation",
        "Keyboard-accessible search modal with section highlighting",
        "Static output for low-cost CDN hosting",
      ],
      metrics: [
        { label: "Lighthouse", value: "99" },
        { label: "First call", value: "-52%" },
        { label: "Doc pages", value: "140+" },
      ],
      liveUrl: "https://example.dev/projects/relay-docs",
    },
    {
      slug: "cairn-deploy",
      title: "Cairn Deploy Kit",
      summary:
        "Hardened Docker Compose and shell orchestration templates for single-VPS production deployments.",
      category: "DevOps",
      year: "2023",
      featured: false,
      tags: ["Docker", "Linux", "Nginx", "PostgreSQL", "Bash"],
      role: "DevOps & Platform Engineer",
      problem:
        "Small teams repeatedly spent days wiring TLS, non-root containers, healthchecks, and backups for every new side project.",
      approach:
        "Packaged idempotent shell bundles, multi-stage distroless Dockerfiles, resource limits, and automated backup verification scripts.",
      outcome:
        "Standardized service onboarding across six internal apps with predictable rollback steps.",
      lessons:
        "Strict `set -euo pipefail` guards and healthcheck polling prevent silent half-deployed states.",
      highlights: [
        "Non-root multi-stage builds with pinned base images",
        "Healthcheck-gated deploys and automated rollback hooks",
        "Encrypted nightly PostgreSQL dump verification",
      ],
      metrics: [
        { label: "Setup time", value: "15 min" },
        { label: "Image size", value: "-63%" },
        { label: "Services", value: "6" },
      ],
      repoUrl: "https://github.com/example/cairn-deploy",
    },
  ],
  skills: [
    {
      category: "Languages",
      description: "Core programming languages used across client, server, and tooling.",
      items: [
        { name: "TypeScript", level: "Production", context: "5+ yrs" },
        { name: "Go", level: "Production", context: "4 yrs" },
        { name: "SQL (PostgreSQL)", level: "Production", context: "6 yrs" },
        { name: "Python", level: "Proficient", context: "3 yrs" },
        { name: "Rust", level: "Exploring", context: "CLI tools" },
        { name: "Bash", level: "Proficient", context: "Automation" },
      ],
    },
    {
      category: "Frontend",
      description: "Accessible interfaces, state architecture, and performance tuning.",
      items: [
        { name: "React 19", level: "Production", context: "Apps & kits" },
        { name: "Next.js", level: "Production", context: "App Router" },
        { name: "Tailwind CSS", level: "Production", context: "Design tokens" },
        { name: "HTML / CSS", level: "Production", context: "Semantic A11y" },
        { name: "TanStack Query", level: "Proficient", context: "Server state" },
        { name: "Playwright", level: "Proficient", context: "E2E & visual" },
      ],
    },
    {
      category: "Backend & APIs",
      description: "Reliable service boundaries, background jobs, and observability.",
      items: [
        { name: "Node.js", level: "Production", context: "REST & BFF" },
        { name: "Chi / Fiber (Go)", level: "Production", context: "Low latency" },
        { name: "REST / OpenAPI", level: "Production", context: "Contract-first" },
        { name: "gRPC", level: "Proficient", context: "Internal RPC" },
        { name: "Webhooks & Queues", level: "Production", context: "Idempotent" },
        { name: "Zod", level: "Production", context: "Validation" },
      ],
    },
    {
      category: "Data & Infrastructure",
      description: "Storage modeling, container orchestration, and CI reliability.",
      items: [
        { name: "PostgreSQL", level: "Production", context: "Indexing & RLS" },
        { name: "Redis", level: "Production", context: "Cache & streams" },
        { name: "Docker", level: "Production", context: "Multi-stage" },
        { name: "Linux", level: "Production", context: "Hardening" },
        { name: "Nginx", level: "Proficient", context: "Reverse proxy" },
        { name: "OpenTelemetry", level: "Proficient", context: "Tracing" },
      ],
    },
  ],
  experience: [
    {
      role: "Senior Full-Stack Engineer",
      organization: "Northstar Ledger Labs",
      location: "Jakarta (Remote)",
      period: "2024 - Present",
      summary:
        "Leading architecture and delivery for billing, reconciliation, and customer-facing analytics workflows.",
      impact: [
        "Shipped double-entry invoicing engine processing 1.4M monthly records with zero data loss.",
        "Mentored four engineers on PostgreSQL query planning, contract testing, and accessible UI patterns.",
        "Reduced p95 dashboard response times by 58% via targeted composite indexes and caching.",
      ],
    },
    {
      role: "Full-Stack Software Engineer",
      organization: "Harborline Logistics",
      location: "Bandung",
      period: "2022 - 2024",
      summary:
        "Built shipment tracking APIs, dispatch dashboards, and partner webhook integrations.",
      impact: [
        "Replaced brittle cron polling with Redis-backed webhook workers reaching 99.94% delivery.",
        "Consolidated three internal React portals onto a shared accessible component system.",
      ],
    },
    {
      role: "Software Engineer",
      organization: "Cinder Studio",
      location: "Yogyakarta",
      period: "2020 - 2022",
      summary:
        "Delivered custom web applications, API integrations, and deployment automation for SaaS clients.",
      impact: [
        "Launched 12 client products using Next.js, Node.js, PostgreSQL, and Docker Compose.",
        "Standardized automated backup scripts and staging preview environments.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science",
      institution: "Institut Teknologi Nusantara",
      period: "2016 - 2020",
      note: "Focused on distributed systems, database internals, and human-computer interaction.",
    },
  ],
  services: [
    {
      title: "Full-Stack MVP Delivery",
      description:
        "End-to-end architecture and build from schema design and API contracts to deployed UI.",
      deliverables: ["Architecture blueprint", "Typed API & database", "Responsive web app"],
      scope: "4 - 8 weeks",
    },
    {
      title: "API & Performance Audit",
      description:
        "Targeted review of slow queries, N+1 endpoints, bundle bloat, and container hardening.",
      deliverables: ["Bottleneck report", "Benchmark metrics", "Prioritized PR fixes"],
      scope: "1 - 2 weeks",
    },
    {
      title: "Design System & UI Slicing",
      description:
        "Translating product specs into accessible, themeable React and Tailwind components.",
      deliverables: ["Token palette", "Reusable primitives", "Responsive verification"],
      scope: "2 - 4 weeks",
    },
  ],
  achievements: [
    {
      title: "Speaker: Designing Idempotent Webhook Systems",
      issuer: "Jakarta Backend Meetup",
      year: "2026",
    },
    {
      title: "AWS Certified Solutions Architect - Associate",
      issuer: "Amazon Web Services",
      year: "2025",
    },
    {
      title: "Finalist: Open Infrastructure Hackathon",
      issuer: "Cloud Native Community ID",
      year: "2024",
    },
  ],
  testimonials: [
    {
      quote:
        "Daniel pairs deep backend reliability with an unusually calm eye for interface detail. Our finance close went from chaotic to predictable.",
      author: "Maya Sari",
      role: "Head of Operations",
      organization: "Northstar Ledger Labs",
    },
    {
      quote:
        "Rarely do you work with an engineer who writes crisp API contracts, trims complexity before adding abstractions, and ships on schedule.",
      author: "Arif Wijaya",
      role: "VP of Engineering",
      organization: "Harborline Logistics",
    },
  ],
};

export const portfolioConfig: PortfolioConfig =
  portfolioConfigSchema.parse(rawPortfolio);
