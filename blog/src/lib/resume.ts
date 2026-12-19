// Everything on the home page (the résumé) that isn't layout. Edit here; src/pages/index.astro draws it.
// Images are files in the repo root (/assets, /projects, /res), served as they are.

export const person = {
  name: 'Andrija Kolenda',
  title: 'AI Systems Engineer',
  meta: ['Available now', 'Calgary, AB', "MRU '26 graduate"],
  lede: 'AI systems engineer building agents, MCP servers and document AI that businesses actually run on — from the model call to the network rack.',
  note: 'MRU graduate (Computer Information Systems, finance minor). The only engineer at NovaPro Machining; lead engineer on client CRMs for Vivian Capital Group and Ascend, and on fundingtracker.app. Previously: AHS, Hatch.',
  photo: '/res/Headshot.jpeg',
  email: 'andrija.kolenda@gmail.com',
  stats: [
    { value: '7k+', label: 'ERP commits' },
    { value: '700+', label: 'MCP tools' },
    { value: '3.88', label: 'GPA / 4.0' },
  ],
  links: [
    { label: 'Email', value: 'andrija.kolenda@gmail.com', href: 'mailto:andrija.kolenda@gmail.com' },
    { label: 'LinkedIn', value: 'in/andrija-kolenda', href: 'https://linkedin.com/in/andrija-kolenda' },
    { label: 'GitHub', value: '@AKolenda', href: 'https://github.com/AKolenda' },
    { label: 'Upwork', value: 'Freelance', href: 'https://www.upwork.com/freelancers/~0122306b13ec679655' },
  ],
};

export const currently = {
  when: 'December 2026',
  paragraphs: [
    'Building the system that runs NovaPro Machining — an ERP with 7,000+ commits, an MCP server that gives ChatGPT, Claude and Codex 700+ tools while a person approves every risky change, and vision pipelines that read bills, mill certificates and scanned job packets.',
    'For clients: an AI bank-statement reader for Vivian Capital Group that beat the vendor it replaced (98.6% vs 83.9%), an approve-first assistant for Ascend\'s sales CRM, and AI contract parsing on fundingtracker.app.',
  ],
  stack: ['MCP · OAuth 2.1', 'Claude · Codex · Grok', 'OpenAI · Anthropic APIs', 'Vercel AI SDK', 'EmbeddingGemma', 'PP-OCRv6', 'Next.js 16', 'TypeScript', 'MariaDB', 'Postgres', 'Python', 'Cloudflare', 'TrueNAS · ZFS', 'UniFi', 'WireGuard'],
};

export type Job = {
  kind: string;
  when: string;
  length?: string;
  org: string;
  role: string;
  current?: boolean;
  groups: { title?: string; items: string[] }[];
  stack: string[];
};

export const workIntro = 'Four roles. Manufacturing, client AI work, healthcare, engineering consultancy. The throughline: making messy systems run cleanly.';

