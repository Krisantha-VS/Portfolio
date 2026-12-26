"use client";

import { useRef } from "react";

export type Repo = { n: string; tag: string; name: string; body: string; href: string; pushedAt?: string };

const fmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

/**
 * Horizontal gallery. With scroll-driven animation support the track slides as the page
 * scrolls (pinned section); otherwise it is a normal horizontal scroller. Either way the
 * Previous/Next buttons and keyboard focus bring a card into view, so nothing is drag-only.
 */
export function OssGallery({ repos, asOf, publicRepos }: { repos: Repo[]; asOf: string; publicRepos: number }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];
  const smooth = (): ScrollBehavior =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const scrollDriven = () => {
    const t = track.current;
    return !!t && getComputedStyle(t).animationName !== "none" && t.scrollWidth <= t.clientWidth + 1;
  };

  const current = () => {
    const t = track.current;
    if (!t) return 0;
    const left = t.parentElement!.getBoundingClientRect().left + parseFloat(getComputedStyle(t.parentElement!).paddingLeft);
    const i = cards().findIndex((c) => c.getBoundingClientRect().left >= left - 12);
    return i < 0 ? cards().length - 1 : i;
  };

  const goTo = (i: number) => {
    const t = track.current;
    const s = sec.current;
    const list = cards();
    if (!t || !s || !list.length) return;
    const idx = Math.max(0, Math.min(list.length - 1, i));
    const offset = list[idx].getBoundingClientRect().left - t.getBoundingClientRect().left;
    if (scrollDriven()) {
      const maxShift = t.scrollWidth - window.innerWidth * 0.9;
      const p = maxShift > 0 ? Math.min(1, offset / maxShift) : 0;
      const top = s.getBoundingClientRect().top + window.scrollY;
      const range = s.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + p * range, behavior: smooth() });
    } else {
      t.scrollTo({ left: offset, behavior: smooth() });
    }
  };

  return (
    <section id="oss" ref={sec} className="gal" aria-labelledby="oss-h">
      <div className="galpin">
        <div className="gal-head">
          <div>
            <p className="kick">06 / Open source and experiments</p>
            <h2 id="oss-h">
              Small tools, <span className="ac">given away.</span>
            </h2>
          </div>
          <div className="gal-ctl">
            <button type="button" className="btnx" aria-label="Previous repository" onClick={() => goTo(current() - 1)}>
              ←
            </button>
            <button type="button" className="btnx" aria-label="Next repository" onClick={() => goTo(current() + 1)}>
              →
            </button>
          </div>
        </div>
        <ul
          className="track"
          ref={track}
          aria-label="Open-source repositories"
          onFocus={(e) => {
            if (!scrollDriven()) return;
            const li = (e.target as HTMLElement).closest("li");
            const i = li ? cards().indexOf(li) : -1;
            if (i >= 0) goTo(i);
          }}
        >
          {repos.map((r) => (
            <li key={r.href}>
              <a className="repo" href={r.href}>
                <span className="repo-top">
                  <span>{r.tag}</span>
                  <span style={{ color: "var(--tx3)" }}>{r.n}</span>
                </span>
                <span>
                  <span className="repo-name">{r.name}</span>
                  <span className="repo-body">{r.body}</span>
                  <span className="repo-meta">
                    <span>View on GitHub ↗</span>
                    {r.pushedAt && <span className="mono">last push {fmt.format(new Date(r.pushedAt))}</span>}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="asof">
          GitHub data as of <time dateTime={asOf}>{asOf}</time> · {publicRepos} public repositories
        </p>
      </div>
    </section>
  );
}
