import { gated } from "./site-config";
import ossRepos from "./oss-repos.json";
import github from "./generated/github.json";

export const personalInfo = {
  name: "Krisantha Sarma",
  title: "Senior full-stack engineer",
  description:
    "Senior full-stack engineer with 9 years of experience. Enterprise .NET and Blazor by day; by night, products of my own, live and self-hosted.",
  email: "krisantha.sarma@gmail.com",
  phone: "+94 75 519 8538",
  location: "Sri Lanka, UTC+5:30",
  social: {
    github: "https://github.com/Krisantha-VS",
    linkedin: "https://www.linkedin.com/in/krisantha-sarma",
    youtube: "https://www.youtube.com/@toolbeltmoney",
  },
};

export const links = {
  orderLimits: "https://guard.royalda.com",
  shopifyListing: "https://apps.shopify.com/partners/royalda",
  shopifyListingName: "Royalda: Order Limits & PO Box",
  ledgerLite: "https://ledger-lite.royalda.com",
  jobKiri: "https://jobs.royalda.com",
  apGuard: "https://apguard.royalda.com",
  apGuardDemo: "https://apguard-app.royalda.com/demo",
  toolbeltYoutube: "https://www.youtube.com/@toolbeltmoney",
  toolbeltSite: "https://toolbeltmoney.royalda.com",
  caseStudy: "/work/order-limits",
};

/** Sticky nav chapters; every href must resolve to a section id on the home page. */
export const chapters = [
  { n: "01", label: "Live work", href: "#built" },
  { n: "02", label: "Day job", href: "#work" },
  { n: "03", label: "Origin", href: "#origin" },
  { n: "04", label: "How I build", href: "#story" },
  { n: "05", label: "Infra", href: "#infra" },
  { n: "06", label: "Open source", href: "#oss" },
  { n: "07", label: "Toolkit", href: "#toolkit" },
  { n: "08", label: "Contact", href: "#contact" },
];

export const paletteLinks = [
  { label: "Top", href: "#intro", key: "00" },
  { label: "Live work", href: "#built", key: "01" },
  { label: "Day job", href: "#work", key: "02" },
  { label: "Origin", href: "#origin", key: "03" },
  { label: "How I build", href: "#story", key: "04" },
  { label: "Infrastructure", href: "#infra", key: "05" },
  { label: "Open source", href: "#oss", key: "06" },
  { label: "Toolkit", href: "#toolkit", key: "07" },
  { label: "Contact", href: "#contact", key: "08" },
  { label: "Order Limits case study", href: "/work/order-limits", key: "case" },
];

export const hero = {
  badge: "Senior full-stack engineer · 9 yrs",
  lead: "Enterprise .NET and Blazor by day. By night, products of my own, live and self-hosted.",
  liveCount: "5 live products",
  liveText: "a Shopify app, an AI finance app, an AI-agent YouTube channel, a job board and a supplier credit tool for Xero",
  availability: "Open to remote work · Sri Lanka, UTC+5:30",
  deploy: [
    { t: "→ build image", ok: "ok" },
    { t: "→ run tests", ok: "passed" },
  ],
};

export const cube = [
  { n: "01", v: "9", l: "Years shipping software", tone: "accent" },
  { n: "02", v: "5", l: "Live products of my own", tone: "plain" },
  { n: "03", v: "15+", l: "Enterprise apps shipped", tone: "plain" },
  { n: "04", v: "500+", l: "Concurrent users served", tone: "tint" },
] as const;

export const orderLimits = {
  shot: {
    slug: "order-limits",
    name: "Order Limits",
    url: "guard.royalda.com",
    desktopAlt: "Order Limits website: order rules and quantity limits enforced at checkout, with a box to connect a Shopify store",
    phoneAlt: "Order Limits website on a phone",
  },
  kicker: "Shopify app",
  name: "Order Limits by Royalda",
  body: "Order rules, case multiples, spend limits and PO box blocking, enforced right at checkout with Shopify Functions. Listed on the Shopify App Store as Royalda: Order Limits & PO Box. Runs as WebAssembly at the edge in under 5 ms, with a four-layer fail-open so a rule can never break a sale.",
  tags: ["React", "React Router 7", "Shopify Functions", "WebAssembly", "Prisma", "Postgres"],
  badge: "<5 ms at the edge",
  rules: [
    { label: "Sell in cases of 6", on: true },
    { label: "Max 24 per order", on: true },
    { label: "Min spend 50 (wholesale)", on: false },
  ],
  blocked: "Checkout blocked: quantity must be a multiple of 6",
};

export const checkoutDemo = {
  cases: [6, 12, 24],
  maxes: [24, 48, 96],
  initial: { qty: 8, caseSize: 6, max: 24 },
};