export const jobs: Job[] = [
  {
    kind: 'Current · Full-time',
    when: 'Jun 2024 →',
    length: '2½ yrs',
    org: 'NovaPro Machining',
    role: 'Software Engineer · Network Infrastructure Lead · Calgary, AB · On-site',
    current: true,
    groups: [
      {
        title: 'AI platform',
        items: [
          'OAuth 2.1 MCP server with 700+ ERP tools for ChatGPT, Claude Code, Codex and an in-app chat — agents propose, a person approves mail, money, deletes and CNC sends',
          'Tool search from 70.8% to 92.5% top-1 on 774 held-out requests (BM25 + local EmbeddingGemma + LLM re-rank)',
          'Prompt-injection defences, a multi-provider model layer with fallback and a cost ledger, and a multi-user agent server built on T3 Code',
        ],
      },
      {
        title: 'Document AI',
        items: [
          'Supplier-bill reader with two independent model reads and a tie-breaker — 100% on totals, tax and invoice numbers across a 3,754-bill backtest',
          'Vision pipeline that reads and files scanned job packets; wrong names filed without review cut from 21 to 2 over 1,309 replayed runs',
          'Local PP-OCRv6 replaced a commercial OCR suite — word recall 0.840 → 0.912, backlog 3.7× faster',
        ],
      },
      {
        title: 'Software',
        items: [
          "The shop's ERP, built from scratch: 374 tables, 813 API routes, 343 end-to-end specs, 1,262 merged PRs since March 2025",
          "A QuickBooks Desktop replacement with Alberta payroll checked against the CRA's examples, built in 10 weeks",
          'Three self-updating desktop apps and an Android app — 139 releases since September 2026',
        ],
      },
      {
        title: 'Network & Infrastructure',
        items: [
          'Ubiquiti UniFi network — VLAN segmentation, guest isolation, firewall policies',
          'OpenVPN + WireGuard remote access, hardened RDP, Pi-hole DNS',
          'ZFS-backed TrueNAS with snapshots, Cloudflare Tunnels, and a deploy pipeline for about 12 internal apps',
        ],
      },
    ],
    stack: ['Claude · Codex · Grok', 'MCP · OAuth 2.1', 'OpenAI · Anthropic · OpenRouter', 'EmbeddingGemma · PP-OCRv6', 'Next.js 16', 'React 19', 'TypeScript', 'MariaDB', 'Python', 'Electron · Android', 'Playwright', 'Cloudflare Tunnels', 'Linux', 'Docker', 'TrueNAS', 'ZFS', 'WireGuard', 'OpenVPN', 'UniFi · VLANs', 'Git'],
  },
  {
    kind: 'Current · Independent',
    when: 'Mar 2026 →',
    org: 'Client AI systems',
    role: 'Independent AI Systems Engineer · Remote',
    current: true,
    groups: [
      {
        items: [
          'Vivian Capital Group — lead engineer on its underwriting CRM. Replaced a paid bank-statement parser with an in-house model chain that only accepts a read when balances tie to the cent: 98.6% vs the vendor\'s 83.9% on 5,180 held-out statements, at about 3.5¢ a deal',
          'Vivian — transaction categorization (96.2% vs 89.8%, judged blind) and application extraction (98.9% vs 94.0%), then 76% fewer paid model calls with a local calibrated classifier',
          'Ascend Executive Group — lead engineer on the sales-CRM rebuild (357 of 373 merged PRs); "Ask Ascend," an assistant with 49 role-scoped tools where every change is a proposal the person approves, plus an OAuth 2.1 MCP server',
          'FundingTracker — 141 merged PRs; contract parser with a model ladder and arithmetic checks ($1.57 → $0.38 per 1,000 contracts) and a public MCP server in the official MCP Registry',
        ],
      },
    ],
    stack: [],
  },
  {
    kind: 'Internship',
    when: 'Sep — Dec 2024',
    length: '4 mos',
    org: 'Hatch',
    role: 'Information Technology Service Desk · Calgary, AB · On-site',
    groups: [
      {
        items: [
          'Zendesk for ticket management & prompt resolution; LanSweeper for hardware inventory & software deployment',
          'Administered Microsoft Entra ID (Azure AD) for identity and access management',
          'Application support for Autodesk, ESRI, Bentley, OneDrive, Teams, SharePoint, SCCM, Exchange',
          'Maintained Ricoh MFPs across the office',
          'IT infrastructure support for hybrid conferences with 980 attendees — on-site technical assistance',
          'Coordinated PC deployment, imaging, configuration; optimized system performance',
          'Live-stream technical setups for 500+ internal viewers — got mics, stream, video playback working on sophisticated setups',
        ],
      },
    ],
    stack: ['Zendesk', 'LanSweeper', 'Entra ID · Azure AD', 'SCCM · Exchange', 'SharePoint · Teams', 'OneDrive', 'Autodesk', 'ESRI', 'Bentley', 'Starlink', 'Ricoh MFP'],
  },
  {
    kind: 'Co-op',
    when: 'Jan — Jul 2023',
    length: '7 mos',
    org: 'Alberta Health Services',
    role: 'IT Analyst · Calgary, AB',
    groups: [
      {
        items: [
          'Ranked top 5% of Service Desk agents — consistently ~40 tickets/day at an 8-min avg resolution',
          'Managed user accounts, roles, group permissions in Azure AD; 2FA support and remote account administration',
          'ServiceNow for ticket intake, triage, resolution & escalation across multidisciplinary healthcare teams',
          'Deployed & configured healthcare-specific apps via VMware Workspace ONE on managed devices — operational + security compliance',
          'User education on SOPs, including EPIC ConnectCare workflows; collaborated with Tier 2 on escalated cases',
          'Consistently exceeded user-satisfaction expectations across phone, chat, and ticket channels',
        ],
      },
    ],
    stack: ['ServiceNow', 'Azure AD · 2FA', 'Workspace ONE', 'EPIC ConnectCare', 'Remote Desktop', 'Windows 10 / 11', 'Microsoft Office'],
  },
];

export type Project = {
  id: string;
  title: string;
  tag: string;
  line: string;
  description: string;
  tech: string[];
  images: string[];
  link?: { href: string; label: string };
  stat?: { value: string; label: string };
};

