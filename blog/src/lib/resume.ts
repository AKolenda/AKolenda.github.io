// Everything on the home page (the résumé) that isn't layout. Edit here; src/pages/index.astro draws it.
// Images are files in the repo root (/assets, /projects, /res) or /blog/posts/open-source, optimized at build time.

export const person = {
  name: 'Andrija Kolenda',
  meta: ['Calgary, AB', "MRU '26 graduate"],
  lede: 'I build agent platforms, MCP servers and document AI that run a CNC machine shop and three client businesses. Every model feature is measured on real data before it ships.',
  stats: [
    { value: '100%', label: 'right on totals across 3,754 supplier bills' },
    { value: '98.6%', label: 'on 5,180 bank statements; the vendor got 83.9%' },
    { value: '700+', label: 'ERP tools open to AI agents, behind approvals' },
    { value: '7,000+', label: 'commits to the ERP a machine shop runs on' },
  ],
  photo: '/res/Headshot.jpeg',
  email: 'andrija.kolenda@gmail.com',
  links: [
    { label: 'Email', value: 'andrija.kolenda@gmail.com', href: 'mailto:andrija.kolenda@gmail.com' },
    { label: 'LinkedIn', value: 'in/andrija-kolenda', href: 'https://linkedin.com/in/andrija-kolenda' },
    { label: 'GitHub', value: '@AKolenda', href: 'https://github.com/AKolenda' },
    { label: 'Upwork', value: 'Freelance', href: 'https://www.upwork.com/freelancers/~0122306b13ec679655' },
  ],
};

export type Group = { title: string; figure: 'gate' | 'bills' | 'commits' | 'network'; items: string[] };

export const novapro = {
  org: 'NovaPro Machining',
  when: 'Jun 2024 – Present',
  role: 'Software Engineer and Network Infrastructure Lead, Calgary',
  groups: [
    {
      title: 'AI platform',
      figure: 'gate',
      items: [
        'Opened the ERP to AI agents as an OAuth 2.1 MCP server with 700+ tools, used from ChatGPT, Claude Code, Codex and an in-app chat. Agents propose; mail, money, deletes and CNC program sends always wait for a person’s click.',
        'Raised tool-selection accuracy from 70.8% to 92.5% on 774 held-out requests with BM25, local EmbeddingGemma and an LLM re-rank.',
        'Built prompt-injection defences. A chat that has read outside text needs approval for every change, and fingerprints block outgoing email that copies someone else’s mail.',
        'Built a multi-provider model layer with automatic fallback, token caps, prompt caching and a cost ledger across 31 AI features, and grew T3 Code into the shop’s multi-user agent server.',
      ],
    },
    {
      title: 'Document AI',
      figure: 'bills',
      items: [
        'Built a supplier-bill reader where two models read each bill independently and a stronger third settles disagreements. It was right on every total, tax and invoice number across a 3,754-bill backtest.',
        'Built a vision pipeline that reads scanned job packets and files them into job folders. Wrong names filed without review fell from 21 to 2 over 1,309 replayed runs.',
        'Replaced a commercial OCR suite with local PP-OCRv6. Word recall rose from 0.840 to 0.912, and the backlog clears 3.7× faster.',
        'Tuned a reader for handwritten quote sheets, and automated mill-certificate checks that count a value only when two model families and the PDF text agree.',
      ],
    },
    {
      title: 'Software',
      figure: 'commits',
      items: [
        'Built the shop’s ERP from scratch as its only developer: 374 tables, 813 API routes, 343 end-to-end specs and 1,262 merged pull requests since March 2025.',
        'Replaced QuickBooks Desktop in 10 weeks, with Alberta payroll checked to the cent against the CRA’s examples.',
        'Shipped three self-updating desktop apps and an Android app, with 139 releases since September 2026.',
      ],
    },
    {
      title: 'Network and infrastructure',
      figure: 'network',
      items: [
        'Rebuilt the network on UniFi with VLANs, guest isolation and firewall policy, plus WireGuard and OpenVPN remote access and hardened RDP.',
        'Runs ZFS storage on TrueNAS with snapshots and automated backups, and Cloudflare Tunnels.',
        'Built a deploy pipeline for about 12 internal apps that stages each change on synthetic data. Wrote the shop’s ISO 9001 quality system as its Quality Manager.',
      ],
    },
  ] as Group[],
};

