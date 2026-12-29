import { describe, it, expect } from "vitest";
import {
  personalInfo,
  links,
  chapters,
  paletteLinks,
  cube,
  stages,
  origin,
  story,
  repos,
  githubData,
  layers,
  services,
  trust,
  checkoutDemo,
  hero,
  jobKiri,
  apGuard,
  infra,
  education,
  orderLimits,
  ledgerLite,
  toolbelt,
} from "@/data/portfolio";
import { orderLimitsCase } from "@/data/case-study";
import { flags, cvPath } from "@/data/site-config";
import { isWellFormedUrl, internalPathExists } from "./helpers";

const homeSectionIds = ["intro", "numbers", "built", "work", "origin", "story", "infra", "oss", "toolkit", "contact"];

describe("data/portfolio.ts", () => {
  it("personalInfo has contact details and valid social URLs", () => {
    for (const f of ["name", "title", "email", "location"] as const) expect(personalInfo[f], f).toBeTruthy();
    expect(personalInfo.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    for (const u of Object.values(personalInfo.social)) expect(isWellFormedUrl(u), u).toBe(true);
  });

  it("product links point at the verified live URLs", () => {
    expect(links.ledgerLite).toBe("https://ledger-lite.royalda.com");
    expect(links.orderLimits).toBe("https://guard.royalda.com");
    expect(links.shopifyListing).toBe("https://apps.shopify.com/partners/royalda");
    expect(links.shopifyListingName).toBe("Royalda: Order Limits & PO Box");
    expect(internalPathExists(links.caseStudy)).toBe(true);
  });

  it("chapter and palette anchors target known home sections", () => {
    for (const c of [...chapters, ...paletteLinks]) {
      if (c.href.startsWith("#")) expect(homeSectionIds, c.href).toContain(c.href.slice(1));
      else expect(internalPathExists(c.href), c.href).toBe(true);
    }
    expect(chapters.map((c) => c.n)).toEqual(chapters.map((_, i) => String(i + 1).padStart(2, "0")));
  });

  it("cube has four sides with value and label", () => {
    expect(cube).toHaveLength(4);
    for (const c of cube) expect(c.v && c.l).toBeTruthy();
  });

  it("stages, origin, story and layers are complete", () => {
    expect(stages).toHaveLength(4);
    for (const s of stages) expect(s.title && s.body).toBeTruthy();
    for (const o of origin) expect(o.year).toMatch(/^\d{4}$/);
    expect(story.at(-1)).toMatchObject({ d: "Dec 2026" });
    for (const l of layers) expect(l.items.length).toBeGreaterThan(0);
    expect(services.length).toBeGreaterThan(0);
  });

  it("repos link to GitHub and carry build-time push dates", () => {
    expect(repos.length).toBeGreaterThan(1);
    for (const r of repos) expect(r.href).toMatch(/^https:\/\/github\.com\/Krisantha-VS(\/|$)/);
    for (const r of repos.filter((x) => x.repo)) expect(Number.isNaN(Date.parse(r.pushedAt ?? "")), r.repo).toBe(false);
  });

  it("generated GitHub data has an as-of date and a repo count", () => {
    expect(githubData.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(githubData.publicRepos).toBeGreaterThan(0);
  });

  it("checkout demo defaults are among the offered options", () => {
    expect(checkoutDemo.cases).toContain(checkoutDemo.initial.caseSize);
    expect(checkoutDemo.maxes).toContain(checkoutDemo.initial.max);
  });

  it("trust content is hidden while the flag is off", () => {
    expect(flags.showTrust).toBe(false);
    expect(trust).toBeNull();
    expect(orderLimitsCase.merchantQuote).toBeNull();
    expect(orderLimitsCase.decisions.every((d) => d.todo === null)).toBe(true);
  });

  it("CV file referenced by the site exists in public/ when CV buttons are shown", () => {
    if (flags.showCv) expect(internalPathExists(cvPath)).toBe(true);
  });
});

describe("project screenshots", () => {
  it("every showcase has frame and full-size images for desktop and phone", () => {
    for (const { shot } of [orderLimits, ledgerLite, toolbelt, jobKiri, apGuard]) {
      expect(shot.name && shot.url && shot.desktopAlt && shot.phoneAlt, shot.slug).toBeTruthy();
      for (const file of ["desktop", "desktop-full", "phone", "phone-full"]) {
        const path = `/img/projects/${shot.slug}-${file}.webp`;
        expect(internalPathExists(path), path).toBe(true);
      }
    }
  });
});

describe("data/case-study.ts", () => {
  it("keeps the verified claims", () => {
    const values = orderLimitsCase.results.map((r) => r.v);
    expect(values).toContain("< 5 ms");
    expect(values).toContain("First merchant live — Dec 2026");
  });

  it("architecture nodes are unique and complete", () => {
    const ids = orderLimitsCase.nodes.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const n of orderLimitsCase.nodes) expect(n.label && n.title && n.body).toBeTruthy();
  });

  it("external links are well formed", () => {
    for (const r of orderLimitsCase.results) if (r.href) expect(isWellFormedUrl(r.href)).toBe(true);
    expect(isWellFormedUrl(orderLimitsCase.teaser.href)).toBe(true);
  });
});

describe("T-127 content", () => {
  it("live product count agrees between hero and numbers", () => {
    const n = cube.find((c) => c.l === "Live products of my own")?.v;
    expect(n).toBe("5");
    expect(hero.liveCount.startsWith(`${n} `)).toBe(true);
  });

  it("JobKiri links to the public board", () => {
    expect(links.jobKiri).toBe("https://jobs.royalda.com");
    expect(jobKiri.rows.length).toBeGreaterThan(0);
  });

  it("AP Guard links to the site and demo and is labelled a free beta", () => {
    expect(links.apGuard).toBe("https://apguard.royalda.com");
    expect(links.apGuardDemo).toBe("https://apguard-app.royalda.com/demo");
    expect(apGuard.kicker).toContain("free beta");
    expect(apGuard.body).toContain("not affiliated");
    expect(apGuard.rows.length).toBeGreaterThan(0);
    expect(infra.apps).toContain(apGuard.name);
  });

  it("education is real content, shown without the trust flag", () => {
    expect(education.length).toBeGreaterThan(0);
    expect(education.some((e) => e.t.includes("B.Sc"))).toBe(true);
  });
});
