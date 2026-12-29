import type { Metadata } from "next";
import { cvPath, flags, siteUrl } from "@/data/site-config";
import {
  personalInfo,
  links,
  chapters,
  paletteLinks,
  hero,
  cube,
  orderLimits,
  checkoutDemo,
  ledgerLite,
  toolbelt,
  jobKiri,
  apGuard,
  stages,
  marquee,
  origin,
  story,
  infra,
  repos,
  githubData,
  layers,
  services,
  trust,
  education,
  contact,
} from "@/data/portfolio";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { CommandPalette } from "@/components/site/command-palette";
import { CheckoutDemo } from "@/components/site/checkout-demo";
import { OssGallery } from "@/components/site/oss-gallery";
import { Effects } from "@/components/site/effects";
import { JsonLd, SpeculationRules } from "@/components/site/head-extras";

const title = `${personalInfo.name} — Senior full-stack engineer`;
const description =
  "Enterprise .NET and Blazor by day; by night, five live products of my own, self-hosted: Order Limits (Shopify), LedgerLite (AI finance), Toolbelt Money (AI-agent YouTube), JobKiri (job board) and AP Guard (supplier credit limits for Xero).";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", images: [{ url: "/og/home.png", width: 1200, height: 630, alt: title }] },
  twitter: { title, description, images: ["/og/home.png"] },
};

const cubeFaces = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)"];
const cubeRanges = ["contain 0% contain 28%", "contain 24% contain 52%", "contain 48% contain 76%", "contain 72% contain 100%"];
const stageTops = ["96px", "120px", "144px", "168px"];
const stageBgs = ["var(--s1)", "var(--s2)", "var(--s2)", "var(--s3)"];

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  description: personalInfo.description,
  email: `mailto:${personalInfo.email}`,
  url: siteUrl,
  image: `${siteUrl}/img/portrait-640.webp`,
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  sameAs: [personalInfo.social.github, personalInfo.social.linkedin],
  knowsAbout: ["C#", ".NET", "Blazor", "React", "Next.js", "Shopify Functions", "SAP integration", "PostgreSQL", "Docker"],
};

