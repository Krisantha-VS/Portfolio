import { describe, it, expect } from "vitest";
import { apps, categories, statusConfig } from "@/data/apps";
import { isWellFormedUrl, internalPathExists } from "./helpers";

const urlFields = ["demoUrl", "sourceUrl", "docsUrl"] as const;

describe("data/apps.ts", () => {
  it("has apps", () => {
    expect(apps.length).toBeGreaterThan(0);
  });

  it("has unique, url-safe slugs", () => {
    const slugs = apps.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has required non-empty fields on every app", () => {
    for (const a of apps) {
      for (const f of ["slug", "name", "tagline", "description", "icon", "gradient"] as const) {
        expect(a[f], `${a.slug}.${f}`).toBeTruthy();
      }
      expect(a.tech.length, `${a.slug}.tech`).toBeGreaterThan(0);
      expect(a.features.length, `${a.slug}.features`).toBeGreaterThan(0);
    }
  });

  it("uses only known categories and statuses", () => {
    const cats = categories.map((c) => c.key).filter((k) => k !== "all");
    for (const a of apps) {
      expect(cats, `${a.slug} category`).toContain(a.category);
      expect(Object.keys(statusConfig), `${a.slug} status`).toContain(a.status);
    }
  });

  it("lists 'all' plus unique categories", () => {
    const keys = categories.map((c) => c.key);
    expect(keys[0]).toBe("all");
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("has exactly one featured app", () => {
    expect(apps.filter((a) => a.featured)).toHaveLength(1);
  });

  it("has well-formed external URLs and resolvable internal links", () => {
    for (const a of apps) {
      for (const f of urlFields) {
        const v = a[f];
        if (!v) continue;
        if (v.startsWith("/")) {
          expect(internalPathExists(v), `${a.slug}.${f} -> ${v} must exist in app/ or public/`).toBe(true);
        } else {
          expect(isWellFormedUrl(v), `${a.slug}.${f} = ${v}`).toBe(true);
        }
      }
    }
  });

  it("does not link to the unbuilt blazor-demo route", () => {
    for (const a of apps) {
      for (const f of urlFields) expect(a[f] ?? "").not.toContain("/apps/blazor-demo");
    }
  });
});
