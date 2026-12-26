import { gated } from "./site-config";
import { links } from "./portfolio";

export const orderLimitsCase = {
  slug: "order-limits",
  kicker: "Case study · Shopify app",
  title: "Order Limits",
  titleAccent: "by Royalda",
  summary: "Case packs and order limits Shopify can't enforce on its own, checked at checkout in under 5 ms",
  published: "2026-12-26",
  meta: [
    { k: "Role", v: "Solo founder-engineer" },
    { k: "Timeline", v: "2026" },
    { k: "Stack", v: "React Router 7 · App Bridge · Prisma · Postgres · Shopify Functions (WASM)" },
    { k: "Status", v: "Live, first merchant live Dec 2026" },
  ],
  problem: [
    "Wholesale merchants sell in case packs and need minimum and maximum quantities per order.",
    "Native Shopify can’t block a bad cart at checkout, so an order for 7 units of a 6-pack gets through.",
    "Someone then fixes every bad order by hand: emails, edits, refunds. That is time a merchant doesn’t get back.",
  ],
  constraints: [
    { n: "01", t: "Inside the checkout sandbox", d: "The rule runs as WebAssembly under Shopify’s strict instruction and time limits. No network, no heavy libraries." },
    { n: "02", t: "Never block a valid sale", d: "A rule bug costs a merchant real revenue, so every failure has to fail open and let the order through." },
    { n: "03", t: "App Store review rules", d: "Scopes, billing and checkout behaviour all have to pass Shopify’s review before any merchant can install." },
    { n: "04", t: "One person, self-hosted", d: "I build, run and support it alone, on my own server. Anything fragile or manual will eventually page me." },
  ],
  decisions: [
    {
      n: "01",
      t: "Shopify Functions, not a script tag or theme JS",
      why: "The check runs on Shopify’s side at checkout, so it is enforced server-side and can’t be bypassed by a buyer, a custom theme or an API order.",
      off: "I work inside strict sandbox limits and a slower dev loop than plain JavaScript.",
      todo: null as string | null,
    },
    {
      n: "02",
      t: "A four-layer fail-open design",
      why: "A broken rule must never block a sale. Each layer falls back to “allow”, so one failure can’t stop an order.",
      off: "In a rare failure, a bad cart slips through. I accept that over losing a valid sale.",
      todo: gated("[OWNER: name the four layers here]"),
    },
    {
      n: "03",
      t: "Rules stored as metafields",
      why: "The Function reads rules straight from the cart context, with no network call. That keeps it fast and removes a whole class of timeouts.",
      off: "Postgres and the metafields must stay in sync, so the app owns a sync step and its failure cases.",
      todo: null as string | null,
    },
    {
      n: "04",
      t: "Self-hosted on my own VPS, not a PaaS",
      why: "Full control over cost, data and monitoring, with backups I have restore-tested.",
      off: "I am the on-call. Patching, uptime and recovery are all mine.",
      todo: null as string | null,
    },
  ],
  nodes: [
    { id: "admin", x: 10, y: 160, w: 180, step: "Step 1 of 5", label: "Merchant admin app", sub: "embedded · React Router 7", title: "Merchant admin app", body: "Where the merchant sets case packs and min/max per order, inside the Shopify admin through App Bridge." },
    { id: "db", x: 230, y: 160, w: 180, step: "Step 2 of 5", label: "Prisma + Postgres", sub: "source of truth", title: "Prisma and Postgres", body: "Rules are saved here first, on a self-hosted Postgres, so the app always has an authoritative copy and a backup to restore from." },
    { id: "meta", x: 450, y: 160, w: 180, step: "Step 3 of 5", label: "Shopify metafields", sub: "rules, pre-computed", title: "Shopify metafields", body: "Saved rules are mirrored into metafields, so the Function can read them locally with no network call at checkout." },
    { id: "fn", x: 700, y: 60, w: 180, step: "Step 4 of 5", label: "Checkout validation", sub: "Function · WASM · <5 ms", title: "Checkout-validation Function", body: "A WebAssembly Shopify Function that reads the metafields and blocks an invalid cart server-side. Fail-open: if anything goes wrong, the sale goes through." },
    { id: "banner", x: 700, y: 260, w: 180, step: "Step 4 of 5", label: "Cart-banner extension", sub: "tells the buyer why", title: "Cart-banner extension", body: "A storefront extension that shows the buyer which rule applies, such as “sold in cases of 6”, before they hit a block." },
    { id: "buyer", x: 960, y: 160, w: 190, step: "Step 5 of 5", label: "Buyer checkout", sub: "where the cart is judged", title: "Buyer checkout", body: "The cart is checked here. A valid cart continues untouched; an invalid one is stopped with a clear message." },
  ],
  diagramAlt:
    "the merchant sets rules in the embedded admin app. The app saves them to Postgres through Prisma and syncs them to Shopify metafields. At checkout, the validation Function (WebAssembly) reads those metafields and blocks an invalid cart, while the cart-banner extension tells the buyer why. Both end at the buyer's checkout.",
  results: [
    { label: "Rule check at the edge", v: "< 5 ms", note: "Measured inside the Shopify Function." },
    { label: "Adoption", v: "First merchant live — Dec 2026", note: "A real store, real checkouts." },
    { label: "Shopify App Store", v: "Listed", note: links.shopifyListingName, href: links.shopifyListing },
  ] as { label: string; v: string; note: string; href?: string }[],
  merchantQuote: gated({ q: "[MERCHANT QUOTE]", by: "[NAME, STORE]" }),
  lessons: [
    { k: "Next", t: "Add rule templates and a bulk editor, so a merchant with hundreds of products doesn’t set rules one by one." },
    { k: "Lesson", t: "Fail-open is a product decision, not just an engineering one. Deciding what “safe” means for the merchant came before any code." },
    { k: "Lesson", t: "Keep the hot path tiny. Everything the Function needs is pre-computed in metafields, so checkout stays fast." },
  ],
  teaser: {
    kicker: "Personal finance · AI",
    name: "LedgerLite",
    body: "Upload a bank statement, let AI sort it, then chat with your real numbers.",
    href: links.ledgerLite,
  },
};