export const clients = {
  title: 'Client systems',
  when: 'Mar 2026 – Present',
  role: 'Independent, remote',
  items: [
    {
      org: 'Vivian Capital Group',
      chart: 'versus' as const,
      role: 'Lead engineer, underwriting CRM',
      figure: '98.6%',
      note: 'on 5,180 held-out bank statements. The paid vendor got 83.9%.',
      items: [
        'Replaced a paid bank-statement parser with an in-house model chain that accepts a read only when balances tie to the cent, at about 3.5¢ a deal. Every company moved off the vendor.',
        'Built transaction categorization (96.2% against 89.8%, judged blind) and application extraction (98.9% against 94.0%), then cut paid model calls 76% with a local calibrated classifier.',
      ],
    },
    {
      org: 'Ascend Executive Group',
      chart: 'prs' as const,
      role: 'Lead engineer, sales CRM',
      figure: '357 of 373',
      note: 'merged pull requests on the CRM rebuild.',
      items: [
        'Built “Ask Ascend,” an assistant with 49 role-scoped tools where every change is a signed, run-once proposal the person approves, under daily cost caps.',
        'Built its MCP server with full OAuth 2.1, and connected Stripe, Calendly, Meta’s ads APIs, SIP calling and call recordings.',
      ],
    },
    {
      org: 'FundingTracker',
      chart: 'cost' as const,
      role: 'Main contributor, business-loan SaaS',
      figure: '$1.57 → $0.38',
      note: 'to read 1,000 contracts.',
      items: [
        'Built a contract parser with a model ladder, arithmetic checks and an eval harness.',
        'Built weekly AI insights grounded in each account’s data, and a public MCP server listed in the official MCP Registry. 141 merged pull requests.',
      ],
    },
  ],
};

export const earlier = [
  {
    org: 'Hatch',
    role: 'IT Service Desk, internship',
    when: 'Sep – Dec 2024',
    items: [
      'Ran on-site support for hybrid conferences with 980 attendees, and live streams for 500+ internal viewers.',
      'Supported Autodesk, ESRI, Bentley and Microsoft 365, and managed identities in Microsoft Entra ID.',
      'Imaged and deployed PCs, with Zendesk for tickets and Lansweeper for inventory and software.',
    ],
  },
  {
    org: 'Alberta Health Services',
    role: 'IT Customer Support, co-op',
    when: 'Jan – Jun 2023',
    items: [
      'Ranked in the top 5% of service desk agents, at about 40 tickets a day and 8 minutes average to resolution.',
      'Managed accounts, roles and two-factor sign-in in Azure AD, and triaged ServiceNow tickets across healthcare teams.',
      'Deployed healthcare apps to managed devices with VMware Workspace ONE, and trained staff on Epic Connect Care.',
    ],
  },
];

export const alsoBuilt = [
  { name: 'Recorder', line: 'An Android call recorder that transcribes on the phone or in the cloud. A model titles and files each call and pulls out the to-dos. 39 releases.' },
  { name: 'Agent fleet and GrokChat', line: 'Skills, instructions and hooks for Claude Code, Codex, Gemini and Grok synced across five machines, and a Cloudflare Workers chat where people and agents work together.' },
  { name: 'ML evaluation', line: 'A leakage-audited walk-forward backtest of a transformer against classical baselines on 13 ETFs.' },
];

export type MediaSlide = { src: string; caption?: string };
export type ActionLink = { href: string; label: string };
export type PullRequest = { num: string; title: string; href: string };

export type OpenSourceItem = {
  id: string;
  name: string;
  role: 'Creator' | 'Contributor';
  meta: string;
  line: string;
  details: string;
  highlights: string[];
  image?: string;
  gallery?: MediaSlide[];
  phone?: boolean;
  prs?: PullRequest[];
  links: ActionLink[];
};

