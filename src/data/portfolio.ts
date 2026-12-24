/**
 * Single source of truth for every word on this site.
 * Edit here, commit, and CI redeploys — no CMS, no database round-trip.
 */

export interface Experience {
  year: string;
  role: string;
  company: string;
  ownership: string;
  metric?: string;
  metricLabel?: string;
  outcome: string;
  description: string;
  technologies: string[];
}

export interface Education {
  title: string;
  name: string;
  location: string;
  year: string;
}

export interface SkillGroup {
  heading: string;
  items: string[];
}

export type CategoryId = "backend" | "mobile" | "fullstack" | "data";

export interface Category {
  id: CategoryId;
  /** Short name for chips and the nav. */
  name: string;
  /** Section heading. */
  title: string;
  /** One or two sentences a recruiter can read in five seconds. */
  summary: string;
  /** The tools this area actually used, most important first. */
  stack: string[];
}

export interface Project {
  title: string;
  category: CategoryId;
  /**
   * Kept in the data but not shown on the site. Weak, duplicate or
   * off-topic entries go here instead of being deleted, so they can come
   * back with one line.
   */
  hidden?: boolean;
  /** Shown large at the top of its category. */
  featured?: boolean;
  ownership: string;
  status: string;
  metric?: string;
  metricLabel?: string;
  outcome: string;
  org?: string;
  context: string;
  note?: string;
  /** Live product, store page, case-study page or DOI. */
  appLink?: string;
  /** Label for appLink; defaults to "Live site". */
  appLinkLabel?: string;
  /** Public source code. */
  repoLink?: string;
  description: string;
  highlights?: string[];
  technologies: string[];
}

export const MY_DETAILS = {
  name: "Mridha Imran Kabir",
  title: "Backend Engineer",
  headline: "Backend engineer who also ships Android apps and full-stack products",
  role: "IT Engineer at",
  company: "BIFPCL",
  companyLink: "https://www.bifpcl.com/",
  email: "imrankabir325@gmail.com",
  address: "Khulna, Bangladesh",
  github: "https://github.com/imrankabir02",
  // The public CV, a file under public/. Empty hides the Download CV buttons.
  cv: "/Mridha_Imran_Kabir_CV.pdf" as string,
  availability: "Open to full-time remote roles",
  // Hero portrait. Leave empty until a real photo is added under public/,
  // e.g. "/kabir.jpg"; the frame only renders when this is set.
  photo: "/kabir.webp" as string,
  photoAlt: "Illustrated portrait of Mridha Imran Kabir",
} as const;

export const ABOUT_TEXT = `Backend engineer in Django, FastAPI and Laravel, who also ships native Android apps in Kotlin, Flutter apps and full-stack TypeScript products. Most of my work is unglamorous: slow queries made fast, jobs that survive bad input, systems that tell you when they break.

I care about the 2am details — idempotent jobs, per-row error isolation, tenant data the database itself keeps from leaking, indexes chosen for the real query. I've owned systems end to end — a multi-tenant SaaS backend, a broad internal platform, workflow engines, data pipelines — from schema design through migration, deployment, and the Linux boxes they run on.

Outside the day job I build across the stack: Android apps in Kotlin and Flutter, a licensed warehouse/POS system on NestJS and React, a live alumni portal on Django and Next.js, and a published open dataset of Bangladesh's electricity demand.`;

export const SKILLSETS: string[] = [
  "REST API design",
  "Query optimisation & indexing",
  "Background jobs & queues",
  "Multi-tenant data isolation",
  "Real-time systems (WebSockets, LISTEN/NOTIFY)",
  "Geospatial queries (PostGIS)",
  "Workflow & state machines",
  "Schema design & migrations",
  "Deployment & CI/CD",
  "Offline-first & licence-based app design",
];

