export type SystemCategory =
  | 'All'
  | 'Backend & Fintech'
  | 'Applied AI / ML'
  | 'Full-Stack & Mobile';

export type ProjectDomain = Exclude<SystemCategory, 'All'>;

export interface ExternalLink {
  label: string;
  url: string;
  kind?: 'github' | 'live' | 'demo' | 'linkedin';
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface SystemScreenshot {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  companyLinkLabel?: string;
  role: string;
  employmentType?: string;
  period: string;
  location: string;
  externalLink?: ExternalLink;
  proofScreenshot?: SystemScreenshot;
  highlights: string[];
  tags: string[];
}

export interface SystemDeepDive {
  problem: string;
  architecturalDecisions: string[];
  scaleAndVerification: string[];
  endpoints?: string[];
}

export interface SystemItem {
  id: string;
  title: string;
  shortTitle: string;
  categories: ProjectDomain[];
  badge: string;
  period?: string;
  aspectHint?: 'desktop' | 'mobile';
  summary: string;
  architectureNote?: string;
  stack: string[];
  links: ExternalLink[];
  isFlagship: boolean;
  screenshots?: SystemScreenshot[];
  deepDive?: SystemDeepDive;
}

export interface SkillGroup {
  domain:
    | 'Languages'
    | 'Backend & APIs'
    | 'AI & ML'
    | 'Frontend & Mobile'
    | 'Databases'
    | 'Infrastructure & Security';
  items: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  status: string;
  location: string;
}

export interface LeadershipItem {
  title: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    monogram: string;
    title: string;
    summary: string;
    location: string;
    timezone: string;
    availability: string;
    email: string;
    phone: string;
    resumeUrl: string;
    canonicalUrl: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    proofMetrics: ProofMetric[];
  };
  navigation: { label: string; href: string }[];
  experience: ExperienceItem[];
  systemFilters: SystemCategory[];
  systems: SystemItem[];
  skills: SkillGroup[];
  education: EducationEntry;
  leadership: LeadershipItem[];
}