function Scr({ text }: { text: string }) {
  return (
    <>
      <span className="vh">{text}</span>
      <span aria-hidden="true" data-scr>
        {text}
      </span>
    </>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={person} />
      <SpeculationRules />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="site">
        <div className="pbar" aria-hidden="true" />
        <header className="topnav">
          <a href="#intro" className="brand">
            <span className="logo" aria-hidden="true">
              KS
            </span>
            {personalInfo.name}
          </a>
          <nav aria-label="Chapters" className="navlinks">
            {chapters.slice(0, -1).map((c) => (
              <a key={c.href} className="chap" href={c.href}>
                {c.n} {c.label}
              </a>
            ))}
            <a className="cta-link" href="#contact">
              08 Contact →
            </a>
            <span className="navtools">
              <ThemeToggle />
              <CommandPalette items={paletteLinks} email={personalInfo.email} cvHref={flags.showCv ? cvPath : null} />
            </span>
          </nav>
        </header>

        <main id="main" tabIndex={-1}>
          {/* Hero */}
          <section id="intro" className="intro hx" aria-label="Introduction">
            <div aria-hidden="true" className="intro-blk-a pxa" />
            <div aria-hidden="true" className="intro-blk-b pxb" />
            <div className="intro-card">
              <div className="intro-text">
                <p className="badge">{hero.badge}</p>
                <h1 className="rv">
                  Krisantha
                  <br />
                  Sarma<span className="ac">.</span>
                </h1>
                <p className="lead rv">{hero.lead}</p>
                <p className="lead2 rv">
                  <span className="ac" style={{ fontWeight: 600 }}>
                    {hero.liveCount}
                  </span>{" "}
                  — {hero.liveText}
                </p>
                <div className="cta-row">
                  {flags.showCv && (
                    <a className="btn btn-ac btn-lg mag" href={cvPath}>
                      Download CV
                    </a>
                  )}
                  <a className="btn btn-line btn-lg mag" href="#built">
                    My work
                  </a>
                </div>
                <p className="avail">
                  <span className="dot-ok blink" aria-hidden="true" />
                  {hero.availability}
                </p>
              </div>
              <div className="intro-photo">
                <picture>
                  <source type="image/avif" srcSet="/img/portrait-640.avif 640w, /img/portrait-1280.avif 1280w" sizes="(max-width: 960px) 100vw, 560px" />
                  <source type="image/webp" srcSet="/img/portrait-640.webp 640w, /img/portrait-1280.webp 1280w" sizes="(max-width: 960px) 100vw, 560px" />
                  <img
                    className="pxs"
                    src="/img/portrait-640.webp"
                    alt="Portrait of Krisantha Sarma"
                    width={640}
                    height={640}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                  />
                </picture>
                <div aria-hidden="true" className="intro-shade" />
                <svg aria-hidden="true" className="intro-lines pxl" viewBox="0 0 400 400" preserveAspectRatio="none">
                  <path className="flow" d="M40 60 L360 40 L120 360 Z" fill="none" stroke="var(--tx)" strokeOpacity="0.55" strokeWidth="1" />
                  <path d="M90 300 L340 180 L230 380 Z" fill="none" stroke="var(--tx)" strokeOpacity="0.35" strokeWidth="1" />
                  <path d="M200 20 L380 300" fill="none" stroke="var(--ac)" strokeWidth="1.5" />
                </svg>
                <div className="deploy float tdark" aria-hidden="true">
                  <div className="deploy-h">deploy.sh</div>
                  <div className="deploy-b">
                    {hero.deploy.map((d, i) => (
                      <span key={d.t} className="ln" style={{ animationDelay: `${0.3 + i * 0.6}s` }}>
                        {d.t} <span style={{ color: "var(--ok)" }}>{d.ok}</span>
                      </span>
                    ))}
                    <span className="ln ac" style={{ animationDelay: "1.5s" }}>
                      ✓ live
                    </span>
                  </div>
                </div>
                <div aria-hidden="true" className="scroll-cue">
                  <span className="blink" />
                </div>
              </div>
            </div>
          </section>

          {/* By the numbers (cube) */}
          <section id="numbers" aria-labelledby="numbers-h" className="cubetl">
            <div className="cubepin">
              <div aria-hidden="true" className="glowy" style={{ top: "50%", marginTop: -450, opacity: 0.6 }} />
              <div className="cube-copy">
                <p className="kick">By the numbers</p>
                <h2 id="numbers-h" className="h2-cube">
                  The short version,
                  <br />
                  <span className="ac">four sides.</span>
                </h2>
                <ol className="cube-list">
                  {cube.map((c, i) => (
                    <li key={c.n} className="lit" style={{ animationRange: cubeRanges[i] }}>
                      <b>{c.v}</b>
                      <span>{c.l}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="cube-stage" aria-hidden="true">
                <div className="ring" />
                <div className="ring2" />
                <div className="cubesc">
                  <div className="spin">
                    {cube.map((c, i) => (
                      <div key={c.n} className={`face ${c.tone}`} style={{ transform: `${cubeFaces[i]} translateZ(140px)` }}>
                        <span className="face-n">{c.n}</span>
                        <span>
                          <span className="face-v">{c.v}</span>
                          <span className="face-l">{c.l}</span>
                        </span>
                      </div>
                    ))}
                    <div style={{ position: "absolute", inset: 0, background: "var(--ac)", transform: "rotateX(90deg) translateZ(140px)" }} />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "var(--bg)",
                        border: "1px solid var(--line)",
                        transform: "rotateX(-90deg) translateZ(140px)",
                      }}
                    />
                  </div>
                </div>
                <div className="cube-shadow" />
              </div>
            </div>
          </section>

          <div aria-hidden="true" className="driftband">
            <div className="drift">BUILD · SHIP · RUN · BUILD · SHIP · RUN ·</div>
            <div className="driftr">LIVE WORK · LIVE WORK · LIVE WORK ·</div>
          </div>

          {/* 01 Live work */}
          <section id="built" className="sec" aria-labelledby="built-h">
            <p className="kick">
              <Scr text="01 / Live work" />
            </p>
            <h2 id="built-h" className="h2-xl">
              <span className="fill">Things I built.</span>
              <br />
              <span className="muted">Live. Click around.</span>
            </h2>
            <p className="sec-lead">Five products of my own, live today and running on my own server. Every link below opens the real thing.</p>

            <div className="products">
              {/* Order Limits */}
              <article className="product" aria-labelledby="ol-h">
                <div className="product-vis tilt">
                  <div aria-hidden="true" className="blk pv2" style={{ left: -40, top: -40, width: "45%", height: "60%" }} />
                  <div className="win hov vt-order-limits" aria-hidden="true">
                    <div className="win-bar">
                      <i />
                      <i />
                      <i />
                      <span className="win-url">Shopify admin · Order Limits</span>
                    </div>
                    <div className="ol-body">
                      <div className="ol-side">
                        <span style={{ width: "80%" }} />
                        <span style={{ width: "60%", background: "var(--ac)" }} />
                        <span style={{ width: "70%" }} />
                        <span style={{ width: "50%" }} />
                      </div>
                      <div className="ol-main">
                        <p style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 600 }}>Order rules</p>
                        {orderLimits.rules.map((r) => (
                          <div key={r.label} className="rule">
                            <span>{r.label}</span>
                            <span className={`toggle${r.on ? " on" : ""}`}>
                              <span />
                            </span>
                          </div>
                        ))}
                        <div className="blocked">{orderLimits.blocked}</div>
                      </div>
                    </div>
                  </div>
                  <div className="edge-badge pv1">{orderLimits.badge}</div>
                </div>
                <div className="product-copy rv">
                  <p aria-hidden="true" className="outline-num pv1">
                    01
                  </p>
                  <p className="kick" style={{ marginTop: 20 }}>
                    {orderLimits.kicker}
                  </p>
                  <h3 id="ol-h">{orderLimits.name}</h3>
                  <p className="body">{orderLimits.body}</p>
                  <div className="tags">
                    {orderLimits.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="cta-row" style={{ marginTop: 0, gap: 12 }}>
                    <a className="btn btn-ac" href={links.orderLimits}>
                      Visit Order Limits ↗
                    </a>
                    <a className="btn btn-line" href={links.caseStudy}>
                      Read the case study →
                    </a>
                    <a className="btn btn-soft" href={links.shopifyListing}>
                      Shopify App Store ↗<span className="vh">: {links.shopifyListingName}</span>
                    </a>
                  </div>
                </div>
              </article>

              {/* Be the checkout */}
              <div className="demo rv">
                <div className="demo-copy">
                  <p className="kick">Try it yourself</p>
                  <h3>Be the checkout.</h3>
                  <p>Set a rule, change the quantity, and watch Order Limits decide, the same way it does inside a real store.</p>
                </div>
                <CheckoutDemo {...checkoutDemo} />
              </div>

              {/* LedgerLite */}
              <article className="product rev" aria-labelledby="ll-h">
                <div className="product-copy rv">
                  <p aria-hidden="true" className="outline-num pv1">
                    02
                  </p>
                  <p className="kick" style={{ marginTop: 20 }}>
                    {ledgerLite.kicker}
                  </p>
                  <h3 id="ll-h">{ledgerLite.name}</h3>
                  <p className="body">{ledgerLite.body}</p>
                  <div className="tags">
                    {ledgerLite.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a className="btn btn-ac" href={links.ledgerLite}>
                    Open LedgerLite ↗
                  </a>
                </div>
                <div className="product-vis tilt">
                  <div aria-hidden="true" className="blk pv2" style={{ right: -40, bottom: -40, width: "40%", height: "55%" }} />
                  <div className="win hov" aria-hidden="true">
                    <div className="ll-head">
                      <span style={{ fontWeight: 600 }}>LedgerLite</span>
                      <span className="mono" style={{ fontSize: 13, color: "var(--tx3)" }}>
                        sample data
                      </span>
                    </div>
                    <div className="ll-body">
                      <div className="ll-file">
                        <span className="ll-pdf">PDF</span>
                        <span>
                          <span style={{ display: "block", fontWeight: 600 }}>{ledgerLite.file}</span>
                          <span style={{ display: "block", marginTop: 3, fontSize: 12, color: "var(--ok)" }}>{ledgerLite.sorted}</span>
                        </span>
                      </div>
                      {ledgerLite.entries.map((e) => (
                        <div key={e.t} className="ll-row">
                          <span>{e.t}</span>
                          <span className="ll-cat">{e.cat}</span>
                          <span className={`ll-amt ${e.dir}`}>{e.a}</span>
                        </div>
                      ))}
                      <div className="bubble q">{ledgerLite.question}</div>
                      <div className="bubble a">{ledgerLite.answer}</div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Toolbelt Money */}
              <article className="product" aria-labelledby="tb-h">
                <div className="product-vis tilt">
                  <div aria-hidden="true" className="blk pv2" style={{ left: -40, bottom: -40, width: "35%", height: "50%" }} />
                  <div className="pipe-card hov" aria-hidden="true">
                    <p className="mono" style={{ margin: "0 0 20px", fontSize: 13, color: "var(--tx3)" }}>
                      pipeline · one video, start to finish
                    </p>
                    <div className="pipe">
                      {toolbelt.pipeline.map((p, i) => (
                        <div key={p.n} className="pipe-step seq" style={{ animationDelay: `${i}s` }}>
                          <p className="kick">{p.n}</p>
                          <p className="t">{p.t}</p>
                          <p className="d">{p.d}</p>
                        </div>
                      ))}
                    </div>
                    <div className="vid">
                      <span className="vid-thumb">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                      <span>
                        <span style={{ display: "block", fontWeight: 600 }}>{toolbelt.video.title}</span>
                        <span className="mono" style={{ display: "block", marginTop: 4, fontSize: 13, color: "var(--tx3)" }}>
                          {toolbelt.video.sub}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="product-copy rv">
                  <p aria-hidden="true" className="outline-num pv1">
                    03
                  </p>
                  <p className="kick" style={{ marginTop: 20 }}>
                    {toolbelt.kicker}
                  </p>
                  <h3 id="tb-h">{toolbelt.name}</h3>
                  <p className="body">{toolbelt.body}</p>
                  <div className="tags">
                    {toolbelt.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="cta-row" style={{ marginTop: 0, gap: 12 }}>
                    <a className="btn btn-ac" href={links.toolbeltYoutube}>
                      Watch on YouTube ↗
                    </a>
                    <a className="btn btn-line" href={links.toolbeltSite}>
                      Website ↗
                    </a>
                  </div>
                </div>
              </article>

              {/* JobKiri */}
              <article className="product" aria-labelledby="jk-h">
                <div className="product-vis tilt">
                  <div aria-hidden="true" className="blk pv2" style={{ right: -40, top: -40, width: "40%", height: "55%" }} />
                  <div className="win hov" aria-hidden="true">
                    <div className="win-bar">
                      <i />
                      <i />
                      <i />
                      <span className="win-url">jobs.royalda.com</span>
                    </div>
                    <div style={{ padding: 24 }}>
                      <p className="mono" style={{ margin: "0 0 16px", fontSize: 13, color: "var(--tx3)" }}>
                        {jobKiri.search}
                      </p>
                      {jobKiri.rows.map((r, i) => (
                        <div key={r.t} className="seq" style={{ animationDelay: `${i}s`, padding: "12px 0", borderTop: "1px solid var(--line)" }}>
                          <span style={{ display: "block", fontWeight: 600 }}>{r.t}</span>
                          <span className="mono" style={{ display: "block", marginTop: 4, fontSize: 12, color: "var(--tx3)" }}>
                            {r.m} · {r.s} ↗
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="product-copy rv">
                  <p aria-hidden="true" className="outline-num pv1">
                    04
                  </p>
                  <p className="kick" style={{ marginTop: 20 }}>
                    {jobKiri.kicker}
                  </p>
                  <h3 id="jk-h">{jobKiri.name}</h3>
                  <p className="body">{jobKiri.body}</p>
                  <div className="tags">
                    {jobKiri.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="cta-row" style={{ marginTop: 0, gap: 12 }}>
                    <a className="btn btn-ac" href={links.jobKiri}>
                      Browse jobs ↗
                    </a>
                  </div>
                </div>
              </article>

              {/* AP Guard */}
              <article className="product rev" aria-labelledby="ag-h">
                <div className="product-copy rv">
                  <p aria-hidden="true" className="outline-num pv1">
                    05
                  </p>
                  <p className="kick" style={{ marginTop: 20 }}>
                    {apGuard.kicker}
                  </p>
                  <h3 id="ag-h">{apGuard.name}</h3>
                  <p className="body">{apGuard.body}</p>
                  <div className="tags">
                    {apGuard.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="cta-row" style={{ marginTop: 0, gap: 12 }}>
                    <a className="btn btn-ac" href={links.apGuard}>
                      Visit AP Guard ↗
                    </a>
                    <a className="btn btn-line" href={links.apGuardDemo}>
                      Try the demo ↗
                    </a>
                  </div>
                </div>
                <div className="product-vis tilt">
                  <div aria-hidden="true" className="blk pv2" style={{ left: -40, bottom: -40, width: "40%", height: "55%" }} />
                  <div className="win hov" aria-hidden="true">
                    <div className="win-bar">
                      <i />
                      <i />
                      <i />
                      <span className="win-url">apguard-app.royalda.com</span>
                    </div>
                    <div className="ll-body">
                      <p className="mono" style={{ margin: 0, fontSize: 13, color: "var(--tx3)" }}>
                        {apGuard.heading} · sample data
                      </p>
                      {apGuard.rows.map((r) => (
                        <div key={r.t} className="ll-row">
                          <span>{r.t}</span>
                          <span className="ll-cat">{r.m}</span>
                          <span className={`ll-amt ${r.dir}`}>{r.left}</span>
                        </div>
                      ))}
                      <div className="bubble a">{apGuard.alert}</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* 02 Day job */}
          <section id="work" className="sec" style={{ paddingBottom: 160 }} aria-labelledby="work-h">
            <div className="work-head">
              <div>
                <p className="kick">02 / Day job · 2023 – now · under NDA</p>
                <h2 id="work-h" className="h2-lg rv" style={{ marginBottom: 0 }}>
                  Enterprise tools,
                  <br />
                  <span className="ac">told without secrets.</span>
                </h2>
              </div>
              <p className="muted" style={{ margin: 0, maxWidth: 360, fontSize: 17, lineHeight: 1.6 }}>
                No product names, no screens. What it achieved, stage by stage.
              </p>
            </div>
            <div className="stack">
              {stages.map((s, i) => (
                <article key={s.n} className="stk" style={{ ["--top" as string]: stageTops[i], background: stageBgs[i] }}>
                  <div className="stk-copy">
                    <p className="kick">{s.n}</p>
                    <h3>{s.title}</h3>
                    <p className="body">{s.body}</p>
                  </div>
                  {s.stat && (
                    <div className="stk-stat">
                      <p>{s.stat}</p>
                      <p>{s.statLabel}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <p className="note">Figures from internal delivery reports; details under NDA.</p>
          </section>

          <div aria-hidden="true" data-loop className="mqwrap">
            <div className="mq">
              {marquee.concat(marquee).map((m, i) => (
                <span key={i}>
                  {m}
                  <span className="ac">✦</span>
                </span>
              ))}
            </div>
          </div>

          {/* 03 Origin */}
          <section id="origin" className="sec" style={{ paddingTop: 160 }} aria-labelledby="origin-h">
            <p className="kick">03 / Origin</p>
            <h2 id="origin-h" className="h2-lg" style={{ marginBottom: 0 }}>
              <span className="fill">From a call centre</span>
              <br />
              <span className="muted">to the systems behind it.</span>
            </h2>
            <div className="timeline">
              <div className="tl-track" />
              <div className="tl" />
              <ol className="tl-items">
                {origin.map((o) => (
                  <li key={o.year} className="tl-item rv">
                    <span className="tl-dot" aria-hidden="true" />
                    <p className="tl-year">{o.year}</p>
                    <div style={{ flex: "1 1 420px", minWidth: 0 }}>
                      <h3>{o.title}</h3>
                      <p className="body">{o.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 04 How I build */}
          <section id="story" className="sec" style={{ paddingBottom: 40 }} aria-labelledby="story-h">
            <p className="kick">04 / How I build</p>
            <h2 id="story-h" className="h2-md rv">
              Order Limits,
              <br />
              <span className="ac">idea to first install.</span>
            </h2>
            <div className="story">
              <div className="story-line" />
              <div className="draw" />
              <ol className="story-grid">
                {story.map((s) => (
                  <li key={s.t} className="rv">
                    <span className="story-dot" aria-hidden="true" />
                    <p className="story-d">{"d" in s ? s.d : ""}</p>
                    <p className="story-t">{s.t}</p>
                    <p className="story-b">{s.b}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 05 Infra */}
          <section id="infra" className="sec" style={{ paddingBlock: 160 }} aria-labelledby="infra-h">
            <p className="kick">
              <Scr text="05 / Infrastructure" />
            </p>
            <h2 id="infra-h" className="h2-lg rv">
              One server.
              <br />
              <span className="ac">Everything on it, mine to run.</span>
            </h2>
            <p className="sec-lead" style={{ maxWidth: 620 }}>
              I host everything above myself: one server, with security, monitoring and backups set up by me.
            </p>
            <div className="infra tilt">
              <div className="infra-flow">
                <div className="inode">
                  <p className="k">edge</p>
                  <p className="t">Cloudflare</p>
                </div>
                <svg aria-hidden="true" width="60" height="12" viewBox="0 0 60 12">
                  <path className="flow" d="M0 6 H60" stroke="var(--ac)" strokeWidth="2" />
                </svg>
                <div className="inode">
                  <p className="k">proxy + TLS</p>
                  <p className="t">Caddy</p>
                </div>
                <svg aria-hidden="true" width="60" height="12" viewBox="0 0 60 12">
                  <path className="flow" d="M0 6 H60" stroke="var(--ac)" strokeWidth="2" />
                </svg>
                <div className="iapps">
                  <p className="kick" style={{ marginBottom: 12 }}>
                    apps · docker
                  </p>
                  <div>
                    {infra.apps.map((a) => (
                      <span key={a} className="chip">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="icards">
                {infra.cards.map((c) => (
                  <div key={c.k} className="icard">
                    <p className="k">{c.k}</p>
                    <p className="t">{c.t}</p>
                    <p className="d">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 06 Open source */}
          <OssGallery repos={repos} asOf={githubData.asOf} publicRepos={githubData.publicRepos} />

          {/* 07 Toolkit */}
          <section id="toolkit" className="sec" aria-labelledby="toolkit-h">
            <p className="kick">07 / Toolkit</p>
            <h2 id="toolkit-h" className="h2-lg rv" style={{ marginBottom: 56, fontSize: "clamp(44px, 6vw, 88px)" }}>
              Every layer, <span className="ac">front to server.</span>
            </h2>
            <div className="grid-cards">
              {layers.map((l) => (
                <div key={l.name} className="lcard rv">
                  <p className="kick">{l.name}</p>
                  <div>
                    {l.items.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Trust (flag-gated, off until real content exists) */}
          {trust && (
            <section id="trust" className="sec" style={{ paddingBottom: 40 }} aria-labelledby="trust-h">
              <p className="kick">Kind words</p>
              <h2 id="trust-h" className="h2-md rv" style={{ marginBottom: 48 }}>
                What people <span className="ac">say.</span>
              </h2>
              <div className="grid-cards">
                {trust.quotes.map((q, i) => (
                  <figure key={i} className="quote rv">
                    <span aria-hidden="true" className="ac" style={{ fontSize: 64, lineHeight: 0.6, fontWeight: 800 }}>
                      “
                    </span>
                    <blockquote>{q.q}</blockquote>
                    <figcaption style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span className="sv-icon" style={{ width: 44, height: 44, borderRadius: "50%" }}>
                        {q.i}
                      </span>
                      <span>
                        <span style={{ display: "block", fontWeight: 600 }}>{q.n}</span>
                        <span style={{ display: "block", fontSize: 13, color: "var(--tx3)" }}>{q.r}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Education (real, always shown) */}
          <section id="education" className="sec" style={{ paddingBottom: 40 }} aria-labelledby="edu-h">
            <p className="kick">Education</p>
            <h2 id="edu-h" className="h2-md rv" style={{ marginBottom: 48 }}>
              Still <span className="ac">learning.</span>
            </h2>
            <div className="certs rv">
              {education.map((c) => (
                <div key={c.t} className="cert">
                  <span className={`sv-icon${"primary" in c && c.primary ? " primary" : ""}`} style={{ width: 40, height: 40 }}>
                    {c.i}
                  </span>
                  <span>
                    <span style={{ display: "block", fontWeight: 600, fontSize: 15 }}>{c.t}</span>
                    <span style={{ display: "block", fontSize: 13, color: "var(--tx3)" }}>{c.s}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 08 Contact */}
          <section id="contact" className="contact" aria-labelledby="contact-h">
            <div aria-hidden="true" className="glowy" style={{ top: 120, opacity: 0.5 }} />
            <p className="kick">
              <Scr text="08 / Next chapter" />
            </p>
            <h2 id="contact-h" className="h2-hero">
              <span className="fill">Let&apos;s build</span>
              <br />
              <span className="ac">the next one.</span>
            </h2>
            <p className="contact-lead">{contact.lead}</p>
            <div className="contact-btns">
              <a className="btn btn-ac mail-btn" href={`mailto:${personalInfo.email}`}>
                {personalInfo.email}
              </a>
              <a className="btn btn-acline" href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(contact.callSubject)}`}>
                Book a 20-min call
              </a>
              {flags.showCv && (
                <a className="btn btn-soft" href={cvPath}>
                  Download CV
                </a>
              )}
              <a className="btn btn-soft" href={personalInfo.social.github}>
                GitHub
              </a>
              <a className="btn btn-soft" href={personalInfo.social.linkedin}>
                LinkedIn
              </a>
            </div>
            <div className="services">
              <p className="mono muted" style={{ margin: "0 0 16px", fontSize: 13 }}>
                What I can take on
              </p>
              <ul aria-label="Services">
                {services.map((s) => (
                  <li key={s.t} title={s.d}>
                    <span aria-hidden="true" className={`sv-icon${s.primary ? " primary" : ""}`}>
                      {s.icon}
                    </span>
                    {s.t}
                  </li>
                ))}
              </ul>
            </div>
            <footer className="foot">
              <span>© 2026 {personalInfo.name}</span>
              <span>Self-hosted · built with Next.js</span>
              <a href="#intro">Back to top ↑</a>
            </footer>
          </section>
        </main>
      </div>
      <Effects />
    </>
  );
}