// Grouped the same way as the work, so a reader can match a skill to the
// projects that used it.
export const SKILL_GROUPS: SkillGroup[] = [
  {
    heading: "Backend",
    items: ["Python", "Django", "DRF", "FastAPI", "Laravel", "NestJS", "Celery", "Redis", "REST APIs", "WebSockets"],
  },
  {
    heading: "Android & mobile",
    items: ["Kotlin", "Jetpack Compose", "Room", "Flutter", "Dart", "SQLite", "Supabase", "MapLibre"],
  },
  {
    heading: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "Livewire"],
  },
  {
    heading: "Data",
    items: ["PostgreSQL", "PostGIS", "TimescaleDB", "MySQL", "MSSQL", "Row-Level Security", "PDF extraction", "Hybrid search (BM25 + vectors)"],
  },
  {
    heading: "DevOps",
    items: ["Docker", "Nginx", "Linux", "GitHub Actions", "GitLab CI", "AWS"],
  },
];

export const CATEGORIES: Category[] = [
  {
    id: "backend",
    name: "Backend",
    title: "Backend systems",
    summary:
      "My main line of work: APIs, background jobs, multi-tenant data and the deployments under them, for an employer, a SaaS client and my own projects.",
    stack: ["Django", "FastAPI", "Laravel", "PostgreSQL", "MSSQL", "Celery", "Redis", "Docker"],
  },
  {
    id: "mobile",
    name: "Android",
    title: "Android & mobile apps",
    summary:
      "Apps people install: native Kotlin with Jetpack Compose, and Flutter apps that work offline or on live data.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Flutter", "SQLite", "Supabase"],
  },
  {
    id: "fullstack",
    name: "Frontend & full-stack",
    title: "Frontend & full-stack products",
    summary:
      "Products where I built both sides: the web or desktop frontend and the API behind it.",
    stack: ["TypeScript", "React", "Next.js", "NestJS", "Django", "Supabase"],
  },
  {
    id: "data",
    name: "Data & AI",
    title: "Data & AI",
    summary:
      "Pipelines that turn messy documents into data people can trust, from a published open dataset to grounded document drafting.",
    stack: ["Python", "Scrapers", "PDF extraction", "FastAPI", "Chroma", "BM25"],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    year: "July 2026 - November 2026",
    role: "Backend Engineer (Contract)",
    company: "CloudHub",
    ownership: "LEAD",
    outcome:
      "I owned the backend architecture and the design docs that justified it.",
    description: `Led a multi-tenant B2B SaaS platform for the length of the contract, working mainly on the backend. Tenant isolation is enforced in the database with PostgreSQL Row-Level Security, so a missing WHERE clause fails closed instead of leaking another tenant's data. Also built a transactional outbox for reliable notifications, TimescaleDB time-series ingestion, and concurrency-safe scheduling. I owned the backend architecture and its design docs.`,
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "TimescaleDB",
      "Row-Level Security",
      "Transactional Outbox",
      "Celery",
      "Docker",
      "Nginx",
    ],
  },
  {
    year: "June 2025 - Present",
    role: "IT Engineer",
    company: "BIFPCL",
    ownership: "SOLE",
    metric: "80+",
    metricLabel: "MODELS",
    outcome:
      "Migrated SQLite → MSSQL in place, then kept shipping on top of it.",
    description: `Titled IT Engineer, but the work is mostly backend. Primary author of a large internal Django platform — a multi-module monolith I've built and maintained single-handed since late 2025. Migrated it from SQLite to MSSQL in place, moved slow file handling onto background workers, and extracted a heavily-used module into its own service. Plus Linux operations, containerised deployment, and monitoring.`,
    technologies: [
      "Django",
      "DRF",
      "Celery",
      "Redis",
      "MSSQL",
      "Linux",
      "Nginx",
    ],
  },
  {
    year: "January 2025 - June 2025",
    role: "Software Engineer",
    company: "Barikoi Maps",
    ownership: "BACKEND",
    outcome:
      "Geofence and nearby-point queries stayed fast as the dataset grew.",
    description: `Location-intelligence backends in Laravel and MySQL: spatial filtering — geofence containment, nearby-point lookups — and the indexing to keep it fast as data grew. Redis for caching and queues, Laravel WebSockets for real-time, Docker on AWS.`,
    technologies: [
      "Laravel",
      "MySQL",
      "Spatial Indexing",
      "Redis",
      "WebSockets",
      "Docker",
      "AWS",
    ],
  },
  {
    year: "January 2024 - January 2025",
    role: "Backend Developer",
    company: "Phone Tech BD Ltd",
    ownership: "BACKEND",
    metric: "2",
    metricLabel: "APPS",
    outcome: "Both shipped; Shifttrek is still in production.",
    description: `First professional backend role. Built two Laravel applications from scratch — including Shifttrek, a workforce-scheduling product now in production — covering schema design, REST APIs, and authentication, and refactored legacy modules that had grown hard to change safely.`,
    technologies: [
      "Laravel",
      "MySQL",
      "Livewire",
      "REST API",
      "Database Design",
    ],
  },
];

