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
  /** One line for the summary under the hero. */
  brief: string;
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
  companyFull: "Bangladesh-India Friendship Power Company",
  companyLink: "https://www.bifpcl.com/",
  email: "imrankabir325@gmail.com",
  address: "Khulna, Bangladesh",
  github: "https://github.com/imrankabir02",
  linkedin: "https://www.linkedin.com/in/imrankabir02/",
  // The public CV, a file under public/. Empty hides the Download CV buttons.
  cv: "/Mridha_Imran_Kabir_CV.pdf" as string,
  availability: "Open to full-time remote roles",
  // Hero portrait. Leave empty until a real photo is added under public/,
  // e.g. "/kabir.jpg"; the frame only renders when this is set.
  photo: "/kabir.webp" as string,
  photoAlt: "Illustrated portrait of Mridha Imran Kabir",
} as const;

export const ABOUT_TEXT = `Django, FastAPI and Laravel first, then Kotlin, Flutter and TypeScript. Most of my work is unglamorous: slow queries made fast, jobs that survive bad input, systems that tell you when they break.

I take systems from schema design through migration and deployment to the Linux boxes they run on.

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
      "My main line of work, for an employer, for clients and for myself.",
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
      "Whole products, from the screens to the data behind them. Two are all my own work, and one is a team's.",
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
    brief: "Led a multi-tenant HR and payroll platform",
    description: `Led a multi-tenant HR platform for the length of the contract. I owned the backend architecture and its design docs.`,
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
    role: "IT Engineer (Contract)",
    company: "BIFPCL",
    ownership: "CORE",
    metric: "80+",
    metricLabel: "MODELS",
    outcome:
      "Built the platform's foundation alone, and most of its modules.",
    brief: "Built the core of a power company's operations platform",
    description: `BIFPCL is the Bangladesh-India Friendship Power Company. The title is IT Engineer, but the work is mostly backend: I built the foundation and most modules of the internal operations platform, and all of the worker gate-pass service. I also look after Linux servers, deployment and monitoring.`,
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
    year: "February 2025 - June 2025",
    role: "Software Engineer",
    company: "Barikoi Maps",
    ownership: "BACKEND",
    outcome:
      "Geofence and nearby-point queries stayed fast as the dataset grew.",
    brief: "Location and geofence services for a maps company",
    description: `Location services in Laravel and MySQL: finding what lies inside an area or near a point, and the indexing that kept it fast as the data grew.`,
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
    role: "Junior Backend Developer",
    company: "Phone Tech BD Ltd",
    ownership: "BACKEND",
    metric: "2",
    metricLabel: "APPS",
    outcome: "Both shipped; Shifttrek is still in production.",
    brief: "Two Laravel products, built from scratch",
    description: `First professional backend role. Built two Laravel applications from scratch, including Shifttrek, a workforce-scheduling product now in production: schema design, REST APIs and authentication. Also refactored older modules that had become risky to change.`,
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
export const PROJECTS: Project[] = [
  {
    title: "CloudHR",
    category: "backend",
    featured: true,
    ownership: "LEAD",
    status: "In production",
    outcome:
      "Many companies share one database, and the database itself keeps them apart.",
    org: "Project Lead · CloudHub (2026)",
    appLink: "https://cloudhr.com.bd",
    appLinkLabel: "Public site",
    context: "FastAPI · PostgreSQL · TimescaleDB",
    note: "Client product, private code.",
    description:
      "HR, attendance, field tracking and payroll. I led the project during my CloudHub contract, working mainly on the backend. PostgreSQL itself separates the companies, so a query with a forgotten WHERE clause still cannot return another company's data.",
    highlights: [
      "Transactional outbox, so notifications survive a broker outage",
      "TimescaleDB time-series ingestion, evaluated in a background worker",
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
    ownership: "CORE",
    status: "In production",
    metric: "80+",
    metricLabel: "MODELS",
    outcome:
      "A power company's everyday requests in one place, each finding its own way to the people who must approve it.",
    org: "Core backend · BIFPCL",
    context: "Django · MSSQL · Docker · CI/CD",
    note: "Internal system, private code.",
    description:
      "I built the foundation of this internal platform alone, and most of its modules. Teammates built three modules, the visitor gate pass among them.",
    highlights: [
      "My modules include material passes, guest house, vehicle and bus booking, and complaints",
      "80+ models in one Django project, with about 490 automated tests",
      "Moved from SQLite to MSSQL in place, with a data-migration script",
      "Runs in containers behind nginx and uWSGI, with a CI pipeline that fails fast",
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
      "Demand, generation and load shedding for every day from 2019 to 2026 that a report covers, at system, zone, power-station and substation level. A dataset paper is in preparation.",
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
    note: "My own product, private code.",
    description:
      "Purchasing, stock in several warehouses, a till and accounting. It starts only with a signed licence, issued by a separate central system that I also built.",
    highlights: [
      "Catalog, purchasing, accounting and a POS with offline sync, split payments, post-dated cheques and refunds",
      "One monorepo for both systems, with a shared package that signs and checks licences",
      "CMS with licence lifecycle, telemetry, releases, key rotation and an audit trail; Docker, .deb and Windows installers",
    ],
    technologies: ["NestJS", "React", "Prisma", "PostgreSQL", "Electron", "Docker"],
  },
  {
    title: "MoneyOS — Private Money Tracker",
    category: "mobile",
    featured: true,
    ownership: "SOLO",
    status: "In Google Play review",
    outcome:
      "A finance app with no server at all, and still a backup that survives a lost phone.",
    context: "Flutter · SQLite · AES-256 · Android",
    appLink: "/moneyos",
    appLinkLabel: "App page & screenshots",
    description:
      "A personal finance app for Android in English and Bangla, down to the shop's credit tab (বাকির খাতা). Records stay on the phone; backups are encrypted there, then go to a locked file or the user's own Google Drive.",
    highlights: [
      "Reads pasted or shared bKash and bank SMS on the device and pairs both halves of a transfer, with no SMS permission",
      "Tally up closes the gap between the app and a real wallet, category by category, and can be undone",
      "Reminders for bills and money due back, and an alert when a budget nears its limit",
      "18 database versions with tested migrations, 1,500 tests, and Play Store screenshots rendered from the real screens",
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
      "Chess against a friend or a bot at three levels, Ludo for two to four, and a tournament clock with saved time controls. Two phones can also play each other nearby.",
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
      "A whole backend with no server to run: the database's own rules decide who sees what.",
    context: "Flutter · Supabase · MapLibre",
    appLink: "/triptrack",
    appLinkLabel: "App page & APK",
    description:
      "A transport app for a closed community. Passengers watch their bus live on a map, drivers share their GPS during a trip, and admins approve who gets in.",
    highlights: [
      "One Flutter app, three roles; the screens follow the signed-in user's role",
      "Access rules live in PostgreSQL as Row-Level Security policies, with their own tests",
      "Bus-near-my-stop alerts and trip scheduling on the Bangladesh working week",
    ],
    technologies: ["Flutter", "Supabase", "Row Level Security", "MapLibre", "GitHub Actions"],
  },
  {
    title: "Gatepass — Approval Workflow",
    category: "backend",
    ownership: "BACKEND",
    status: "In production",
    outcome:
      "A worker's pass moves from desk to desk, and can never be left half approved.",
    org: "Sole author · BIFPCL",
    context: "Django · DRF · Celery · Redis",
    note: "Internal system, private code.",
    description:
      "The gate-pass system for workers at BIFPCL, a service of its own that I built alone. Each step happens fully or not at all, even when several people act at once.",
    highlights: [
      "Approval state machine on django-fsm",
      "Correct and resubmit, renewal, automatic expiry and blocking, in Bangla and English; 500+ automated tests",
      "JWT-authenticated API with bulk actions and CSV export",
      "Celery and Redis for background work and alerts",
    ],
    technologies: ["Django", "DRF", "Celery", "Redis", "django-fsm", "Docker"],
  },
  {
    title: "Hospital Patient Service System",
    category: "backend",
    ownership: "SOLO",
    status: "In development",
    outcome:
      "One ID for each patient, and the whole history behind it on every visit.",
    org: "Backend · Healthcare client system",
    context: "Django · Channels · MSSQL",
    note: "Client system, private code.",
    description:
      "Registration, consultation, tests, prescriptions, inpatient care and billing for a healthcare client. A screen in the waiting room shows the queue live.",
    highlights: [
      "Consultations stay draft until signed, then lock; later changes are added as notes, not edits",
      "Signed orders go to the right department's worklist; inpatient charting, bedside ordering and medication records",
      "Role-based staff screens, invoices, payments and revenue analytics, with tests around the lab and pharmacy flows",
    ],
    technologies: ["Django", "DRF", "Channels", "MSSQL", "Redis", "Docker"],
  },
  {
    title: "Reliable Background Import System",
    category: "backend",
    featured: true,
    ownership: "SOLO",
    status: "Open source",
    metric: "9",
    metricLabel: "TESTS",
    outcome: "One bad row can no longer stop the whole import.",
    context: "Laravel · MySQL · Redis queues",
    repoLink: "https://github.com/imrankabir02/ReliableBackgroundImportSystem",
    description:
      "Monica CRM imports contacts inside the web request, with the whole file in memory, and times out past a few hundred rows. I rebuilt it as background work that reads the file row by row.",
    highlights: [
      "One job splits the file, and each batch saves its own rows and can be retried",
      "Failed rows can be looked up and downloaded as a corrected CSV",
      "Feature tests for upload, duplicates, cancelling, bad rows and stuck jobs, with two written design decisions",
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
    note: "My own project, private code.",
    description:
      "Messy legal PDFs go in, with OCR where the text is missing, and a draft comes out with a citation behind every claim.",
    highlights: [
      "Hybrid retrieval: BM25 for exact terms, Chroma vectors for meaning",
      "Grounded output with an evidence trail back to source passages",
      "Learns from operator edits (capture → diff → pattern store) · 57 tests, dockerised",
    ],
    technologies: ["FastAPI", "Python", "Chroma", "BM25", "React", "Docker"],
  },
  {
    title: "CV Studio",
    category: "fullstack",
    ownership: "SOLO",
    status: "Live",
    metric: "0",
    metricLabel: "SIGN-UP",
    outcome:
      "Fully usable with no account; cloud sync is there only for those who want it.",
    context: "React 19 · Vite · Supabase",
    appLink: "https://cv-studio-v1.vercel.app/",
    description:
      "A free CV builder for freshers. The hard parts are product ones: guiding someone who stares at a blank field, and a PDF that hiring software can read.",
    highlights: [
      "Guided writing: 7 starter personas, inline tips and a completeness meter",
      "A4 PDF export with selectable text, plus JSON import and export",
    ],
    technologies: ["React 19", "Vite", "Supabase", "localStorage"],
  },
  {
    title: "CSEKUAS — Khulna University CSE Alumni Portal",
    category: "fullstack",
    featured: true,
    ownership: "TEAM",
    status: "Live",
    outcome:
      "A members-only network: anyone can register, and nobody sees the others until a person has checked them.",
    context: "Django · DRF · Next.js · PostgreSQL · Docker",
    appLink: "https://csekuas.org",
    note: "Community project, private code.",
    description:
      "Directory, mentorship, job board, events, forums and gallery for the department's alumni, in place of a static list. It is built by a small team, and I work on the backend.",
    highlights: [
      "Each domain is its own Django app in one deployment, and could be split out later",
      "Verification and moderation queues, six separate admin permissions, and an audit log",
      "Email goes through Celery, so a slow mail server never blocks a page; images become WebP on upload",
      "Docker Compose deploy with automatic HTTPS, encrypted backups with a tested restore, and a coverage gate in CI",
    ],
    technologies: ["Django", "DRF", "Next.js", "PostgreSQL", "Redis", "Celery"],
  },
];


export const VISIBLE_PROJECTS = PROJECTS.filter((project) => !project.hidden);

/** Visible projects in one category, featured first, otherwise in array order. */
export function projectsIn(category: CategoryId): Project[] {
  const list = VISIBLE_PROJECTS.filter((project) => project.category === category);
  return [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
}
