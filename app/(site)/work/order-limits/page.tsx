import type { Metadata } from "next";
import { cvPath, flags, siteUrl } from "@/data/site-config";
import { personalInfo, links } from "@/data/portfolio";
import { orderLimitsCase as cs } from "@/data/case-study";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { ArchDiagram } from "@/components/site/arch-diagram";
import { JsonLd } from "@/components/site/head-extras";

const title = "Order Limits by Royalda — case study";
const path = `/work/${cs.slug}`;

export const metadata: Metadata = {
  title,
  description: cs.summary,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: cs.summary, url: path, images: [{ url: "/og/order-limits.png", width: 1200, height: 630, alt: title }] },
  twitter: { title, description: cs.summary, images: ["/og/order-limits.png"] },
};

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description: cs.summary,
  datePublished: cs.published,
  url: `${siteUrl}${path}`,
  image: `${siteUrl}/og/order-limits.png`,
  author: { "@type": "Person", name: personalInfo.name, url: siteUrl },
  about: { "@type": "SoftwareApplication", name: "Order Limits by Royalda", applicationCategory: "BusinessApplication", url: links.orderLimits },
};

export default function OrderLimitsCaseStudy() {
  return (
    <>
      <JsonLd data={article} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="site">
        <div className="pbar" aria-hidden="true" />
        <header className="cs-head">
          <a href="/" className="back">
            ← Back to portfolio
          </a>
          <div className="navtools" style={{ gap: 12 }}>
            <a href="/" aria-label={`${personalInfo.name}, home`} className="logo" style={{ width: 36, height: 36, borderRadius: 0 }}>
              KS
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <section id="hero" className="cs-hero" aria-labelledby="t-hero">
            <div aria-hidden="true" className="cs-hero-bar" />
            <p className="kick" style={{ marginBottom: 24 }}>
              {cs.kicker}
            </p>
            <h1 id="t-hero" className="vt-order-limits">
              {cs.title}
              <br />
              <span className="ac">{cs.titleAccent}</span>
            </h1>
            <p className="cs-summary">{cs.summary}</p>
            <dl className="cs-meta">
              {cs.meta.map((m) => (
                <div key={m.k}>
                  <dt>{m.k}</dt>
                  <dd>{m.v}</dd>
                </div>
              ))}
            </dl>
            <div className="cta-row" style={{ marginTop: 48, gap: 12 }}>
              <a className="btn btn-ac" href={links.orderLimits} style={{ borderRadius: 0, padding: "0 24px" }}>
                Visit guard.royalda.com ↗
              </a>
              <a className="btn btn-line" href={links.shopifyListing} style={{ borderRadius: 0, padding: "0 24px" }}>
                {links.shopifyListingName} on Shopify ↗
              </a>
            </div>
          </section>

          <section id="problem" className="cs-sec cs-split" aria-labelledby="t-problem">
            <div>
              <p className="kick">01 / Problem</p>
              <h2 id="t-problem" className="h2-cs rv">
                A bad cart
                <br />
                <span className="ac">shouldn&apos;t reach checkout.</span>
              </h2>
            </div>
            <div>
              {cs.problem.map((p) => (
                <p key={p} className="pline rv">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section id="constraints" className="cs-sec" aria-labelledby="t-cons">
            <p className="kick">02 / Constraints</p>
            <h2 id="t-cons" className="h2-cs rv">
              Four rules I <span className="ac">couldn&apos;t bend.</span>
            </h2>
            <div className="grid-260">
              {cs.constraints.map((c) => (
                <div key={c.n} className="card rv">
                  <p className="kick" style={{ marginBottom: 16 }}>
                    {c.n}
                  </p>
                  <h3>{c.t}</h3>
                  <p className="d">{c.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="decisions" className="cs-sec" aria-labelledby="t-dec">
            <p className="kick">03 / Decisions</p>
            <h2 id="t-dec" className="h2-cs rv" style={{ marginBottom: 56 }}>
              What I chose, <span className="ac">and what it cost.</span>
            </h2>
            <ol className="decisions">
              {cs.decisions.map((d) => (
                <li key={d.n} className="decision rv">
                  <p aria-hidden="true" className="num">
                    {d.n}
                  </p>
                  <div>
                    <h3>{d.t}</h3>
                    <p>
                      <strong>WHY </strong>
                      {d.why}
                    </p>
                    <p>
                      <strong className="off">TRADE-OFF </strong>
                      {d.off}
                    </p>
                    {d.todo && (
                      <p style={{ marginTop: 16 }}>
                        <span className="ph" style={{ fontSize: 13 }}>
                          {d.todo}
                        </span>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="architecture" className="cs-sec" aria-labelledby="t-arch">
            <p className="kick">04 / Architecture</p>
            <h2 id="t-arch" className="h2-cs rv" style={{ marginBottom: 16 }}>
              From a rule in the admin <span className="ac">to a blocked cart.</span>
            </h2>
            <p className="muted" style={{ margin: "0 0 48px", maxWidth: 620, fontSize: 17, lineHeight: 1.6 }}>
              Hover over a node (or tap, or Tab to it) to read what it does.
            </p>
            <ArchDiagram nodes={cs.nodes} alt={cs.diagramAlt} />
          </section>

          <section id="results" className="cs-sec" aria-labelledby="t-res">
            <p className="kick">05 / Results</p>
            <h2 id="t-res" className="h2-cs rv">
              What it <span className="ac">delivered.</span>
            </h2>
            <div className="grid-280">
              {cs.results.map((r) => (
                <div key={r.label} className="card result rv">
                  <p className="label">{r.label}</p>
                  <p className="v">{r.v}</p>
                  <p className="note">
                    {r.href ? (
                      <a href={r.href} style={{ display: "inline-flex", minHeight: 24, alignItems: "center" }}>
                        {r.note} ↗
                      </a>
                    ) : (
                      r.note
                    )}
                  </p>
                </div>
              ))}
              {cs.merchantQuote && (
                <figure className="card rv" style={{ gridColumn: "1 / -1", margin: 0 }}>
                  <p className="kick" style={{ fontSize: 12, marginBottom: 12 }}>
                    Merchant quote
                  </p>
                  <blockquote style={{ margin: 0, fontSize: 22, lineHeight: 1.5 }}>{cs.merchantQuote.q}</blockquote>
                  <figcaption className="mono" style={{ marginTop: 12, fontSize: 12, color: "var(--tx3)" }}>
                    {cs.merchantQuote.by}
                  </figcaption>
                </figure>
              )}
            </div>
          </section>

          <section id="next" className="cs-sec" aria-labelledby="t-next">
            <p className="kick">06 / Lessons</p>
            <h2 id="t-next" className="h2-cs rv">
              What I&apos;d do <span className="ac">next.</span>
            </h2>
            <ul className="lessons">
              {cs.lessons.map((l) => (
                <li key={l.t} className="rv">
                  <span className="k">{l.k}</span>
                  <span className="t">{l.t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="teaser" className="cs-sec" style={{ paddingBottom: 48 }} aria-labelledby="t-tease">
            <h2 id="t-tease" className="kick" style={{ marginBottom: 20, fontWeight: 400 }}>
              Also live
            </h2>
            <a href={cs.teaser.href} className="teaser rv">
              <span style={{ flex: "1 1 360px", minWidth: 0 }}>
                <span className="mono" style={{ display: "block", fontSize: 12, color: "var(--tx3)" }}>
                  {cs.teaser.kicker}
                </span>
                <span style={{ display: "block", marginTop: 8, fontSize: "clamp(36px, 4.4vw, 60px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
                  {cs.teaser.name} ↗
                </span>
                <span className="muted" style={{ display: "block", marginTop: 10, maxWidth: 520, fontSize: 16, lineHeight: 1.6 }}>
                  {cs.teaser.body}
                </span>
              </span>
              <span aria-hidden="true" className="teaser-arrow">
                →
              </span>
            </a>
          </section>
        </main>

        <footer className="cs-foot">
          <h2 className="rv">
            Need something <span className="ac">like this built?</span>
          </h2>
          <p className="muted" style={{ margin: "0 auto 40px", maxWidth: 520, fontSize: 18, lineHeight: 1.6 }}>
            Open to remote full-stack roles and Shopify app work.
          </p>
          <div className="contact-btns">
            <a className="btn btn-ac mail-btn" href={`mailto:${personalInfo.email}`} style={{ borderRadius: 0 }}>
              Hire me
            </a>
            {flags.showCv && (
              <a className="btn btn-line" href={cvPath} style={{ borderRadius: 0, fontSize: 17 }}>
                Download CV
              </a>
            )}
          </div>
          <div className="foot" style={{ marginTop: 96, fontSize: 12 }}>
            <span>© 2026 {personalInfo.name}</span>
            <a href="/">← Back to portfolio</a>
          </div>
        </footer>
      </div>
    </>
  );
}