export const ledgerLite = {
  shot: {
    slug: "ledgerlite",
    name: "LedgerLite",
    url: "ledger-lite.royalda.com",
    desktopAlt: "LedgerLite home page with a sample statement sorted into categories",
    phoneAlt: "LedgerLite on a phone: works with every bank, no sync and no credentials",
  },
  kicker: "Personal finance · AI",
  name: "LedgerLite",
  body: "Built with Next.js and React. Upload any bank statement as PDF, CSV or Excel. AI sorts every transaction into a category, then you chat with your finances and get answers from your real numbers. No bank logins, no country limits.",
  tags: ["Next.js 16", "React 19", "Prisma", "Tailwind", "Claude + OpenAI APIs", "PDF · CSV · Excel"],
  file: "statement_december.pdf",
  sorted: "142 transactions sorted",
  entries: [
    { t: "Keells Super", cat: "Groceries", a: "−6,240", dir: "out" },
    { t: "Salary", cat: "Income", a: "+185,000", dir: "in" },
    { t: "PickMe ride", cat: "Transport", a: "−1,150", dir: "out" },
  ],
  question: "How much did I spend on food in December?",
  answer: "38,400 across 21 transactions, 12% less than November.",
};

export const toolbelt = {
  shot: {
    slug: "toolbelt",
    name: "Toolbelt Money",
    url: "Toolbelt Money · latest videos",
    desktopAlt: "Six Toolbelt Money video thumbnails with their titles, about what trades businesses earn",
    phoneAlt: "Three Toolbelt Money video thumbnails with their titles, stacked for a phone",
  },
  kicker: "AI agents · YouTube",
  name: "Toolbelt Money",
  body: "A data-video channel about the real money in the trades, run by a line of AI agents. They research, write, fact-check, render and upload, with spending limits, tripwires and alerts built in. 30+ videos published since November 2026.",
  tags: ["Python", "Claude agents", "Remotion (React)", "Docker"],
  pipeline: [
    { n: "01", t: "Scout", d: "Finds topics with real data behind them" },
    { n: "02", t: "Research", d: "Pulls and cites the sources" },
    { n: "03", t: "Script", d: "Writes the story, checks every number" },
    { n: "04", t: "Render", d: "Builds charts, voice and video" },
    { n: "05", t: "Review", d: "Automated checks, then my sign-off" },
    { n: "06", t: "Upload", d: "Schedules and publishes" },
  ],
  video: { title: "The real numbers behind the trades", sub: "every number sourced · @toolbeltmoney" },
};

export const jobKiri = {
  shot: {
    slug: "jobkiri",
    name: "JobKiri",
    url: "jobs.royalda.com",
    desktopAlt: "JobKiri job board with search, country filters and listings checked the same day",
    phoneAlt: "JobKiri job listings on a phone",
  },
  kicker: "Job search · Python",
  name: "JobKiri",
  body: "Open roles pulled straight from company career pages and checked every day. Filter by location, remote, type and pay; every job links to the original posting. The public board runs on the same engine as my private career agent, which scores roles and never applies for anything without my approval.",
  tags: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Playwright"],
  search: "remote · full-stack · USD",
  rows: [
    { t: "Senior .NET Engineer", m: "Remote · Full-time", s: "career page" },
    { t: "Full-stack Developer (React)", m: "Remote · Contract", s: "career page" },
    { t: "Blazor Developer", m: "Hybrid · Full-time", s: "career page" },
  ],
};

export const apGuard = {
  shot: {
    slug: "ap-guard",
    name: "AP Guard",
    url: "apguard-app.royalda.com",
    desktopAlt: "AP Guard demo: suppliers over, near and within their credit limits, using sample data",
    phoneAlt: "AP Guard limit summary on a phone, using sample data",
  },
  kicker: "Xero add-on · free beta",
  name: "AP Guard",
  body: "Supplier credit limits for Xero. It reads bills and purchase orders without changing them, shows how much credit is left with each supplier, and emails an alert when a limit is passed. Free beta since December 2026, with a demo on sample data. Independent of Xero and not affiliated with it.",
  tags: ["Python", "PostgreSQL", "OAuth 2.0", "Webhooks", "Docker"],
  heading: "credit left per supplier",
  rows: [
    { t: "Harbour Steel Supply", m: "limit $15,000", left: "$1,500 over", dir: "out" },
    { t: "Northside Timber", m: "limit $10,000", left: "$3,200 left", dir: "in" },
    { t: "Coastal Electrical", m: "limit $8,000", left: "$5,450 left", dir: "in" },
  ],
  alert: "Email alert: Harbour Steel Supply is $1,500 over its $15,000 limit.",
};

export const stages = [
  { n: "01 · Discover", title: "Sit with the people who use it", body: "Shop-floor, logistics and office teams. Map the paper forms, spreadsheets and email chains a new tool has to replace." },
  { n: "02 · Build", title: "One shared component library", body: "Every app built on one set of Blazor components, so each new one starts smaller and looks like the rest.", stat: "45%", statLabel: "less code per app" },
  { n: "03 · Connect", title: "Wire it into SAP", body: "An integration layer between internal apps and SAP that replaced manual access work.", stat: "$50K+", statLabel: "saved in manual work" },
  { n: "04 · Operate", title: "Migrate, scale, mentor", body: "Moved the estate from .NET 6 to .NET 8, tuned it for heavy load and coached junior developers along the way." },
];