export const projectsIntro = 'Eight projects across SaaS, enterprise software, infrastructure, mobile, and brand work.';

export const flagships: Project[] = [
  {
    id: 'fundingtracker',
    title: 'FundingTracker',
    tag: 'Flagship · SaaS · Lead developer',
    line: 'Funding ops for merchant cash advances.',
    description:
      "Production multi-tenant SaaS for Merchant Cash Advance funders, brokers, and merchants, live at fundingtracker.app. I'm the main contributor, with 141 merged pull requests as of December 2026. Stripe Connect for tenant onboarding and payouts; Postgres with row-level security policies (RLS) for hard tenant isolation; AI contract parsing through a model ladder with arithmetic checks and an eval harness (cost per 1,000 contracts down from $1.57 to $0.38); a public MCP server listed in the official MCP Registry; Resend for transactional email; deployed on Vercel. The dev workflow uses a GitHub dev branch mirrored to a Supabase preview branch — a CI/CD pipeline auto-merges database migrations on promotion to prod, so schema and code stay in lock-step. Mobile-responsive throughout, with auto-tracked deals, broker linking, bank-account connection, and real-time alerts to all parties when payments slip or balances move.",
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Postgres · RLS', 'Stripe Connect', 'MCP · OAuth 2.1', 'Vercel AI SDK', 'Resend', 'shadcn/ui', 'Tailwind v4', 'TanStack Query', 'Zod', 'Vercel', 'GitHub Actions CI/CD'],
    images: ['/assets/work/fundingtracker/01-home-hero.webp', '/assets/work/fundingtracker/04-broker-portfolio.webp'],
    link: { href: 'https://fundingtracker.app', label: 'fundingtracker.app' },
    stat: { value: '141', label: 'merged PRs' },
  },
  {
    id: 'erp',
    title: 'Enterprise ERP for CNC manufacturing',
    tag: 'Flagship · Production',
    line: 'The system NovaPro Machining runs on.',
    description:
      'A full-scale ERP in daily production use at NovaPro Machining, built from scratch: quoting, purchasing, receiving, inventory, jobs, scheduling, quality (NCR / CAPA, calibration) and shop mail, with Electron, Android and Autodesk Fusion clients. Its AI layer is an OAuth 2.1 MCP server with 700+ tools used from ChatGPT, Claude Code, Codex and an in-app chat. Agents propose changes, and a person approves anything that touches mail, money, deletes or CNC programs. Document AI reads supplier bills (100% right on totals across a 3,754-bill backtest), mill certificates and handwritten quote sheets. 7,000+ commits and 1,262 merged pull requests as of December 2026.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'MariaDB', 'MCP · OAuth 2.1', 'OpenAI · Anthropic', 'EmbeddingGemma', 'PP-OCRv6', 'Electron', 'Playwright'],
    images: ['/assets/work/erp/01-material-list.webp', '/assets/work/erp/03-current-jobs.webp', '/assets/work/erp/06-assistant.webp', '/assets/work/erp/05-quality-control.webp', '/assets/work/erp/07-quote-history.webp', '/assets/work/erp/08-tooling.webp'],
    link: { href: '/demo/erp/', label: 'Try the live demo' },
    stat: { value: '7,000+', label: 'commits · in daily production use' },
  },
];