export const portfolio: PortfolioData = {
  profile: {
    name: 'Abel Tezare',
    monogram: 'AT',
    title: 'Backend-Focused Full-Stack Developer & Applied AI/ML Engineer',
    summary:
      'I design and ship production APIs, financial-integrity data systems, and leakage-free machine learning pipelines. Focused on database invariants, deterministic policy design, automated testing, and reliable end-to-end architecture across Python, TypeScript, Go, and Dart/Flutter.',
    location: 'Addis Ababa, Ethiopia',
    timezone: 'UTC+3',
    availability:
      'Open to full-time Backend, Full-Stack, or Applied AI/ML roles — Addis Ababa (UTC+3) or global remote.',
    email: 'abeltezare12@gmail.com',
    phone: '+251 994 333 127',
    resumeUrl: '/cv.pdf',
    canonicalUrl: 'https://abeltezare.me',
    githubUrl: 'https://github.com/AbelTez',
    githubHandle: 'AbelTez',
    linkedinUrl: 'https://www.linkedin.com/in/abel-tezare-52a175321',
    proofMetrics: [
      {
        value: '500+ hrs',
        label: 'Audio ML Platform',
        detail: 'Amharic, Afan Oromo & Tigrigna',
      },
      {
        value: '6,500+',
        label: 'Live Users',
        detail: 'Kebkab (5,000+) & Ava Luxury (1,500+)',
      },
      {
        value: '900+',
        label: 'Automated Tests',
        detail: '380 Leyu · 416 SMS · 61 Trade Wave · 43 Referral',
      },
    ],
  },
  navigation: [
    { label: 'Experience', href: '#experience' },
    { label: 'Systems', href: '#systems' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
  experience: [
    {
      id: 'gheero',
      company: 'Gheero',
      companyUrl: 'https://gheero.et/',
      companyLinkLabel: 'gheero.et',
      role: 'AI/ML Intern and Former Resident',
      employmentType: 'Part-Time',
      period: 'July 2026 to Present',
      location: 'Addis Ababa, Ethiopia',
      highlights: [
        'Selected in the top 5 of all residents after a 2-month technical evaluation to receive an internship offer.',
        'Leyu Data Collection Platform (500+ hours of audio collected across Amharic, Afan Oromo, and Tigrigna): Architected and deployed two isolated production decision engines (POST /v1/batch/recommend for contributor dynamic batch sizing and POST /v1/review/recommend for reviewer dispatch) plus a unified FastAPI gateway with 380 automated tests and strict cross-engine import isolation.',
        'Replaced cliff-prone static thresholds with continuous deterministic sizing policies bounded by hard operational constraints, paired with learned risk ceilings (Logistic L2 trained on 8,358 production rows; LightGBM monotone across 33,159 rows / 1,285 dispatch bursts) that only cap risk and fail closed to heuristic_fallback with 24/24 (contributor) and 25/25 (reviewer) serving-to-training feature parity.',
        'Engineered a gated Phase-0 data pipeline with chronological group-snapped splits, censoring filters, and leakage quarantine; removed misleading duration estimates and tautological deadline badges, and introduced two-sided reviewer calibration and queue-depth bounds.',
        'Led teams on selected projects and contributed to 6+ applied AI/ML projects in job matching, recommendations, task allocation, overdue prediction, RAG learning workflows, efficient AI research, and Amharic tokenization.',
      ],
      tags: [
        'FastAPI',
        'LightGBM',
        'Logistic L2',
        'Deterministic Policy',
        'Leakage-Free ML',
      ],
    },
    {
      id: 'ereceipt',
      company: 'E Receipt Software Technology PLC',
      role: 'Full Stack Software Developer and EIMS Technical Lead',
      employmentType: 'Part-Time',
      period: 'June 2026 to Present',
      location: 'Addis Ababa, Ethiopia',
      externalLink: {
        label: 'EIMS demonstration',
        url: 'https://app.ereceiptet.com/',
        kind: 'demo',
      },
      proofScreenshot: {
        src: '/screenshots/eims-vat-invoice.webp',
        alt: 'EIMS verified VAT/Excise tax invoice showing IRN, system number, and cryptographic QR code',
        label: 'Verified EIMS Tax Invoice',
        caption:
          'Production VAT/Excise tax invoice output integrated with Ethiopia’s e-invoicing system (IRN, system number, QR verification).',
      },
      highlights: [
        "Integrated EIMS with Ethiopia's e-invoicing system, implementing secure authentication, single and bulk invoice submission, validation, and callback workflows.",
        'Built backend APIs and data workflows using TypeScript, Node.js, Express, PostgreSQL, Firebase Functions, and Firestore, with encryption for sensitive financial data.',
        'Developed an AI-powered business operations platform integrating five mini-ERP verticals: general business, insurance, cafe, SACCO, and construction.',
        'Managed self-hosted infrastructure, including server setup, containerized services, automated testing, deployment, and monitoring.',
      ],
      tags: [
        'TypeScript',
        'Node.js',
        'Express',
        'PostgreSQL',
        'Firebase Functions',
        'Docker',
      ],
    },
    {
      id: 'digital-madia',
      company: 'Digital Madia',
      role: 'Lead Software Engineer',
      period: 'January 2025 to December 2025',
      location: 'Addis Ababa, Ethiopia',
      highlights: [
        'Delivered client software end to end, owning system architecture, backend APIs, relational databases, authentication, authorization, and production deployments.',
      ],
      tags: [
        'System Architecture',
        'Backend APIs',
        'Relational Databases',
        'Auth & RBAC',
        'Deployments',
      ],
    },
  ],
  systemFilters: [
    'All',
    'Backend & Fintech',
    'Applied AI / ML',
    'Full-Stack & Mobile',
  ],
  systems: [
    {
      id: 'leyu-decision-engines',
      title: 'Leyu Decision Engines: Contributor Batch Sizing & Reviewer Dispatch',
      shortTitle: 'Leyu Decision Engines',
      categories: ['Applied AI / ML', 'Backend & Fintech'],
      badge: 'Production · 500+ hrs Audio · 380 Tests',
      period: 'July 2026 to Present',
      summary:
        'Two isolated FastAPI decision engines pairing continuous deterministic operational bounds with monotone LightGBM and Logistic L2 risk ceilings across 500+ hours of Ethiopian speech collection.',
      architectureNote:
        'POST /v1/batch/recommend · POST /v1/review/recommend · 24/24 & 25/25 feature parity · fail-closed heuristic_fallback',
      stack: [
        'Python',
        'FastAPI',
        'LightGBM',
        'scikit-learn',
        'OpenAPI',
        'Automated Testing',
      ],
      links: [
        {
          label: 'gheero.et',
          url: 'https://gheero.et/',
          kind: 'live',
        },
      ],
      isFlagship: true,
      deepDive: {
        problem:
          'Static routing thresholds created sharp operational cliffs across 500+ hours of Amharic, Afan Oromo, and Tigrigna audio collection, while unguarded duration estimates and deadline badges risked target leakage and skewed reviewer calibration.',
        architecturalDecisions: [
          'Architected two isolated production engines behind a unified FastAPI gateway: POST /v1/batch/recommend (contributor dynamic batch sizing) and POST /v1/review/recommend (reviewer dispatch) with strict cross-engine import isolation.',
          'Replaced cliff-prone static thresholds with continuous deterministic sizing policies constrained by hard operational bounds.',
          'Paired deterministic sizing with learned risk ceilings (Logistic L2 on 8,358 production rows; LightGBM monotone across 33,159 rows / 1,285 dispatch bursts) that strictly cap risk and fail closed to heuristic_fallback.',
          'Engineered a gated Phase-0 data pipeline with chronological group-snapped splits, censoring filters, leakage quarantine, removal of misleading duration estimates and tautological deadline badges, and introduced two-sided reviewer calibration and queue-depth bounds.',
        ],
        scaleAndVerification: [
          '500+ hours of audio collected across Amharic, Afan Oromo, and Tigrigna.',
          '24/24 (contributor) and 25/25 (reviewer) serving-to-training feature parity verified end to end.',
          '380 automated tests validating API contracts, import isolation, deterministic policy bounds, and fail-closed fallback behavior.',
        ],
        endpoints: [
          'POST /v1/batch/recommend',
          'POST /v1/review/recommend',
        ],
      },
    },
    {
      id: 'trade-wave',
      title: 'Trade Wave: Exactly-Once Payment Confirmation and Double-Entry Ledger',
      shortTitle: 'Trade Wave',
      categories: ['Backend & Fintech'],
      badge: 'Open Source · 61 Tests + Invariants',
      summary:
        'Core payment confirmation path and PostgreSQL double-entry ledger for Telebirr, CBE Birr, and M-Pesa using int64 minor units (santim) and database-enforced accounting invariants.',
      architectureNote:
        'int64/BIGINT santim · append-only SQL triggers · deferred zero-sum constraints · SHA-256 deduplication',
      stack: ['Go', 'PostgreSQL', 'sqlc', 'Testcontainers'],
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/AbelTez/tradewave',
          kind: 'github',
        },
      ],
      isFlagship: true,
      deepDive: {
        problem:
          'Mobile-money webhook callbacks from Telebirr, CBE Birr, and M-Pesa suffer from duplicate deliveries, ambiguous timeout states, and financial integrity risks when relying on floating-point math or application-level guards alone.',
        architecturalDecisions: [
          'Modeled all currency values as int64/BIGINT minor units (santim) to completely eliminate floating-point rounding drift.',
          'Enforced financial invariants structurally inside PostgreSQL: append-only ledger triggers (BEFORE UPDATE OR DELETE OR TRUNCATE), deferred zero-sum balance constraints, and SHA-256 unique callback deduplication.',
          'Implemented constant-time raw-body signature verification and atomic single-transaction commits (row lock + optimistic version check + ledger posting + outbox event) with zero external I/O inside transactions.',
          'Built a widening-ladder poller to reconcile unknown and timeout payment states safely.',
        ],
        scaleAndVerification: [
          'Supports Ethiopian mobile-money confirmation paths for Telebirr, CBE Birr, and M-Pesa.',
          '61 unit tests plus Testcontainers PostgreSQL invariant checks verifying append-only triggers, zero-sum constraints, and idempotency.',
        ],
      },
    },
    {
      id: 'sms-insight',
      title: 'SMS Insight: Offline-First Financial Intelligence App',
      shortTitle: 'SMS Insight',
      categories: ['Full-Stack & Mobile', 'Backend & Fintech'],
      badge: 'Open Source · ~50 Beta Users · 416 Tests',
      aspectHint: 'mobile',
      summary:
        'Zero-network Android app (16,300+ lines of Dart) converting bank and telecom SMS from 7 Ethiopian providers into an auditable SQLite ledger with provenance-before-parsing trust.',
      stack: ['Flutter', 'Dart', 'Kotlin', 'Drift / SQLite', 'Riverpod 3'],
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/AbelTez/sms-insight',
          kind: 'github',
        },
      ],
      isFlagship: true,
      screenshots: [
        {
          src: '/screenshots/sms-insight-home.jpg',
          alt: 'SMS Insight home screen displaying privacy-masked balances across 5 Ethiopian banks and telecom wallets',
          label: 'Balances',
          caption:
            'Privacy-by-default home ledger masking CBE, Telebirr, CBE Birr, Enat Bank, and Bank of Abyssinia balances.',
        },
        {
          src: '/screenshots/sms-insight-insights.jpg',
          alt: 'SMS Insight monthly cashflow insights showing received, sent, and net breakdown across 92 transactions',
          label: 'Insights',
          caption:
            'Zero-network monthly cashflow analytics computed via integer minor units and SQLite queries.',
        },
        {
          src: '/screenshots/sms-insight-breakdown.jpg',
          alt: 'SMS Insight category breakdown and top counterparties list',
          label: 'Breakdown',
          caption:
            'Automatic category classification and per-counterparty transaction aggregation across 7 Ethiopian providers.',
        },
        {
          src: '/screenshots/sms-insight-security.jpg',
          alt: 'SMS Insight privacy and security settings showing local-only storage and PIN lock',
          label: 'Security',
          caption:
            'Zero cloud sync architecture with verified provider short-code provenance and salted SHA-256 PIN lock.',
        },
      ],
      deepDive: {
        problem:
          'Users tracking personal finances across Ethiopian bank and telecom SMS need accurate balance history completely offline, without trusting spoofed messages, slow full-table scans, or fragile local schema upgrades.',
        architecturalDecisions: [
          'Designed a provenance-before-parsing trust model using a native Kotlin BroadcastReceiver and durable SQLite staging queue, restricting analytics strictly to platform-delivered messages from normalized, verified short codes.',
          'Replaced full table scans with SQL window-function (ROW_NUMBER()) balance queries and integer minor-unit accounting.',
          'Protected sensitive financial history with privacy-by-default masking and a constant-time salted SHA-256 app lock.',
          'Engineered idempotent PRAGMA-checked schema migrations tested across versions 1–10.',
        ],
        scaleAndVerification: [
          '16,300+ lines of Dart supporting 7 Ethiopian bank and telecom SMS providers.',
          '416 automated tests across 45 files validating schema migrations (v1–v10), parser provenance, and ledger accuracy.',
          'Validated in real-world usage with ~50 active APK beta testers.',
        ],
      },
    },
    {
      id: 'careerpilot',
      title: 'CareerPilot: Human-in-the-Loop AI Career Co-Pilot',
      shortTitle: 'CareerPilot',
      categories: ['Applied AI / ML', 'Full-Stack & Mobile'],
      badge: 'Open Source · 4 Code-Level Guardrails',
      summary:
        'Remote job discovery, 8-factor pgvector matching, and document-tailoring platform enforcing hash-invalidated human approval, 3-stage claim verification, and supervised Playwright fills.',
      architectureNote:
        'pgvector HNSW matching · PostgreSQL RLS isolation tests · Alembic schema-drift CI gates · HMAC-signed n8n webhooks',
      stack: [
        'Next.js 15',
        'FastAPI',
        'PostgreSQL + pgvector',
        'Redis / arq',
        'Ollama',
        'Playwright',
        'n8n',
      ],
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/AbelTez/careerpilot',
          kind: 'github',
        },
      ],
      isFlagship: true,
      deepDive: {
        problem:
          'Autonomous AI application tools routinely fabricate resume claims, misread work-authorization eligibility, and submit unreviewed forms without explicit user sign-off.',
        architecturalDecisions: [
          'Enforced four code-level guardrails: mandatory human approval (invalidated on document edit via hash), three-stage claim-by-claim fact verification against the user profile, conservative handling of unknown work-authorization requirements, and supervised Playwright form filling that halts before submission.',
          'Implemented 8-factor weighted matching with pgvector HNSW similarity search and background task orchestration via Redis/arq and local Ollama inference.',
          'Hardened multi-tenant boundaries with PostgreSQL Row-Level Security (RLS) verified by automated isolation tests, Alembic schema-drift CI gates, and HMAC-signed n8n automation webhooks.',
        ],
        scaleAndVerification: [
          'Automated PostgreSQL RLS isolation test suite verifying cross-user boundary enforcement.',
          'CI-enforced Alembic schema-drift gates and hash-bound approval state verification.',
        ],
      },
    },
    {
      id: 'ethio-speech-ai',
      title: 'Ethio Speech AI: Document-Grounded Amharic Voice Assistant',
      shortTitle: 'Ethio Speech AI',
      categories: ['Applied AI / ML'],
      badge: 'Open Source · Single T4 GPU',
      summary:
        'Self-hosted end-to-end Amharic speech-to-speech assistant unifying ASR, source-grounded RAG across 41 documents and 1,590 records, quantized LLM inference, and TTS locally.',
      architectureNote:
        '41 source docs / 1,590 records · traceable citations · unsupported-response safeguards · single NVIDIA T4 GPU',
      stack: ['Self-Hosted Speech AI', 'RAG', 'Quantized LLMs', 'Python'],
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/AbelTez/ethio-speech-ai',
          kind: 'github',
        },
      ],
      isFlagship: true,
      deepDive: {
        problem:
          'Amharic voice assistants need local execution without cloud API lock-in, strict grounding to prevent hallucinated answers, and quantized inference that fits within constrained GPU hardware.',
        architecturalDecisions: [
          'Engineered an end-to-end speech-to-speech pipeline combining speech recognition, document retrieval, LLM inference, and speech synthesis entirely on local infrastructure.',
          'Implemented source-grounded RAG with traceable citations and explicit safeguards rejecting unsupported responses.',
          'Deployed quantized models tuned to execute the full voice and retrieval pipeline on a single NVIDIA T4 GPU.',
        ],
        scaleAndVerification: [
          'Grounded across 41 documents and 1,590 retrieval records with traceable source citations.',
          'Runs end-to-end on local infrastructure using a single NVIDIA T4 GPU.',
        ],
      },
    },
    {
      id: 'ethio-referral',
      title: 'EthioReferral Linkage: Patient Referral Coordination',
      shortTitle: 'EthioReferral Linkage',
      categories: ['Backend & Fintech', 'Full-Stack & Mobile'],
      badge: 'In Development · 43 Tests · 8 Roles',
      period: 'August – October 2026',
      aspectHint: 'desktop',
      summary:
        'Closed-loop referral platform with 20+ NestJS backend modules and role-specific dashboards for eight user roles, secured with facility-level PostgreSQL RLS and transactional outbox.',
      stack: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'Prisma'],
      links: [
        {
          label: 'Live Site',
          url: 'https://ethio-referral-linkage.vercel.app/home',
          kind: 'live',
        },
        {
          label: 'GitHub',
          url: 'https://github.com/AbelTez/ethio-referal',
          kind: 'github',
        },
      ],
      isFlagship: true,
      screenshots: [
        {
          src: '/screenshots/ethio-referral-hero.webp',
          alt: 'EthioReferral Linkage landing page illustrating 21 server-enforced lifecycle states and 4-step referral flow',
          label: 'Overview',
          caption:
            'Closed-loop three-tier clinical referral network enforcing 21 lifecycle states and capability-aware facility routing.',
        },
        {
          src: '/screenshots/ethio-referral-dashboard.webp',
          alt: 'EthioReferral Linkage doctor dashboard at Ambo General Hospital showing SLA tracking and pending referrals',
          label: 'Doctor Console',
          caption:
            'Role-specific clinician workspace tracking real-time SLA metrics, emergency queues, and bed reservations.',
        },
      ],
      deepDive: {
        problem:
          'Inter-facility patient referrals require strict tenant isolation between hospitals, guaranteed delivery of clinical notifications, and concurrency control to prevent lost status updates.',
        architecturalDecisions: [
          'Engineered a closed-loop referral platform spanning 20+ NestJS backend modules and role-specific dashboards for eight user roles.',
          'Enforced facility-level data isolation via PostgreSQL Row-Level Security (RLS) combined with a transactional outbox for reliable notification dispatch.',
          'Resolved lost updates under concurrent referral actions using explicit PostgreSQL row-level locking.',
        ],
        scaleAndVerification: [
          '43 automated tests covering database integration, idempotency, row-level locking, and concurrency invariants.',
        ],
      },
    },
    {
      id: 'kebkab-events',
      title: 'Kebkab Events Platform',
      shortTitle: 'Kebkab Events',
      categories: ['Full-Stack & Mobile', 'Backend & Fintech'],
      badge: 'Production · 5,000+ Subscribers',
      aspectHint: 'desktop',
      summary:
        'Live event booking platform serving 5,000+ subscribers with layered backend architecture, role-based access control, payment verification, and audit logging.',
      stack: ['React', 'TypeScript', 'Express.js', 'Prisma', 'PostgreSQL'],
      links: [
        {
          label: 'kebkabevents.com',
          url: 'https://kebkabevents.com',
          kind: 'live',
        },
      ],
      isFlagship: true,
      screenshots: [
        {
          src: '/screenshots/kebkab-events-landing.webp',
          alt: 'Kebkab Events live wedding and event booking platform homepage',
          label: 'Live Platform',
          caption:
            'Production event booking storefront serving 5,000+ subscribers with package discovery and verified booking workflows.',
        },
      ],
      deepDive: {
        problem:
          'High-volume wedding and milestone event bookings required clear separation between public package discovery, customer booking lifecycles, and verifiable payment and administrative audit trails.',
        architecturalDecisions: [
          'Built a layered Express.js + Prisma + PostgreSQL backend separating controller validation, booking service rules, and transactional persistence.',
          'Implemented role-based access control across customer and administrative workflows.',
          'Added explicit payment verification gates paired with persistent audit logging across booking state changes.',
        ],
        scaleAndVerification: [
          'Deployed in production at kebkabevents.com serving 5,000+ subscribers.',
        ],
      },
    },
    {
      id: 'ava-luxury-events',
      title: 'Ava Luxury Event Planning System',
      shortTitle: 'Ava Luxury Events',
      categories: ['Full-Stack & Mobile'],
      badge: 'Production · 1,500+ Users',
      aspectHint: 'desktop',
      summary:
        'Full-stack business operations platform powering customer, booking, package, and calendar availability workflows for 1,500+ users with payment receipt review and operational dashboards.',
      stack: [
        'Full-Stack Operations',
        'Booking State Transitions',
        'Payment Review',
        'Operational Dashboards',
      ],
      links: [
        {
          label: 'avaluxuryevents.com',
          url: 'https://avaluxuryevents.com',
          kind: 'live',
        },
      ],
      isFlagship: true,
      screenshots: [
        {
          src: '/screenshots/ava-luxury-landing.webp',
          alt: 'Ava Luxury Event Planning public storefront landing page',
          label: 'Storefront',
          caption:
            'Client-facing luxury event storefront with package selection and customer dashboard access.',
        },
        {
          src: '/screenshots/ava-luxury-payments.webp',
          alt: 'Ava Luxury Admin payment receipt verification queue showing approved and under-review deposits',
          label: 'Payment Review',
          caption:
            'Admin receipt review queue enforcing verified deposit approval before confirming bookings.',
        },
        {
          src: '/screenshots/ava-luxury-availability.webp',
          alt: 'Ava Luxury Admin calendar availability manager marking dates as available, fully booked, or blocked',
          label: 'Availability',
          caption:
            'Calendar availability workflow where approved bookings automatically block dates to prevent conflicts.',
        },
      ],
      deepDive: {
        problem:
          'Event operations required unifying customer bookings, deposit receipt verification, calendar availability locking, and staff task coordination without double-bookings or inconsistent status transitions.',
        architecturalDecisions: [
          'Designed explicit booking state transitions tying receipt review approval directly to date-availability locking.',
          'Built dedicated customer booking portals alongside administrative operations panels for packages, payment verification, calendar blocks, and staff tasks.',
          'Enforced automatic date blocking once bookings move into approved status.',
        ],
        scaleAndVerification: [
          'Deployed in production at avaluxuryevents.com serving 1,500+ users.',
        ],
      },
    },
    {
      id: 'sip-and-sleep',
      title: 'SIP AND SLEEP: Cross-Border Consignment Logistics Platform',
      shortTitle: 'SIP AND SLEEP',
      categories: ['Full-Stack & Mobile'],
      badge: 'In Development · pnpm Monorepo',
      aspectHint: 'mobile',
      summary:
        'pnpm workspace delivering Owner Console and Operations App sharing a unified TypeScript business-rule and data layer for Dubai-to-Addis Ababa duty-free consignment tracking and Pay-on-Delivery settlement, with PostgreSQL RLS isolation.',
      stack: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Supabase',
        'PostgreSQL RLS',
        'pnpm Monorepo',
      ],
      links: [],
      isFlagship: false,
      screenshots: [
        {
          src: '/screenshots/sip-and-sleep-dashboard.jpg',
          alt: 'SIP AND SLEEP Owner Console dashboard tracking ETB revenue, active parcels, bottles in transit, and overdue shipments',
          label: 'Owner KPIs',
          caption:
            'Owner Console financial overview tracking pending collections, daily confirmed settlements, active parcels, and overdue alerts.',
        },
        {
          src: '/screenshots/sip-and-sleep-parcels.jpg',
          alt: 'SIP AND SLEEP consignment stage tracker showing traveler handoff and Pay-on-Delivery amounts',
          label: 'Parcel Stages',
          caption:
            'Consignment stage lifecycle tracking traveler handoffs, bottle counts, and Pay-on-Delivery ETB settlement.',
        },
        {
          src: '/screenshots/sip-and-sleep-reports.jpg',
          alt: 'SIP AND SLEEP monthly revenue breakdown and Excel export view',
          label: 'Reports',
          caption:
            'Date-ranged monthly financial breakdown comparing agreed and additional fees with Excel export.',
        },
      ],
    },
    {
      id: 'rabbit-marketplace',
      title: 'Rabbit: Three-Sided Marketplace & Escrow Platform',
      shortTitle: 'Rabbit Marketplace',
      categories: ['Full-Stack & Mobile', 'Backend & Fintech'],
      badge: 'Full-Stack · Multi-Flow Commerce UI',
      aspectHint: 'desktop',
      summary:
        'Three-sided commerce interface combining Cart & Escrow retail checkout, negotiable classifieds with in-chat structured offers, bookable local services, EN/Amharic & USD/ETB switching, and an Admin Operations Console.',
      stack: [
        'React',
        'TypeScript',
        'Escrow Messaging',
        '3-Stream Admin Console',
        'i18n (EN / አማ)',
      ],
      links: [
        {
          label: 'Live Site',
          url: 'https://rabbit-marketplace.vercel.app',
          kind: 'live',
        },
      ],
      isFlagship: false,
      screenshots: [
        {
          src: '/screenshots/rabbit-storefront.webp',
          alt: 'Rabbit Marketplace storefront hero with EN/Amharic language toggle and USD/ETB currency switcher',
          label: 'Storefront',
          caption:
            'Bilingual (EN / አማ) storefront supporting Data Saver mode and instant USD/ETB switching.',
        },
        {
          src: '/screenshots/rabbit-three-flows.webp',
          alt: 'Rabbit three-sided marketplace cards for Cart & Escrow, Negotiable Classifieds, and Bookable Local Services',
          label: 'Three Flows',
          caption:
            'Three-sided marketplace flows spanning instant cart checkout, negotiable classifieds, and bookable local services.',
        },
        {
          src: '/screenshots/rabbit-escrow-chat.webp',
          alt: 'Rabbit direct messaging marketplace inbox with structured offer card and Escrow checkout action',
          label: 'Escrow Chat',
          caption:
            'Direct messaging inbox with structured price offers transitioning directly into Escrow checkout.',
        },
        {
          src: '/screenshots/rabbit-admin-dashboard.webp',
          alt: 'Rabbit Admin Dashboard showing 3-stream platform revenue, low stock alerts, moderation queue, and inventory audit log',
          label: 'Admin Console',
          caption:
            'Admin panel tracking commissions, boost promotions, Pro subscriptions, moderation queues, and inventory adjustment logs.',
        },
      ],
    },
  ],
  skills: [
    {
      domain: 'Languages',
      items: [
        'Python',
        'TypeScript',
        'JavaScript',
        'Go',
        'Dart',
        'SQL',
        'Kotlin',
        'Java',
        'C++',
      ],
    },
    {
      domain: 'Backend & APIs',
      items: [
        'Node.js',
        'Express.js',
        'NestJS',
        'FastAPI',
        'REST APIs',
        'OpenAPI',
        'sqlc',
        'Prisma',
        'Alembic',
        'arq',
        'Playwright',
        'n8n',
        'Firebase Cloud Functions',
      ],
    },
    {
      domain: 'AI & ML',
      items: [
        'Applied ML',
        'Predictive Modeling',
        'Calibration & Evaluation',
        'RAG',
        'LLM Integration',
        'Ollama',
        'Speech AI',
        'NLP',
        'scikit-learn',
        'LightGBM',
        'PyTorch',
        'Pandas',
        'pgvector',
      ],
    },
    {
      domain: 'Frontend & Mobile',
      items: [
        'React',
        'Next.js',
        'Vite',
        'Tailwind CSS',
        'Flutter',
        'Riverpod',
        'go_router',
        'Drift',
      ],
    },
    {
      domain: 'Databases',
      items: [
        'PostgreSQL (RLS, Triggers, Window Functions)',
        'SQLite (WAL)',
        'Prisma',
        'Cloud Firestore',
        'MySQL',
        'MongoDB',
        'Supabase',
        'Redis',
      ],
    },
    {
      domain: 'Infrastructure & Security',
      items: [
        'Linux',
        'Docker',
        'Self-Hosting',
        'Git',
        'GitHub Actions',
        'CI/CD',
        'Keycloak',
        'OIDC',
        'JWT',
        'Automated Testing',
        'Firebase Authentication',
        'Firebase Security Rules',
        'Firebase Emulator Suite',
      ],
    },
  ],
  education: {
    institution: 'Addis Ababa University',
    degree: 'B.Sc. Software Engineering',
    status: 'Graduate',
    location: 'Addis Ababa, Ethiopia',
  },
  leadership: [
    {
      title: 'Top 5 Resident Selection (Gheero)',
      description:
        'Awarded an AI/ML internship offer after a 2-month technical evaluation.',
    },
    {
      title: 'University Council President',
      description:
        'Elected leadership and university community coordination.',
    },
    {
      title: 'The African I Know AI Camp',
      description: 'Participant in AI and innovation activities.',
    },
  ],
};