export const openSource = {
  intro: 'Two projects I created and two I contribute to. All four are free.',
  items: [
    {
      id: 'oss-openxplorer',
      name: 'OpenXplorer',
      role: 'Creator' as const,
      meta: '421 stars · AGPL-3.0',
      line: 'The Windows 11 File Explorer, native on Linux. Tabs, split panes, network shares and NAS snapshots.',
      details:
        'A native Linux file manager designed so moving from Windows requires zero relearning. Built for Zorin OS first and runs across Ubuntu, Debian, Fedora, openSUSE, Arch, and Flatpak. Ships new releases most weeks.',
      highlights: [
        'Command bar, tear-off tabs, split panes, and folder tree',
        'SMB shares, SFTP, FTP, WebDAV, and NFS in one window with Previous Versions read from NAS snapshots',
        'ZIP, TAR, and 7z archives that open like folders, plus real Recycle Bin and undo',
        'Isolated preview processes so a damaged file never freezes the window',
      ],
      image: '/blog/posts/open-source/openxplorer-light.png',
      gallery: [
        { src: '/blog/posts/open-source/openxplorer-light.png', caption: 'Light theme: Details view with command bar and folder tree' },
        { src: '/blog/posts/open-source/openxplorer-dark.png', caption: 'Dark theme' },
        { src: '/blog/posts/open-source/openxplorer-split-view-detail.png', caption: 'Split panes side by side' },
        { src: '/blog/posts/open-source/openxplorer-previous-versions-dialog.png', caption: 'Previous Versions read directly from NAS snapshots' },
      ],
      links: [
        { href: 'https://openxplorer.app', label: 'openxplorer.app ↗' },
        { href: 'https://github.com/AKolenda/openxplorer', label: 'GitHub ↗' },
        { href: '/blog/open-source/#openxplorer', label: 'Blog post →' },
      ],
    },
    {
      id: 'oss-winrdp',
      name: 'Win RDP',
      role: 'Creator' as const,
      meta: '11 releases · AGPL-3.0',
      line: 'Remote desktop from Linux to Windows, over reliable UDP (v1, v2, v3) with automatic TCP fallback.',
      details:
        'A Linux remote desktop client for reaching Windows hosts, built on IronRDP with Microsoft’s reliable UDP transport (MS-RDPEUDP v1, v2, and v3) and automatic fallback to TCP when UDP cannot connect.',
      highlights: [
        'Carries clipboard, audio playback, microphone, and printers across sessions',
        'Automatic UDP-to-TCP fallback with live transport indicator in the launcher',
        '~3.9 ms decode time per frame on local 720p tests',
      ],
      image: '/blog/posts/open-source/winrdp-session.png',
      gallery: [
        { src: '/blog/posts/open-source/winrdp-session.png', caption: 'Active Windows 11 session connected over UDP v2' },
        { src: '/blog/posts/open-source/winrdp-launcher.png', caption: 'Saved computers launcher showing active transport' },
      ],
      links: [
        { href: 'https://winrdp.app', label: 'winrdp.app ↗' },
        { href: 'https://github.com/AKolenda/winrdp', label: 'GitHub ↗' },
        { href: '/blog/open-source/#win-rdp', label: 'Blog post →' },
      ],
    },
    {
      id: 'oss-ironrdp',
      name: 'IronRDP',
      role: 'Contributor' as const,
      meta: '18 merged PRs',
      line: 'Devolutions’ implementation of Microsoft’s Remote Desktop Protocol. I added reliable UDP, a Linux clipboard and printer redirection.',
      details:
        'Engine under Win RDP and Devolutions’ Remote Desktop Manager. Eighteen merged pull requests across transport, audio, clipboard, printing, and graphics decoding.',
      highlights: [],
      prs: [
        { num: '#1919', title: 'MS-RDPEUDP v1/2 reliable data transfer', href: 'https://github.com/Devolutions/IronRDP/pull/1919' },
        { num: '#2016', title: 'Add a Linux clipboard backend', href: 'https://github.com/Devolutions/IronRDP/pull/2016' },
        { num: '#2017', title: 'Redirect a printer on Linux and macOS', href: 'https://github.com/Devolutions/IronRDP/pull/2017' },
        { num: '#2761', title: 'Decode Planar directly to RGBA', href: 'https://github.com/Devolutions/IronRDP/pull/2761' },
        { num: '#2772', title: 'Restore audio playback after failed switch', href: 'https://github.com/Devolutions/IronRDP/pull/2772' },
      ],
      links: [
        { href: 'https://github.com/Devolutions/IronRDP/pulls?q=is%3Apr+author%3AAKolenda+is%3Amerged', label: 'All 18 merged PRs on GitHub ↗' },
        { href: '/blog/open-source/#ironrdp', label: 'Blog post →' },
      ],
    },
    {
      id: 'oss-solidverdant',
      name: 'SolidVerdant',
      role: 'Contributor' as const,
      meta: '13 merged PRs',
      line: 'Android client for the solidtime time tracker. I redesigned the mobile layout, fixed offline sync and added a Quick Settings timer.',
      details:
        'Open-source Android app for solidtime. Start and stop timers from a Quick Settings tile, notification, or home-screen widget without opening the app.',
      highlights: [
        'Full mobile layout redesign with searchable project and tag pickers',
        'Fixed sync race conditions, lost entries, and offline time-zone bugs',
        'Weekly calendar view and breakdown statistics screens',
      ],
      image: '/blog/posts/open-source/solidverdant-track.png',
      phone: true,
      gallery: [
        { src: '/blog/posts/open-source/solidverdant-track.png', caption: 'Live timer and today’s entries' },
        { src: '/blog/posts/open-source/solidverdant-history.png', caption: 'Time entry history grouped by day' },
        { src: '/blog/posts/open-source/solidverdant-calendar-week.png', caption: 'Weekly calendar view' },
        { src: '/blog/posts/open-source/solidverdant-statistics.png', caption: 'Weekly report by day and project' },
      ],
      links: [
        { href: 'https://github.com/Tricked-dev/SolidVerdant', label: 'GitHub ↗' },
        { href: '/blog/open-source/#solidverdant', label: 'Blog post →' },
      ],
    },
  ] as OpenSourceItem[],
};