export const EDUCATIONS: Education[] = [
  {
    title: "B.Sc in Computer Science & Engineering",
    name: "Khulna University",
    location: "Khulna, Bangladesh",
    year: "January 2018 - March 2024",
  },
  {
    title: "HSC in Science",
    name: "Digraj Degree College",
    location: "Mongla, Bagerhat, Bangladesh",
    year: "2014 - 2016",
  },
];

// Each project belongs to one category; within a category, featured entries
// show first, then the rest in array order. Each card is a short
// problem → decision → tradeoff, not a screenshot. Keep them tight: one- or
// two-sentence description, at most three highlights. Employer/client systems are
// named (`org`) and described at the engineering level only — architecture and
// decisions, never data, secrets, repositories, or internal infrastructure.
//
// Hidden for now (`hidden: true`), kept so they can come back:
// - Income & Expense Tracker: an earlier build of MoneyOS, so it repeats it.
// - Supervisor Radar, content-maker: personal tools, not what a hiring reader needs.
// - BanglaHealth: an unfinished prototype; the hospital system shows the same skills.
// - Vendor Procurement Portal, Log Ingestion & Monitoring, Shifttrek, Varalagbe: put away for now (Dec 2026).
export const PROJECTS: Project[] = [
  {
    title: "CloudHR",
    category: "backend",
    featured: true,
    ownership: "LEAD",
    status: "In production",
    outcome:
      "Tenant isolation the database itself enforces — a missed WHERE clause fails closed, not open.",
    org: "Project Lead · CloudHub (2026)",
    appLink: "https://cloudhr.com.bd",
    appLinkLabel: "Public site",
    context: "FastAPI · PostgreSQL · TimescaleDB",
    note: "Client product · code is private — walkthrough on request.",
    description:
      "A multi-tenant B2B SaaS for HR, attendance, field tracking and payroll. I led the project during my CloudHub contract (July to November 2026), working mainly on the backend. The whole design turns on tenant isolation — enforced in the database with PostgreSQL Row-Level Security, so a forgotten WHERE clause fails closed instead of leaking another tenant's data.",
    highlights: [
      "Tenant isolation via database-enforced Row-Level Security, not app-layer filtering",
      "Transactional outbox so notifications survive a broker outage",
      "TimescaleDB time-series ingestion with evaluation in a background worker",
    ],
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "TimescaleDB",
      "Row-Level Security",
      "Celery",
      "Docker",
    ],
  },
  {
    title: "BIFPCL Operations Platform",
    category: "backend",
    featured: true,
    ownership: "SOLE",
    status: "In production",
    metric: "80+",
    metricLabel: "MODELS",
    outcome:
      "One author, one migration path, and still deployable as requirements keep arriving.",
    org: "Sole backend author · BIFPCL",
    context: "Django · MSSQL · Docker · CI/CD",
    note: "Internal system · code is private — walkthrough on request.",
    description:
      "The internal operations platform at BIFPCL — a multi-module Django monolith I'm the sole author of, covering a broad range of operational workflows. The engineering problem is keeping a system this wide coherent, migratable, and deployable as requirements keep arriving.",
    highlights: [
      "Visitor and material passes, guest house, vehicle and bus booking and complaints behind one sign-in; about 490 automated tests",
      "80+ models under one Django project, single-author ownership",
      "In-place SQLite → MSSQL migration behind a data-migration script",
      "Containerised nginx / uWSGI stack with a fail-fast CI pipeline",
    ],
    technologies: ["Django", "MSSQL", "Docker", "Nginx", "uWSGI", "CI/CD"],
  },
  {
    title: "Bangladesh Electricity Demand Dataset",
    category: "data",
    featured: true,
    ownership: "SOLO",
    status: "Published",
    metric: "2,469",
    metricLabel: "DAYS",
    outcome:
      "Public PDFs with no API, turned into tidy tables that check themselves.",
    context: "Python · Web scraping · PDF extraction · Zenodo",
    appLink: "https://doi.org/10.5281/zenodo.21783853",
    appLinkLabel: "Dataset on Zenodo",
    description:
      "Daily electricity demand, generation and load-shedding data for Bangladesh, reconstructed from PDF reports that BPDB and NLDC publish with no bulk download and no API. Scrapers and extractors turn them into tidy CSVs at system, zone, power-station and substation level, from 2019 to 2026, with a dataset paper in preparation.",
    highlights: [
      "Resume-safe scrapers: re-running fills gaps instead of starting over",
      "Extraction validated against identities the source itself must satisfy, not plausibility rules",
      "Versioned release with a DOI, a citation file, and ERA5 weather and BPDB's own forecast alongside",
    ],
    technologies: ["Python", "pdftotext", "Scrapers", "ERA5", "Zenodo"],
  },
  {
    title: "WPOS — Warehouse & POS with Central Licensing",
    category: "fullstack",
    ownership: "SOLO",
    status: "In development",
    outcome:
      "Stock, sales and accounts on the shop's own server, and a till that keeps selling when the connection drops.",
    context: "NestJS · React · Prisma · Ed25519",
    note: "Private repository — walkthrough on request.",
    description:
      "A warehouse and point-of-sale system that runs on the customer's own server: purchasing, stock in several warehouses, a till that works offline and syncs later, and accounting. It starts only with an Ed25519-signed licence, issued by a separate central system that I also built.",
    highlights: [
      "Catalog, purchasing, accounting and a POS with offline sync, split payments, post-dated cheques and refunds",
      "pnpm/Turborepo monorepo: client API and web, CMS API and web, and a shared licence-core package for signing, checking and machine fingerprints",
      "CMS with licence lifecycle, telemetry, releases, key rotation and an audit trail; Docker, .deb and Windows installers",
    ],
    technologies: ["NestJS", "React", "Prisma", "PostgreSQL", "Electron", "Docker"],
  },
  {
    title: "Varalagbe — Local Micro-Job Marketplace",
    category: "fullstack",
    hidden: true,
    ownership: "SOLO",
    status: "Pre-launch",
    outcome:
      "Moved the whole backend from Django to TypeScript without logging a single user out.",
    context: "TypeScript · Supabase · PostGIS · Flutter",
    note: "Private repository — walkthrough on request.",
    description:
      "A hyperlocal two-sided marketplace matching customers with nearby verified workers for household jobs, from posting a job through price negotiation, completion, a commission ledger and ratings. I migrated the backend from Django to a TypeScript API on Supabase, planned so existing sessions kept working.",
    highlights: [
      "PostGIS radius search to rank nearby workers; phone-OTP auth with rotating refresh tokens",
      "WebSocket chat fanned out across instances with Postgres LISTEN/NOTIFY, with message order preserved",
      "Customer and worker Flutter apps sharing one core package; CI on backend and mobile",
    ],
    technologies: ["TypeScript", "Hono", "Supabase", "PostGIS", "Flutter", "pg_cron"],
  },
  {
    title: "MoneyOS — Private Money Tracker",
    category: "mobile",
    featured: true,
    ownership: "SOLO",
    status: "Closed testing",
    outcome:
      "A finance app with no server at all — and still a backup that survives a lost phone.",
    context: "Flutter · SQLite · AES-256 · Android",
    appLink: "/moneyos",
    appLinkLabel: "App page & screenshots",
    description:
      "An offline-first personal finance app for Android, in English and Bangla: expenses, budgets, bills, goals, debts & dues, shop credit tabs (বাকির খাতা) and shopping lists. Records never leave the phone; backups are encrypted on the device, to a passphrase-locked file or the user's own Google Drive.",
    highlights: [
      "Reads pasted or shared bKash and bank SMS on the device and pairs both halves of a transfer, with no SMS permission",
      "Tally up: counts the gap between the app and a real wallet down to zero by category, keeps the rest as Uncategorized, and can undo any tally",
      "Reminders for money due back, for bills before, on and after the due day, and an alert when a budget nears or passes its limit",
      "17 database versions with tested migrations, 1,100+ tests, and Play Store screenshots rendered from the real screens",
    ],
    technologies: ["Flutter", "SQLite", "Provider", "AES-256", "Google Drive API", "GitHub Actions"],
  },
  {
    title: "Chess Clock — Chess, Ludo & Tournament Clock",
    category: "mobile",
    ownership: "SOLO",
    status: "Open source",
    outcome:
      "A full chess engine and a Ludo game in native Kotlin, with tests that prove the moves are legal.",
    context: "Kotlin · Jetpack Compose · Room · Android",
    repoLink: "https://github.com/imrankabir02/chess-timer",
    description:
      "A native Android board-game app with three modes: rules-correct chess against a friend or a computer bot at three levels, Ludo for two to four seats with computer players, and a tournament clock with saved time controls. Two phones can also play each other over Nearby Connections.",
    highlights: [
      "Legal move generation with pins, castling rules, en passant and under-promotion, checked by perft tests",
      "Every chess ending, including threefold repetition, the fifty-move rule and the FIDE flag-fall draw rule",
      "MVVM with Coroutines, Room for saved presets, unit and screenshot tests, and an Android CI build",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Room", "Coroutines", "Nearby Connections", "GitHub Actions"],
  },
  {
    title: "TripTrack — Live Transport Tracking",
    category: "mobile",
    featured: true,
    ownership: "SOLO",
    status: "Live",
    outcome:
      "A whole backend with no server to run — the database's own rules decide who sees what.",
    context: "Flutter · Supabase · MapLibre",
    appLink: "/triptrack",
    appLinkLabel: "App page & APK",
    description:
      "A private, approval-based transport app for a closed community of passengers, drivers and a transport authority. Passengers watch their bus live on a map, drivers broadcast GPS during a trip, and admins approve registrations and schedule trips. Access is enforced by Postgres Row Level Security rather than a custom server.",
    highlights: [
      "One Flutter app, three roles; the screens follow the signed-in user's role",
      "Schema, RLS policies and RPC functions in migrations, with RLS tests on plain PostgreSQL",
      "Bus-near-my-stoppage alerts, trip scheduling on the Bangladesh working week, Android APKs per ABI",
    ],
    technologies: ["Flutter", "Supabase", "Row Level Security", "MapLibre", "GitHub Actions"],
  },
  {
    title: "Gatepass — Approval Workflow",
    category: "backend",
    ownership: "BACKEND",
    status: "In production",
    outcome:
      "No approval can land half-applied — every transition is atomic and recoverable.",
    org: "Backend · BIFPCL",
    context: "Django · DRF · Celery · Redis",
    note: "Internal system · code is private — walkthrough on request.",
    description:
      "The gate-pass system for workers at BIFPCL, extracted from the company's operations platform into its own service. It follows a pass from application through step-by-step approval to renewal or expiry. Each transition is modelled as an explicit finite state machine, so an approval can't land in an inconsistent or unrecoverable state, even when several people act at once.",
    highlights: [
      "Approval state machine on django-fsm — atomic and recoverable, no half-applied transitions",
      "Correct-and-resubmit, renewal, automatic expiry and blocking; an interface in Bangla and English; 500+ automated tests",
      "JWT-authenticated API with bulk actions and CSV export",
      "Celery + Redis for background work and operational alerting",
    ],
    technologies: ["Django", "DRF", "Celery", "Redis", "django-fsm", "Docker"],
  },
  {
    title: "Vendor Procurement Portal",
    category: "backend",
    hidden: true,
    ownership: "BACKEND",
    status: "In production",
    metric: "2",
    metricLabel: "PORTALS",
    outcome:
      "Two audiences, one domain model, and business rules that live in exactly one place.",
    org: "Backend · BIFPCL",
    context: "Django · Services Layer · UBAC",
    note: "Internal system · code is private — walkthrough on request.",
    description:
      "BIFPCL's vendor procurement portal — a dual-portal design (external for vendors, internal for staff) over one shared domain model. The focus is separation of concerns: business rules live in a dedicated services layer, not in views or models.",
    highlights: [
      "Dual-portal architecture over one shared domain model",
      "Business rules isolated in a dedicated services layer",
      "Database-driven fine-grained access control (UBAC) with a full audit trail",
      "Access-controlled file delivery with upload validation, and per-action activity logging",
    ],
    technologies: ["Django", "Services Layer", "UBAC", "Tailwind", "Bootstrap"],
  },
  {
    title: "Hospital Patient Service System",
    category: "backend",
    ownership: "SOLO",
    status: "In development",
    outcome:
      "A patient's journey from registration to billing, with the waiting room's screen updating live.",
    org: "Backend · Healthcare client system",
    context: "Django · Channels · MSSQL",
    note: "Client system · architecture only — walkthrough on request.",
    description:
      "An integrated patient service system covering registration, queueing, consultation, investigations, inpatient care and billing. Visits get a daily serial token and a WebSocket-driven display board shows the queue live.",
    highlights: [
      "One unique ID per patient: every visit, report and prescription is found by it, and prescriptions are written in Bangla",
      "Consultations stay draft until signed, then lock; later changes are addenda, not edits",
      "Signed orders route to the owning department's worklist; inpatient charting, bedside ordering and medication administration records",
      "Role-based staff UI, invoices and payments with revenue analytics, plus characterization tests around lab and pharmacy flows",
    ],
    technologies: ["Django", "DRF", "Channels", "MSSQL", "Redis", "Docker"],
  },
  {
    title: "Log Ingestion & Monitoring",
    category: "backend",
    hidden: true,
    ownership: "BACKEND",
    status: "In production",
    outcome:
      "One broken index can no longer freeze every other device's logs, and someone is told when it happens.",
    org: "Backend · CloudHub",
    context: "Django · Celery · Docker · Telegram alerts",
    note: "Client product · architecture only — walkthrough on request.",
    description:
      "A log-ingestion and monitoring product for network operators. My work was on reliability and correctness: isolating ingestion failures, making search return only the right subscriber's logs, and alerting operators on problems and recovery.",
    highlights: [
      "Ingestion isolates per-index failures and raises an alert instead of stalling",
      "Search and router filters matched on exact host and per-router identity, not on IP prefixes or reused addresses",
      "Telegram and SMTP alerts for client faults and recovery, with licence renewal history and exports",
    ],
    technologies: ["Django", "Celery", "Docker", "Telegram Bot API", "SMTP"],
  },
  {
    title: "Reliable Background Import System",
    category: "backend",
    featured: true,
    ownership: "SOLO",
    status: "Open source",
    metric: "54",
    metricLabel: "TESTS",
    outcome:
      "One bad row can no longer abort the run — failures stay queryable and re-exportable.",
    context: "Laravel · MySQL · Redis queues",
    repoLink: "https://github.com/imrankabir02/ReliableBackgroundImportSystem",
    description:
      "Monica CRM imports contacts synchronously in-request — the whole file loaded into memory, timing out past a few hundred rows. I rebuilt it as an async pipeline: the CSV streams row by row, work chains across queue jobs, and each row's outcome is recorded independently so one bad record can't abort the run.",
    highlights: [
      "Three-stage job chain, configurable batch size; streamed, never fully buffered",
      "Per-row error isolation — failed rows stay queryable and export as a corrected CSV",
      "54 tests / 189 assertions, plus ADRs on the key tradeoffs",
    ],
    technologies: ["Laravel 11", "MySQL", "Redis", "Queue Workers", "PHPUnit"],
  },
  {
    title: "Legal Document Intelligence Pipeline",
    category: "data",
    ownership: "SOLO",
    status: "Private repo",
    metric: "57",
    metricLabel: "TESTS",
    outcome:
      "Every generated claim traces back to the source passage it came from.",
    context: "FastAPI · Python · Chroma · Docker",
    note: "Private repository — happy to walk through the code on request.",
    description:
      "An ingestion-to-draft pipeline for messy legal documents. PDFs are extracted (OCR fallback) and cleaned, retrieved over a hybrid BM25 + vector index, then a grounded draft is generated with citations back to the source.",
    highlights: [
      "Hybrid retrieval — BM25 for exact terms, Chroma vectors for semantic recall",
      "Grounded output with an evidence trail back to source passages",
      "Learns from operator edits (capture → diff → pattern store) · 57 tests, dockerised",
    ],
    technologies: ["FastAPI", "Python", "Chroma", "BM25", "React", "Docker"],
  },
  {
    title: "Shifttrek — Workforce Management Platform",
    category: "backend",
    hidden: true,
    ownership: "BACKEND",
    status: "Live",
    outcome: "In production and serving live scheduling workflows today.",
    org: "Backend · Phone Tech BD",
    context: "Production system · Laravel · MySQL",
    appLink: "https://www.shifttrek.com/",
    description:
      "A production workforce-scheduling product built at Phone Tech, now serving live operational workflows. My work centred on backend stability and database efficiency — schema design, query tuning, and predictable scheduling logic under real use.",
    technologies: ["Laravel", "MySQL", "Livewire", "TailwindCSS"],
  },
  {
    title: "CV Studio",
    category: "fullstack",
    ownership: "SOLO",
    status: "Live",
    metric: "0",
    metricLabel: "SIGN-UP",
    outcome:
      "Fully usable with no account — cloud sync is opt-in, and off by default.",
    context: "React 19 · Vite · Supabase",
    appLink: "https://cv-studio-v1.vercel.app/",
    description:
      "A free, no-signup CV builder for freshers. Local-first by design — everything lives in the browser, with optional Supabase sign-in for cross-device sync that stays off by default. The hard parts here are product ones: guiding someone who's staring at a blank field, and a PDF export that keeps text selectable and ATS-readable.",
    highlights: [
      "Local-first — fully usable with no account; cloud sync is opt-in via Supabase",
      "Guided authoring: 7 starter personas, inline writing tips, a completeness / ATS meter",
      "Print-ready A4 PDF export with selectable text, plus JSON import / export",
    ],
    technologies: ["React 19", "Vite", "Supabase", "localStorage"],
  },
  {
    title: "Income & Expense Tracker",
    category: "mobile",
    hidden: true,
    ownership: "SOLO",
    status: "Live",
    metric: "0",
    metricLabel: "SERVERS",
    outcome:
      "No backend and no telemetry — backups live in the user's own Google account, encrypted.",
    context: "Flutter · SQLite · Google Drive",
    note: "Open on request · Android build.",
    description:
      "An offline-first personal finance app. Transactions live in a local SQLite database; backups are AES-256 encrypted and stored in the user's own Drive. The decryption key sits in Drive's hidden app-data folder, so signing in on a new phone restores everything.",
    highlights: [
      "Encrypted backup with scheduled runs, retention, and replace / merge / selective restore with a preview",
      "Accounts, budgets with alert thresholds, recurring transactions, receipt photos, CSV / Excel / PDF export",
      "Biometric app lock; CI that fails fast on bad signing secrets",
    ],
    technologies: ["Flutter", "sqflite", "AES-256", "Google Drive API", "GitHub Actions"],
  },
  {
    title: "Supervisor Radar",
    category: "data",
    hidden: true,
    ownership: "SOLO",
    status: "In use",
    outcome:
      "Where a directory can't be crawled, it finds the same people from the open bibliographic record.",
    context: "Python · Crawling · OpenAlex · FastAPI",
    note: "Open on request.",
    description:
      "A pipeline that finds, enriches and ranks research supervisors for MS/PhD applications. It crawls faculty pages, resolves each person against open bibliographic APIs, detects funding and recruiting signals, scores fit, drafts outreach and tracks applications in a dashboard. Retargeting to another field means editing one YAML file.",
    highlights: [
      "Per-host polite crawling with departments run in parallel",
      "Falls back to bibliographic data for bot-challenged or client-rendered directories",
      "Refresh runs on CI and commits the updated export",
    ],
    technologies: ["Python", "FastAPI", "OpenAlex", "ORCID", "YAML", "GitHub Actions"],
  },
  {
    title: "content-maker — Automated Video Pipeline",
    category: "data",
    hidden: true,
    ownership: "SOLO",
    status: "In use",
    outcome:
      "A daily video with a human approval tap, and no topic or snippet ever reused.",
    context: "TypeScript · Remotion · GitHub Actions",
    note: "Open on request.",
    description:
      "Every day an LLM proposes one code trick, Remotion renders it as a vertical code animation, and the MP4 goes to Telegram for a quick approval before publishing as a YouTube Short and an Instagram Reel. A committed ledger prevents repeats.",
    highlights: [
      "LLM generation, render, human approval gate, then publishing, all on GitHub Actions",
      "Dedup ledger committed to the repo; written design blueprint with platform and policy-risk notes",
    ],
    technologies: ["TypeScript", "Remotion", "Gemini / Claude API", "Telegram Bot API", "GitHub Actions"],
  },
  {
    title: "CSEKUAS — Khulna University CSE Alumni Portal",
    category: "fullstack",
    featured: true,
    ownership: "SOLO",
    status: "Live",
    outcome:
      "A members-only network: anyone can register, and nobody sees the others until a person has checked them.",
    context: "Django · DRF · Next.js · PostgreSQL · Docker",
    appLink: "https://csekuas.org",
    note: "Community project · code is private — walkthrough on request.",
    description:
      "A verified-membership network for the department's alumni, replacing a static directory. Directory and mentorship, a job board with referrals, events, forums and a gallery open only to accounts an administrator has verified by student ID.",
    highlights: [
      "Modular monolith: each domain is its own Django app in one deployable unit, and could be extracted later",
      "Verification and moderation queues, six separate admin capabilities, and an audit log",
      "Transactional email through Celery so slow SMTP never blocks a response; images transcoded to WebP on ingest",
      "Docker Compose deploy with automatic HTTPS, encrypted backups with a tested restore, and a CI coverage gate",
    ],
    technologies: ["Django", "DRF", "Next.js", "PostgreSQL", "Redis", "Celery"],
  },
  {
    title: "BanglaHealth — Health Records Prototype",
    category: "backend",
    hidden: true,
    ownership: "SOLO",
    status: "Prototype",
    metric: "~20",
    metricLabel: "MODELS",
    outcome:
      "A doctor sees a record only after the citizen approves — and a test matrix enforces it.",
    context: "Django · DRF · Celery · Docker",
    note: "Work-in-progress prototype — private repository, walkthrough on request.",
    description:
      "A prototype health-records platform built around the hard domain problems rather than CRUD: patient–practitioner relationships, consent over who can read a record, and reporting aggregation.",
    highlights: [
      "~20 models across patients, practitioners, records, and consent",
      "Celery workers for notifications and background aggregation",
      "Consent enforcement matrix, CI-generated keys, and a rehearsed restore — honest status: prototype, not production",
    ],
    technologies: ["Django", "DRF", "Celery", "PostgreSQL", "Docker"],
  },
];


export const VISIBLE_PROJECTS = PROJECTS.filter((project) => !project.hidden);

/** Visible projects in one category, featured first, otherwise in array order. */
export function projectsIn(category: CategoryId): Project[] {
  const list = VISIBLE_PROJECTS.filter((project) => project.category === category);
  return [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
}