export const projects: Project[] = [
  {
    id: 'chemistry',
    title: 'Chemical Inventory System',
    tag: 'Fire-code compliant',
    line: 'Fire-code chemical tracking for Mount Royal University. Real-time hazard monitoring & compliance reporting.',
    description: 'A comprehensive fire-code compliant chemical tracking system developed for Mount Royal University. Real-time hazard monitoring, compliance reporting, location tracking, and automated safety alerts. Built around regulatory compliance and lab user safety.',
    tech: ['PHP', 'MariaDB', 'Tailwind CSS', 'JavaScript', 'HTML5'],
    images: ['/projects/chemistry/Screenshot 2026-01-31 195118.png'],
  },
  {
    id: 'ocr',
    title: 'InvoiceOCR',
    tag: 'AI / ML',
    line: 'Parses & structures invoice data via OCR + AI processing.',
    description: 'Document processing application using OCR + AI to parse, extract, and structure data from invoices. Automated field detection, validation, and export to multiple formats. Streamlines accounting workflows from hours to seconds.',
    tech: ['Next.js', 'TypeScript', 'Tesseract OCR', 'Python', 'Tailwind CSS'],
    images: ['/projects/ocr/Screenshot 2026-01-31 143845.png'],
  },
  {
    id: 'calendar',
    title: 'Custom CNC Calendar',
    tag: 'CNC scheduling',
    line: 'Real-time job tracking & resource allocation for the shop floor.',
    description: 'Specialized production scheduling calendar for CNC machining operations. Real-time job tracking, machine allocation, deadline management, and production analytics. Integrates directly with the ERP for end-to-end workflow.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    images: ['/projects/calendar/Screenshot 2026-01-31 152652.png'],
  },
  {
    id: 'signature',
    title: 'Custom Signature App',
    tag: 'Automation',
    line: 'Digital signature capture & document workflow automation.',
    description: 'Digital signature automation system for streamlining document workflows. Secure signature capture, document templating, and integration capabilities. Replaces paper-based processes with a modern, audit-ready solution.',
    tech: ['Next.js', 'Canvas API', 'TypeScript', 'Node.js'],
    images: ['/projects/signature/Screenshot 2026-02-01 141253.png'],
  },
  {
    id: 'react-native',
    title: 'React Native · Expo',
    tag: 'Mobile · WIP',
    line: 'Cross-platform mobile app for iOS & Android.',
    description: 'Cross-platform mobile application built with React Native and Expo Go for seamless iOS and Android deployment. Active development; modern UI patterns and native device integration.',
    tech: ['React Native', 'Expo Go', 'TypeScript', 'NativeWind'],
    images: ['/projects/react-native/Untitled.png', '/projects/react-native/Untitled2.png'],
  },
  {
    id: 'argento',
    title: 'ARGENTO Salon',
    tag: 'Brand site',
    line: 'Premium salon site with booking integration & elegant motion.',
    description: "Modern, elegant website for a premium salon business. Online booking integration, service showcases, staff profiles, refined motion. Designed to reflect the brand's luxury positioning.",
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    images: ['/projects/argento/Screenshot 2026-02-01 151908.png'],
  },
];

export const openSource = {
  intro: 'Two projects I created and two I contribute to. All four are free.',
  items: [
    { name: 'OpenXplorer', role: 'Creator', meta: '400+ stars', line: 'The Windows 11 File Explorer, native on Linux. Tabs, split panes, network shares and NAS snapshots.', stack: 'Rust · GTK 4 · AGPL-3.0', href: 'https://openxplorer.app', linkLabel: 'openxplorer.app', image: '/assets/oss/openxplorer.webp' },
    { name: 'Win RDP', role: 'Creator', meta: '11 releases', line: 'Remote desktop from Linux to Windows, over reliable UDP (v1, v2, v3) with automatic TCP fallback.', stack: 'Rust · IronRDP · AGPL-3.0', href: 'https://winrdp.app', linkLabel: 'winrdp.app', image: '/assets/oss/winrdp.webp' },
    { name: 'IronRDP', role: 'Contributor', meta: '18 merged PRs', line: 'Devolutions’ Rust implementation of Microsoft’s Remote Desktop Protocol. I added reliable UDP transport, a Linux clipboard and printer redirection.', stack: 'Rust · MS-RDPEUDP', href: 'https://github.com/Devolutions/IronRDP/pulls?q=is%3Apr+author%3AAKolenda+is%3Amerged', linkLabel: 'github.com', prs: ['MS-RDPEUDP v1/2 reliable data transfer', 'Add a Linux clipboard backend', 'Redirect a printer on Linux and macOS', 'Decode Planar directly to RGBA'] },
    { name: 'SolidVerdant', role: 'Contributor', meta: '13 merged PRs', line: 'An Android app for the solidtime time tracker. I redesigned it for phones and fixed sync and time-zone bugs.', stack: 'Kotlin · Jetpack Compose', href: 'https://github.com/Tricked-dev/SolidVerdant', linkLabel: 'github.com', image: '/assets/oss/solidverdant.webp', phone: true },
  ],
};

