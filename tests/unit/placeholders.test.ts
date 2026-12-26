import { describe, it, expect } from "vitest";
import * as portfolio from "@/data/portfolio";
import * as caseStudy from "@/data/case-study";

/** "[" followed by uppercase text, e.g. "[INSTALLS]", "[CLIENT QUOTE: ...", "[OWNER: ...". */
const PLACEHOLDER = /\[[A-Z]{2,}/;

function strings(value: unknown, path: string, out: [string, string][]) {
  if (typeof value === "string") out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}

describe("no placeholder text ships", () => {
  // Every data export is what the pages render. Flag-gated content is null while hidden,
  // so switching `showTrust` on before the owner fills it in makes this test fail.
  for (const [name, mod] of Object.entries({ portfolio, caseStudy })) {
    it(`data/${name} has no [UPPERCASE placeholder] strings`, () => {
      const hits = strings(mod, name, []).filter(([, s]) => PLACEHOLDER.test(s));
      expect(hits).toEqual([]);
    });
  }

  it("the detector catches the known placeholder shapes", () => {
    for (const s of ["[INSTALLS]", "[ORDERS CHECKED]", "[MERCHANT QUOTE]", "[OWNER: name the four layers here]"]) {
      expect(PLACEHOLDER.test(s), s).toBe(true);
    }
    expect(PLACEHOLDER.test("< 5 ms")).toBe(false);
  });
});
