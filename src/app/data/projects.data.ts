export interface ProjectScreenshot {
  src: string;
  thumbnailSrc: string;
  alt: string;
  caption: string;
  brand: string;
  width: number;
  height: number;
}

export interface TechStackGroup {
  label: string;
  items: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface FlagshipProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  categoryDetail: string;
  badge: string;
  badgeArrow?: boolean;
  summary: string;
  cardClass?: string;
  galleryCountLabel: string;
  techTitle: string;
  techStack: TechStackGroup[];
  highlightsTitle: string;
  highlights: ProjectHighlight[];
  workflowId: string;
  workflowKicker: string;
  workflowTitle: string;
  workflowSummary: string;
  workflowSteps: WorkflowStep[];
  githubUrl: string;
  githubLabel: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  screenshots: ProjectScreenshot[];
}

export interface StandardProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  techStack: string[];
  githubUrl: string;
  linkLabel: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'omnifreight',
    title: 'OmniFreight ERP',
    subtitle: 'Multi-Modal Freight Logistics & Fleet State Machine',
    category: 'Enterprise Resource Planning',
    categoryDetail: 'Logistics & FinTech',
    badge: 'Mombasa Port → Nairobi ICD',
    summary:
      'An enterprise-grade, multi-tenant logistics ERP orchestrating real-time cargo consignments, fleet dispatching, checkpoint telemetry, and automated financial accounting across the Mombasa–Nairobi transport corridor. Features role-based sandboxed portals for Clients, Drivers, and Dispatchers with zero data leakage and append-only audit tracking.',
    galleryCountLabel: '04 screens',
    techTitle: 'Built for operations',
    techStack: [
      {
        label: 'Backend & architecture',
        items: 'Python · Django · PostgreSQL · Whitenoise · Transactional state machines',
      },
      {
        label: 'Frontend & interface',
        items: 'Django Templates · HTMX · Tailwind CSS · Responsive design',
      },
      {
        label: 'Security & delivery',
        items: 'Custom RBAC · Double-entry general ledger · Docker · Vercel/PaaS ready',
      },
    ],
    highlightsTitle: 'One connected control room',
    highlights: [
      {
        title: 'Multi-tenant access control',
        description:
          'Sandboxed Client, Driver, Dispatcher, and System Administrator portals; sign in with a username or generated OF-XXXXXX account ID.',
      },
      {
        title: 'Deterministic shipment lifecycle',
        description:
          'Pending Review → Confirmed → Assigned → In-Transit → Delivered. Drivers can record active trip logs but cannot authorize delivery sign-off.',
      },
      {
        title: 'Automated double-entry ledger',
        description:
          'Quote approval creates a pro-forma invoice; delivery confirmation creates the final invoice and balanced Accounts Receivable / Freight Revenue entries.',
      },
      {
        title: 'Live telemetry and documents',
        description:
          'HTMX tracking updates without page reloads, with generated bills of lading, waybills, and delivery notes.',
      },
      {
        title: 'Append-only audit trail',
        description:
          'Printable records capture operational actions, tariff changes, and driver assignments.',
      },
    ],
    workflowId: 'omnifreight-architecture',
    workflowKicker: 'Live system architecture / case study',
    workflowTitle: 'From quote to balanced books',
    workflowSummary:
      'Each transition is authorized, recorded, and linked to the financial event it creates. The same shipment record drives operations, customer tracking, documents, and the ledger.',
    workflowSteps: [
      { step: '01', title: 'Quote & review', detail: 'Tariff · pro-forma invoice' },
      { step: '02', title: 'Confirm & assign', detail: 'Dispatcher · vehicle · driver' },
      { step: '03', title: 'Track & deliver', detail: 'Checkpoints · delivery evidence' },
      { step: '04', title: 'Invoice & audit', detail: 'Balanced ledger · immutable trail' },
    ],
    githubUrl: 'https://github.com/okemwabrian/OminiFreiegt_erp.git',
    githubLabel: 'View GitHub Code',
    screenshots: [
      {
        src: '/erp_landingpage.png',
        thumbnailSrc: '/projects/erp_landingpage.webp',
        alt: 'OmniFreight public landing page and consignment tracking hero',
        caption: 'Public landing page and live consignment tracking',
        brand: 'OF',
        width: 1920,
        height: 954,
      },
      {
        src: '/operation_hub_erp.png',
        thumbnailSrc: '/projects/operation_hub_erp.webp',
        alt: 'Fleet operations hub with shipment triage and allocation queue',
        caption: 'Fleet operations hub, tariff assignment, and vehicle allocation',
        brand: 'OF',
        width: 1920,
        height: 997,
      },
      {
        src: '/userDirectory.png',
        thumbnailSrc: '/projects/userDirectory.webp',
        alt: 'OmniFreight user directory and role modification screen',
        caption: 'User directory and role management',
        brand: 'OF',
        width: 1920,
        height: 997,
      },
      {
        src: '/erpAudit.png',
        thumbnailSrc: '/projects/erpAudit.webp',
        alt: 'OmniFreight enterprise audit feed and activity filters',
        caption: 'Enterprise audit feed and activity filters',
        brand: 'OF',
        width: 1920,
        height: 997,
      },
    ],
  },
  {
    id: 'corepoint-pos',
    title: 'CorePoint POS',
    subtitle: 'Retail Checkout, Inventory & Sales Management',
    category: 'Retail operations',
    categoryDetail: 'Point of sale & inventory',
    badge: 'Point of sale / Operations',
    summary:
      'A role-protected retail operations platform connecting product inventory, customer records, and point-of-sale checkout. Atomic sale transactions keep checkout and stock changes together, while reporting gives operators a clear view of revenue, expenses, and profit.',
    cardClass: 'pos-card',
    galleryCountLabel: '04 screens',
    techTitle: 'Built for the shop floor',
    techStack: [
      {
        label: 'Backend & architecture',
        items: 'Python · Django · Backend API',
      },
      {
        label: 'Frontend & interface',
        items: 'Custom frontend · Bootstrap 5 · Responsive workflows',
      },
      {
        label: 'Security & transactions',
        items: 'Role-protected access · Atomic sales transactions',
      },
    ],
    highlightsTitle: 'From product to completed sale',
    highlights: [
      {
        title: 'Inventory control',
        description:
          'Manage a product catalog, monitor stock levels, and restock items from the inventory workspace.',
      },
      {
        title: 'Fast checkout',
        description:
          'Build a cart from product categories and manage payment type, customer, price type, and discounts at the POS terminal.',
      },
      {
        title: 'Consistent sales',
        description:
          'Role-protected workflows and atomic transactions keep sale processing reliable.',
      },
      {
        title: 'Business visibility',
        description:
          'Review revenue, expenses, profit, and sales records through the dashboard and report views.',
      },
      {
        title: 'Operational records',
        description:
          'Keep customer and sales management connected to day-to-day retail activity.',
      },
    ],
    workflowId: 'corepoint-pos-flow',
    workflowKicker: 'Retail workflow / case study',
    workflowTitle: 'A connected point-of-sale workflow',
    workflowSummary:
      'Inventory, checkout, customer details, and sales reporting work together to support the full retail transaction.',
    workflowSteps: [
      { step: '01', title: 'Manage stock', detail: 'Catalog · stock levels' },
      { step: '02', title: 'Build a cart', detail: 'Products · customer · pricing' },
      { step: '03', title: 'Complete sale', detail: 'Payment · atomic transaction' },
      { step: '04', title: 'Review results', detail: 'Dashboard · reports' },
    ],
    githubUrl: 'https://github.com/okemwabrian/pos-backend-api.git',
    githubLabel: 'View GitHub Code',
    screenshots: [
      {
        src: '/pos_dashbord.png',
        thumbnailSrc: '/pos_dashbord.png',
        alt: 'CorePoint POS dashboard with revenue, expenses, profit, and activity calendar',
        caption: 'Operations dashboard, daily totals, and activity calendar',
        brand: 'CP',
        width: 1920,
        height: 997,
      },
      {
        src: '/pos_Terminal.png',
        thumbnailSrc: '/pos_Terminal.png',
        alt: 'CorePoint POS terminal with product categories and current cart',
        caption: 'Point-of-sale terminal, cart, and checkout controls',
        brand: 'CP',
        width: 1920,
        height: 1012,
      },
      {
        src: '/pos_inventory_management.png',
        thumbnailSrc: '/pos_inventory_management.png',
        alt: 'CorePoint POS inventory catalog with stock levels and restocking actions',
        caption: 'Product catalog, stock levels, and restocking',
        brand: 'CP',
        width: 1920,
        height: 1012,
      },
      {
        src: '/pos_report.png',
        thumbnailSrc: '/pos_report.png',
        alt: 'CorePoint POS reports with revenue, expenses, profit, and sales records',
        caption: 'Sales reports, financial summaries, and export controls',
        brand: 'CP',
        width: 1920,
        height: 1012,
      },
    ],
  },
  {
    id: 'eventpulse',
    title: 'EventPulse',
    subtitle: 'High-Concurrency Event Ticketing & Seat-Hold Engine',
    category: 'Distributed Backend',
    categoryDetail: 'Concurrency & Event Architecture',
    badge: 'Java 21 · Redis · RabbitMQ',
    summary:
      'Production-grade backend engine engineered to prevent double-booking race conditions under spike traffic using multi-layer caching, atomic distributed locks, optimistic DB locking, idempotent APIs, and post-commit async event processing.',
    cardClass: 'eventpulse-card',
    galleryCountLabel: '04 screens',
    techTitle: 'Built for spike traffic',
    techStack: [
      {
        label: 'Backend & concurrency',
        items: 'Java 21 · Spring Boot 4.2 · Spring Security 7 (JWT + RBAC) · Caffeine L1 Cache',
      },
      {
        label: 'Data & messaging',
        items: 'PostgreSQL 18 · Flyway · Redis 7 · RabbitMQ 3.13',
      },
      {
        label: 'Testing & frontend',
        items: 'Docker Compose · Testcontainers · JUnit 5 · React / TypeScript (frontend)',
      },
    ],
    highlightsTitle: 'Zero double-bookings under load',
    highlights: [
      {
        title: '3-Layer Concurrency Defense',
        description:
          'Idempotency-Key header deduplication, atomic Redis SET NX EX 600 distributed seat locks (with partial-lock rollback), and PostgreSQL @Version optimistic locking returning 409 Conflict on stale writes.',
      },
      {
        title: 'Post-Commit Async Messaging',
        description:
          'RabbitMQ topic exchange publishes booking.confirmed only after PostgreSQL commit—eliminating ghost QR tickets on rollbacks.',
      },
      {
        title: 'Zero N+1 Queries & Race-Safe Cleanup',
        description:
          'open-in-view=false with @EntityGraph single-JOIN fetches, plus a 60s @Scheduled hold sweeper checking expiresAt timestamps.',
      },
      {
        title: 'Verified Reliability',
        description:
          'Multi-threaded CountDownLatch race test executed with Testcontainers (PostgreSQL, Redis, RabbitMQ) and GitHub Actions CI.',
      },
    ],
    workflowId: 'eventpulse-architecture',
    workflowKicker: 'Concurrency architecture / case study',
    workflowTitle: 'From seat lock to post-commit ticket',
    workflowSummary:
      'Every seat reservation passes through idempotency checks, atomic Redis distributed locking, and optimistic database versioning before any confirmation event is emitted.',
    workflowSteps: [
      { step: '01', title: 'Idempotent request', detail: 'Idempotency-Key deduplication' },
      { step: '02', title: 'Atomic seat hold', detail: 'Redis SET NX EX 600 lock' },
      { step: '03', title: 'Optimistic commit', detail: 'PostgreSQL @Version check' },
      { step: '04', title: 'Async ticket issue', detail: 'Post-commit RabbitMQ event' },
    ],
    githubUrl: 'https://github.com/okemwabrian/ticketing-engine',
    githubLabel: 'View GitHub Code',
    screenshots: [
      {
        src: '/projects/eventpulse/01-events.svg',
        thumbnailSrc: '/projects/eventpulse/01-events.svg',
        alt: 'EventPulse live events discovery and availability view',
        caption: 'Event discovery and cached seat availability',
        brand: 'EP',
        width: 1920,
        height: 1000,
      },
      {
        src: '/projects/eventpulse/02-seat-hold.svg',
        thumbnailSrc: '/projects/eventpulse/02-seat-hold.svg',
        alt: 'EventPulse interactive seat map with Redis 600-second hold timer',
        caption: 'Seat selection with atomic Redis 600s distributed hold',
        brand: 'EP',
        width: 1920,
        height: 1000,
      },
      {
        src: '/projects/eventpulse/03-checkout.svg',
        thumbnailSrc: '/projects/eventpulse/03-checkout.svg',
        alt: 'EventPulse idempotent checkout and optimistic locking flow',
        caption: 'Idempotent checkout and conflict-safe confirmation',
        brand: 'EP',
        width: 1920,
        height: 1000,
      },
      {
        src: '/projects/eventpulse/04-ticket-qr.svg',
        thumbnailSrc: '/projects/eventpulse/04-ticket-qr.svg',
        alt: 'EventPulse post-commit QR ticket confirmation generated via RabbitMQ',
        caption: 'Post-commit QR ticket issued via RabbitMQ consumer',
        brand: 'EP',
        width: 1920,
        height: 1000,
      },
    ],
  },
  {
    id: 'sokochap',
    title: 'SokoChap',
    subtitle: 'REST API, Order Engine & Real-Time WebSocket Support Platform',
    category: 'Full-Stack E-Commerce',
    categoryDetail: 'REST API & Real-Time STOMP',
    badge: 'Spring Boot · WebSocket · React',
    summary:
      'Full-stack online shop backend and support system supporting hierarchical product catalogues, atomic checkout transactions, role-based access control, JWT revocation, live notifications, and real-time STOMP customer support chat.',
    cardClass: 'sokochap-card',
    galleryCountLabel: '04 screens',
    techTitle: 'Built for commerce & support',
    techStack: [
      {
        label: 'Backend & security',
        items: 'Java 21 · Spring Boot 4.1 · Spring Security (JWT + Google OAuth + BCrypt) · Spring Data JPA',
      },
      {
        label: 'Real-time & data',
        items: 'PostgreSQL · Spring WebSocket (STOMP) · Swagger/OpenAPI · Docker',
      },
      {
        label: 'Testing & frontend',
        items: 'JUnit 5 / Mockito / MockMvc / H2 · React (separate frontend repo)',
      },
    ],
    highlightsTitle: 'Transactional orders & live support',
    highlights: [
      {
        title: 'Atomic Checkout & Price Snapshots',
        description:
          'Single @Transactional checkout validates and deducts stock, persists order-item price snapshots, clears carts, and triggers notifications (rolls back cleanly on failure).',
      },
      {
        title: 'Real-Time STOMP Chat & Notifications',
        description:
          'Authenticated /ws connections with private /user/queue/chat, /user/queue/notifications, and agent-restricted /topic/support feeds.',
      },
      {
        title: 'Role-Based Accounts & Token Revocation',
        description:
          'CUSTOMER, SUPPORT, and ADMIN roles with logout JWT revocation (revoked_tokens), soft deletes (active=false), and WhatsApp order/support links.',
      },
      {
        title: 'Automated Testing',
        description:
          'Unit and MockMvc integration tests covering shipping math, auth/RBAC, stock limits, and register-to-checkout flows.',
      },
    ],
    workflowId: 'sokochap-architecture',
    workflowKicker: 'Platform workflow / case study',
    workflowTitle: 'From catalog browse to live support',
    workflowSummary:
      'Authenticated shoppers move from hierarchical product discovery through an atomic checkout transaction, with instant STOMP notifications and role-gated support channels.',
    workflowSteps: [
      { step: '01', title: 'Browse catalog', detail: 'Hierarchical categories · stock' },
      { step: '02', title: 'Atomic checkout', detail: 'Stock deduction · price snapshot' },
      { step: '03', title: 'Live alerts', detail: 'STOMP /user/queue/notifications' },
      { step: '04', title: 'Support chat', detail: 'Private queue · /topic/support' },
    ],
    githubUrl: 'https://github.com/okemwabrian/e-Commerce_shop',
    githubLabel: 'Backend Code',
    secondaryGithubUrl: 'https://github.com/okemwabrian/shop-frontend',
    secondaryGithubLabel: 'Frontend Code',
    screenshots: [
      {
        src: '/projects/sokochap/01-catalog.svg',
        thumbnailSrc: '/projects/sokochap/01-catalog.svg',
        alt: 'SokoChap hierarchical product catalog and storefront',
        caption: 'Hierarchical product catalog and category filtering',
        brand: 'SC',
        width: 1920,
        height: 1000,
      },
      {
        src: '/projects/sokochap/02-checkout.svg',
        thumbnailSrc: '/projects/sokochap/02-checkout.svg',
        alt: 'SokoChap atomic checkout with order-item price snapshots',
        caption: 'Atomic checkout transaction and price snapshot summary',
        brand: 'SC',
        width: 1920,
        height: 1000,
      },
      {
        src: '/projects/sokochap/03-support-chat.svg',
        thumbnailSrc: '/projects/sokochap/03-support-chat.svg',
        alt: 'SokoChap real-time WebSocket STOMP customer support chat',
        caption: 'Real-time STOMP support chat and live notifications',
        brand: 'SC',
        width: 1920,
        height: 1000,
      },
      {
        src: '/projects/sokochap/04-admin.svg',
        thumbnailSrc: '/projects/sokochap/04-admin.svg',
        alt: 'SokoChap role-based admin and support operations console',
        caption: 'RBAC order management and Swagger/OpenAPI endpoints',
        brand: 'SC',
        width: 1920,
        height: 1000,
      },
    ],
  },
];

export const STANDARD_PROJECTS: StandardProject[] = [
  {
    id: 'kazi-connect',
    title: 'Kazi Connect',
    category: 'Mobile platform',
    summary:
      'A cross-platform application bridging domestic workers and employers, with a secure Firebase backend and role-based routing.',
    techStack: ['Flutter', 'Dart', 'Firebase'],
    githubUrl: 'https://github.com/okemwabrian/Kazi_connect.git',
    linkLabel: 'View Repository',
  },
];