export const marquee = ["React", "Next.js", "C#", ".NET 8", "Blazor", "SAP", "PostgreSQL", "SQL Server", "Docker", "Shopify", "SignalR", "Claude agents"];

export const origin = [
  { year: "2016", title: "Sampath Bank, call centre", body: "Learned what users actually struggle with, one call at a time." },
  { year: "2017", title: "Freelance web developer, Royalda", body: "Six years of PHP, JavaScript and MySQL for real clients: an event platform, an e-marketing suite, a classifieds portal, a browser extension." },
  { year: "2023", title: "The enterprise turn", body: "Moved into C# and .NET to build the tools a manufacturing enterprise runs on, while studying for a B.Sc (Hons) in Computing." },
];

export const story = [
  { t: "The itch", b: "Wholesale merchants needed case packs and order limits that Shopify could not enforce at checkout." },
  { t: "Edge-first build", b: "Rules run as WebAssembly inside Shopify Functions and answer in under 5 ms." },
  { t: "Fail-open safety", b: "Four layers of fallback, so a broken rule can never block a sale." },
  { t: "Self-hosted launch", b: "Deployed on my own server with monitoring, backups and CI." },
  { d: "Dec 2026", t: "First real install", b: "A live store installs it and the rules run on real checkouts." },
];

export const infra = {
  apps: ["Order Limits", "LedgerLite", "Toolbelt Money", "JobKiri", "AP Guard", "Portfolio", "Postgres", "Single sign-on"],
  cards: [
    { k: "identity", t: "Single sign-on", d: "One login in front of every admin tool" },
    { k: "data", t: "PostgreSQL", d: "Shared database server with per-app users" },
    { k: "watch", t: "Uptime monitoring", d: "Checks every service, alerts on Telegram" },
    { k: "safety", t: "Nightly backups", d: "Encrypted, off-site, restore-tested" },
  ],
};

/** Live GitHub data, fetched at build time by scripts/fetch-github.mjs. */
export const githubData = github as {
  asOf: string;
  user: string;
  publicRepos: number;
  pushedAt: Record<string, string>;
};

export const repos = [
  ...ossRepos.map((r) => ({
    ...r,
    href: `https://github.com/${githubData.user}/${r.repo}`,
    pushedAt: githubData.pushedAt[r.repo] as string | undefined,
  })),
  {
    n: "05",
    tag: "GitHub",
    name: "Everything else",
    body: `All ${githubData.publicRepos} of my public repositories in one place.`,
    repo: "",
    href: `https://github.com/${githubData.user}`,
    pushedAt: undefined as string | undefined,
  },
];

export const layers = [
  { name: "Interface", items: ["React", "Next.js", "Blazor", "Angular", ".NET MAUI", "Tailwind", "MudBlazor"] },
  { name: "Backend", items: ["C#", "ASP.NET Core", "Node.js", "React Router", "SignalR", "EF Core", "Prisma", "PHP"] },
  { name: "Data", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
  { name: "Integration & ops", items: ["Shopify Functions", "Claude + OpenAI APIs", "SAP", "Power Automate", "Docker", "Caddy", "CI/CD", "SSO"] },
];

export const services = [
  { icon: "</>", t: "Web applications", d: "Blazor, React and Next.js apps, from first screen to production.", primary: true },
  { icon: "S", t: "Shopify apps", d: "Embedded apps that fix real merchant problems, built and supported end to end." },
  { icon: ".N", t: "Enterprise .NET", d: "Intranet tools, shared component libraries and .NET upgrades." },
  { icon: "SAP", t: "SAP integration", d: "Connect internal apps to SAP and remove manual hand-offs." },
  { icon: "AI", t: "AI automation", d: "Agent pipelines that research, write and publish, with guard-rails." },
  { icon: ">_", t: "Hosting and DevOps", d: "Docker, CI, single sign-on, monitoring and backups on servers I run." },
];

/** Education and training: real, from the CV, always shown. */
export const education = [
  { i: "B.Sc", t: "B.Sc (Hons) Computing", s: "Buckinghamshire New University · final year", primary: true },
  { i: "L5", t: "International Higher Diploma, Level 5 Computing", s: "Buckinghamshire New University · 2025" },
  { i: "L3", t: "Level 3 Diploma in Information Technology", s: "ESOFT Metro Campus · 2024" },
  { i: "ISO", t: "5S, Lean Manufacturing, ISO standards, Health & Safety", s: "Workplace training · VarioSystems" },
];

/** Client quotes: hidden (null) until the owner supplies real ones. */
export const trust = gated({
  quotes: [1, 2, 3].map(() => ({
    q: "[CLIENT QUOTE: two or three sentences about working with you]",
    n: "[NAME]",
    r: "[ROLE, COMPANY]",
    i: "?",
  })),
});

export const contact = {
  lead: "Open to remote full-stack roles and enterprise projects: .NET, Blazor, SAP integration and legacy migration.",
  callSubject: "20-min call",
};