export type Project = {
  id: string;
  title: string;
  tag: string;
  line: string;
  description: string;
  images: string[];
  gallery?: MediaSlide[];
  link?: { href: string; label: string };
  stat?: { value: string; label: string };
};

export const flagships: Project[] = [
  {
    id: 'fundingtracker',
    title: 'FundingTracker',
    tag: 'Flagship · SaaS · Lead developer',
    line: 'Funding ops for merchant cash advances.',
    description:
      "Production multi-tenant SaaS for Merchant Cash Advance funders, brokers, and merchants, live at fundingtracker.app. I'm the main contributor, with 141 merged pull requests as of December 2026. Stripe Connect handles tenant onboarding and payouts; Postgres row-level security provides hard tenant isolation; AI contract parsing runs through a model ladder with arithmetic checks and an eval harness (cost per 1,000 contracts down from $1.57 to $0.38); plus a public MCP server listed in the official MCP Registry and automated database migrations on promotion to prod.",
    images: ['/assets/work/fundingtracker/01-home-hero.webp', '/assets/work/fundingtracker/04-broker-portfolio.webp'],
    gallery: [
      { src: '/assets/work/fundingtracker/01-home-hero.webp', caption: 'Landing page and funding operations overview' },
      { src: '/assets/work/fundingtracker/04-broker-portfolio.webp', caption: 'Broker portfolio and deal tracking dashboard' },
    ],
    link: { href: 'https://fundingtracker.app', label: 'fundingtracker.app' },
    stat: { value: '141', label: 'merged PRs' },
  },
  {
    id: 'erp',
    title: 'Enterprise ERP for CNC manufacturing',
    tag: 'Flagship · Production',
    line: 'The system NovaPro Machining runs on.',
    description:
      'A full-scale ERP in daily production use at NovaPro Machining, built from scratch: quoting, purchasing, receiving, inventory, jobs, scheduling, quality (NCR / CAPA, calibration) and shop mail, with desktop, Android and Autodesk Fusion clients. Its AI layer is an OAuth 2.1 MCP server with 700+ tools used from ChatGPT, Claude Code, Codex and an in-app chat. Agents propose changes, and a person approves anything that touches mail, money, deletes or CNC programs. Document AI reads supplier bills (100% right on totals across a 3,754-bill backtest), mill certificates and handwritten quote sheets.',
    images: ['/assets/work/erp/01-material-list.webp', '/assets/work/erp/03-current-jobs.webp', '/assets/work/erp/06-assistant.webp'],
    gallery: [
      { src: '/assets/work/erp/01-material-list.webp', caption: 'Material inventory and heat-number traceability' },
      { src: '/assets/work/erp/03-current-jobs.webp', caption: 'Current shop-floor jobs and scheduling' },
      { src: '/assets/work/erp/06-assistant.webp', caption: 'In-app AI assistant backed by 700+ approve-first MCP tools' },
      { src: '/assets/work/erp/05-quality-control.webp', caption: 'Quality control, NCR / CAPA, and calibration tracking' },
      { src: '/assets/work/erp/07-quote-history.webp', caption: 'Quoting workflow and historical pricing lookup' },
      { src: '/assets/work/erp/08-tooling.webp', caption: 'CNC tooling inventory and management' },
    ],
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
    images: ['/projects/chemistry/Screenshot 2026-01-31 195118.png'],
    gallery: [{ src: '/projects/chemistry/Screenshot 2026-01-31 195118.png', caption: 'Chemical inventory hazard tracking and compliance view' }],
  },
  {
    id: 'ocr',
    title: 'InvoiceOCR',
    tag: 'Document AI',
    line: 'Parses & structures invoice data via OCR + AI processing.',
    description: 'Document processing application using OCR + AI to parse, extract, and structure data from invoices. Automated field detection, validation, and export to multiple formats. Streamlines accounting workflows from hours to seconds.',
    images: ['/projects/ocr/Screenshot 2026-01-31 143845.png'],
    gallery: [{ src: '/projects/ocr/Screenshot 2026-01-31 143845.png', caption: 'Automated invoice extraction and structured field review' }],
  },
  {
    id: 'calendar',
    title: 'Custom CNC Calendar',
    tag: 'CNC scheduling',
    line: 'Real-time job tracking & resource allocation for the shop floor.',
    description: 'Specialized production scheduling calendar for CNC machining operations. Real-time job tracking, machine allocation, deadline management, and production analytics. Integrates directly with the ERP for end-to-end workflow.',
    images: ['/projects/calendar/Screenshot 2026-01-31 152652.png'],
    gallery: [{ src: '/projects/calendar/Screenshot 2026-01-31 152652.png', caption: 'Shop-floor machine scheduling and job deadlines' }],
  },
  {
    id: 'signature',
    title: 'Custom Signature App',
    tag: 'Automation',
    line: 'Digital signature capture & document workflow automation.',
    description: 'Digital signature automation system for streamlining document workflows. Secure signature capture, document templating, and integration capabilities. Replaces paper-based processes with a modern, audit-ready solution.',
    images: ['/projects/signature/Screenshot 2026-02-01 141253.png'],
    gallery: [{ src: '/projects/signature/Screenshot 2026-02-01 141253.png', caption: 'Digital signature capture and document templating workflow' }],
  },
  {
    id: 'react-native',
    title: 'Mobile App',
    tag: 'Mobile · WIP',
    line: 'Cross-platform mobile app for iOS & Android.',
    description: 'Cross-platform mobile application for iOS and Android deployment. Active development with native device integration and modern mobile navigation.',
    images: ['/projects/react-native/Untitled.png', '/projects/react-native/Untitled2.png'],
    gallery: [
      { src: '/projects/react-native/Untitled.png', caption: 'Mobile screen 1' },
      { src: '/projects/react-native/Untitled2.png', caption: 'Mobile screen 2' },
    ],
  },
  {
    id: 'argento',
    title: 'ARGENTO Salon',
    tag: 'Brand site',
    line: 'Premium salon site with booking integration & motion.',
    description: 'Website for a luxury salon business with online booking integration, service showcases, staff profiles, and refined motion.',
    images: ['/projects/argento/Screenshot 2026-02-01 151908.png'],
    gallery: [{ src: '/projects/argento/Screenshot 2026-02-01 151908.png', caption: 'ARGENTO Salon homepage and booking experience' }],
  },
];

export const education = {
  badge: 'Graduated · April 2026',
  degree: 'Bachelor of Computer Information Systems',
  major: 'Computer Information Systems with a computer science focus',
  minor: 'Finance',
  school: 'Mount Royal University · Calgary, AB',
  gpa: '3.88',
  period: 'Sep 2021 – Apr 2026',
  paragraphs: [
    'CIS applies computer science to business: programming, systems analysis, databases and network security. I weighted mine about 75/25 toward technical electives.',
    'The Finance minor gives me the language for the other side of the room when the engineers and the operators have to agree on something.',
  ],
  honors: [
    { name: "President's Honor Roll", when: ['2021 — 2022', '2023 — 2024'], note: 'Awarded for sustained academic excellence across consecutive full-time terms.' },
    { name: "Dean's Honor Roll", when: ['Fall 2021 · Winter 2022 · Fall 2022', 'Fall 2023 · Winter 2024 · Fall 2025'] },
  ],
};