export const toolkit = {
  intro: 'The actual things I reach for. Heavy on Postgres + Supabase RLS and MariaDB for data; the rest is whatever the job needs — front to back, code to copper.',
  groups: [
    { name: 'AI', tools: [['Claude Code · Opus · Haiku · API', 'claude', 'https://claude.ai'], ['Gemini', 'gemini', 'https://ai.google.dev'], ['OpenAI · Codex'], ['xAI Grok'], ['OpenRouter'], ['Vercel AI SDK'], ['MCP · OAuth 2.1'], ['T3 Code'], ['EmbeddingGemma'], ['PP-OCRv6'], ['Parakeet ASR']] },
    { name: 'Frontend & UI', tools: [['Next.js · 16 App Router', 'nextjs', 'https://nextjs.org'], ['React 19', 'react', 'https://react.dev'], ['TypeScript', 'typescript', 'https://www.typescriptlang.org'], ['Tailwind v4', 'tailwindcss', 'https://tailwindcss.com'], ['JavaScript', 'javascript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'], ['Expo · RN', 'expo', 'https://expo.dev'], ['HTML5', 'html5', 'https://developer.mozilla.org/en-US/docs/Web/HTML'], ['CSS', 'css', 'https://developer.mozilla.org/en-US/docs/Web/CSS'], ['Bootstrap', 'bootstrap', 'https://getbootstrap.com']] },
    { name: 'Backend & Runtime', tools: [['Node.js', 'nodejs', 'https://nodejs.org'], ['Express', 'express', 'https://expressjs.com'], ['PHP', 'php', 'https://www.php.net'], ['Python', 'python', 'https://python.org'], ['pandas', 'pandas', 'https://pandas.pydata.org']] },
    { name: 'Databases', tools: [['Supabase · Auth · Realtime · RLS', 'supabase', 'https://supabase.com'], ['Postgres', 'postgresql', 'https://www.postgresql.org'], ['MariaDB', 'mariadb', 'https://mariadb.org'], ['Prisma', 'prisma', 'https://www.prisma.io']] },
    { name: 'DevOps & Infrastructure', tools: [['Docker', 'docker', 'https://www.docker.com'], ['Git', 'git', 'https://git-scm.com'], ['Linux', 'linux', 'https://www.linuxfoundation.org'], ['Bash', 'bash', 'https://www.gnu.org/software/bash/'], ['TrueNAS', 'truenas', 'https://www.truenas.com'], ['OpenZFS', 'openzfs', 'https://openzfs.org']] },
    { name: 'Networking', tools: [['UniFi', 'ubiquiti', 'https://ui.com'], ['pfSense', 'pfsense', 'https://www.pfsense.org'], ['WireGuard', 'wireguard', 'https://www.wireguard.com'], ['OpenVPN', 'openvpn', 'https://openvpn.net'], ['Cloudflare', 'cloudflare', 'https://www.cloudflare.com']] },
    { name: 'Cloud & Services', tools: [['Vercel', 'vercel', 'https://vercel.com'], ['Render', 'render', 'https://render.com'], ['GCP', 'gcp', 'https://cloud.google.com'], ['VMware', 'vmware', 'https://www.vmware.com'], ['Stripe · Connect', 'stripe', 'https://stripe.com'], ['Resend', 'resend', 'https://resend.com'], ['Zendesk', 'zendesk', 'https://www.zendesk.com']] },
    { name: 'Also fluent in (enterprise IT ops)', tools: [['Microsoft Azure / Entra ID'], ['Office 365'], ['SharePoint'], ['Power BI'], ['ServiceNow'], ['Workspace ONE'], ['LanSweeper'], ['Pi-hole'], ['Starlink'], ['SCCM · Exchange'], ['Ricoh MFP'], ['EPIC ConnectCare']] },
  ] as { name: string; tools: [string, string?, string?][] }[],
};

export const education = {
  badge: 'Graduated · April 2026',
  degree: 'Bachelor of Computer Information Systems',
  focus: 'Computer Science focus · Minor in Finance',
  school: 'Mount Royal University · Calgary, AB',
  gpa: '3.88',
  period: 'GPA · Sep 2021 → Apr 2026',
  paragraphs: [
    'CIS applies computer science to business — programming, systems analysis, database management, network security. I weighted my own program ~75 / 25 toward technical electives.',
    'The Finance minor gives me the language for the other side of the room when the engineers and the operators have to agree on something.',
  ],
  coursework: ['Next.js', 'React', 'Node.js', 'JavaScript', 'PHP', 'HTML / CSS', 'Bootstrap', 'Java · data structures', 'Python', 'SQL', 'MySQL · MariaDB', 'PostgreSQL'],
  honors: [
    { name: "President's Honor Roll", when: ['2021 — 2022', '2023 — 2024'], note: 'Awarded for sustained academic excellence across consecutive full-time terms.' },
    { name: "Dean's Honor Roll", when: ['Fall 2021 · Winter 2022 · Fall 2022', 'Fall 2023 · Winter 2024 · Fall 2025'] },
  ],
};

export const contact = {
  title: 'Say hi.',
  lines: ['Got a system that needs building, a network that needs untangling, or a quick coffee in Calgary?', "Let's talk."],
};
