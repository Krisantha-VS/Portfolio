import { describe, it, expect } from "vitest";
import {
  personalInfo,
  experience,
  projects,
  services,
  stats,
  workProcess,
  faqs,
  outcomes,
  skills,
  education,
} from "@/data/portfolio";
import { isWellFormedUrl, internalPathExists } from "./helpers";

describe("data/portfolio.ts", () => {
  it("personalInfo has contact details and valid social URLs", () => {
    for (const f of ["name", "title", "email", "phone", "location"] as const) {
      expect(personalInfo[f], f).toBeTruthy();
    }
    expect(personalInfo.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(isWellFormedUrl(personalInfo.social.github)).toBe(true);
    expect(isWellFormedUrl(personalInfo.social.linkedin)).toBe(true);
  });

  it("experience entries are complete", () => {
    expect(experience.length).toBeGreaterThan(0);
    for (const e of experience) {
      for (const f of ["title", "company", "period"] as const) expect(e[f], `${e.title}.${f}`).toBeTruthy();
    }
  });

  it("education entries are complete", () => {
    expect(education.length).toBeGreaterThan(0);
    for (const e of education) {
      for (const f of ["degree", "institution", "period"] as const) expect(e[f], `${e.degree}.${f}`).toBeTruthy();
    }
  });

  describe("projects", () => {
    it("have unique titles and required fields", () => {
      const titles = projects.map((p) => p.title);
      expect(new Set(titles).size).toBe(titles.length);
      for (const p of projects) {
        expect(p.title).toBeTruthy();
        expect(p.description, `${p.title}.description`).toBeTruthy();
        expect(p.period, `${p.title}.period`).toBeTruthy();
        expect(p.technologies.length, `${p.title}.technologies`).toBeGreaterThan(0);
        expect(["Enterprise", "Freelance", "Open Source"]).toContain(p.category);
      }
    });

    it("have well-formed links (when present)", () => {
      for (const p of projects) {
        if (!p.link) continue;
        const ok = p.link.startsWith("/") ? internalPathExists(p.link) : isWellFormedUrl(p.link);
        expect(ok, `${p.title} link ${p.link}`).toBe(true);
      }
    });

    it("do not link to the unbuilt blazor-demo route", () => {
      for (const p of projects) expect(p.link ?? "").not.toContain("/apps/blazor-demo");
    });

    it("confidential projects expose no link", () => {
      for (const p of projects.filter((x) => x.confidential)) expect(p.link, p.title).toBeUndefined();
    });
  });

  it("services have unique titles, content and pricing", () => {
    const titles = services.map((s) => s.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const s of services) {
      expect(s.title).toBeTruthy();
      expect(s.description).toBeTruthy();
      expect(s.icon).toBeTruthy();
      expect(s.features.length).toBeGreaterThan(0);
      expect(s.pricing.hourly).toMatch(/\$\d/);
    }
  });

  it("stats have label, value and icon", () => {
    expect(stats.length).toBeGreaterThan(0);
    for (const s of stats) {
      expect(s.label && s.value && s.icon).toBeTruthy();
    }
  });

  it("work process steps are numbered consecutively from 1", () => {
    expect(workProcess.map((w) => w.step)).toEqual(workProcess.map((_, i) => i + 1));
    for (const w of workProcess) expect(w.title && w.description).toBeTruthy();
  });

  it("faqs have unique questions and answers", () => {
    const qs = faqs.map((f) => f.question);
    expect(new Set(qs).size).toBe(qs.length);
    for (const f of faqs) expect(f.answer).toBeTruthy();
  });

  it("outcomes have metric and label", () => {
    for (const o of outcomes) expect(o.metric && o.label).toBeTruthy();
  });

  it("skills are non-empty string lists", () => {
    for (const [group, list] of Object.entries(skills)) {
      expect(Array.isArray(list), group).toBe(true);
      expect((list as string[]).length, group).toBeGreaterThan(0);
    }
  });

  it("CV file referenced by the site exists in public/", () => {
    expect(internalPathExists("/Krisantha_Sarma_CV.pdf")).toBe(true);
  });
});
