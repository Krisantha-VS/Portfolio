import { test, expect } from "./fixtures";
import { personalInfo, chapters, links } from "../../data/portfolio";

const sections = ["intro", "numbers", "built", "work", "origin", "story", "infra", "oss", "toolkit", "contact"];
const PLACEHOLDER = /\[[A-Z]{2,}/;

test.describe("home", () => {
  test("renders one h1 and every section", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Krisantha");
    for (const id of sections) await expect(page.locator(`section#${id}`)).toBeAttached();
    await expect(page.locator("section#trust")).toHaveCount(0);
    for (const name of [/Things I built/, /Enterprise tools/, /From a call centre/, /Small tools/, /Let.s build/]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
    }
  });

  test("every in-page anchor resolves to an element", async ({ page }) => {
    await page.goto("/");
    const missing = await page.$$eval('a[href^="#"]', (as) =>
      as.map((a) => a.getAttribute("href")!).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))),
    );
    expect(missing).toEqual([]);
  });

  test("chapter nav link scrolls to its section", async ({ page }) => {
    await page.setViewportSize({ width: 1400, height: 900 });
    await page.goto("/");
    const c = chapters[2];
    await page.getByRole("navigation", { name: "Chapters" }).getByRole("link", { name: `${c.n} ${c.label}` }).click();
    await expect(page).toHaveURL(new RegExp(`${c.href}$`));
    await expect
      .poll(() => page.locator(c.href).evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
      .toBeLessThan(150);
  });

  test("skip link targets main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(page.locator("#main")).toBeAttached();
  });

  test("theme toggle switches the class and persists", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveClass(/\bdark\b/);
    await page.getByRole("button", { name: "Switch to light theme", exact: true }).click();
    await expect(html).toHaveClass(/\blight\b/);
    expect(await page.evaluate(() => localStorage.getItem("portfolio-theme"))).toBe("light");
    await page.reload();
    await expect(html).toHaveClass(/\blight\b/);
    await page.getByRole("button", { name: "Switch to dark theme", exact: true }).click();
    await expect(html).toHaveClass(/\bdark\b/);
  });

  test("quick menu opens, closes with Escape and restores focus", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Open quick menu" });
    const dialog = page.getByRole("dialog", { name: "Quick menu" });
    await trigger.focus();
    await trigger.press("Enter");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: /Live work/ })).toBeVisible();
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    // Focus trap: tabbing past the last item wraps inside the dialog.
    for (let i = 0; i < 20; i++) await page.keyboard.press("Tab");
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("Ctrl+K toggles the quick menu", async ({ page }) => {
    await page.goto("/");
    const dialog = page.getByRole("dialog", { name: "Quick menu" });
    await page.keyboard.press("Control+k");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("checkout demo verdict changes with quantity", async ({ page }) => {
    await page.goto("/");
    const verdict = page.getByTestId("verdict");
    await expect(verdict).toContainText("multiple of 6");
    await expect(verdict).toHaveAttribute("data-ok", "false");
    await page.getByRole("button", { name: "One less" }).click();
    await page.getByRole("button", { name: "One less" }).click();
    await expect(page.getByTestId("qty")).toHaveText("6");
    await expect(verdict).toContainText("Checkout allowed: 6 items, 1 case");
    await expect(verdict).toHaveAttribute("data-ok", "true");
    await page.getByRole("button", { name: "12", exact: true }).click();
    await expect(verdict).toContainText("multiple of 12");
  });

  test("open-source gallery is reachable with buttons", async ({ page }) => {
    await page.goto("/");
    const track = page.locator("#oss .track");
    await track.scrollIntoViewIfNeeded();
    const before = await track.evaluate((t) => t.scrollLeft);
    await page.getByRole("button", { name: "Next repository" }).click();
    await expect.poll(() => track.evaluate((t) => t.scrollLeft)).toBeGreaterThan(before);
    await page.getByRole("button", { name: "Previous repository" }).click();
    await expect.poll(() => track.evaluate((t) => t.scrollLeft)).toBeLessThanOrEqual(before + 1);
    await expect(page.locator("#oss .asof")).toContainText(/GitHub data as of \d{4}-\d{2}-\d{2}/);
  });

  test("links point at the live products and the case study", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Open LedgerLite ↗" })).toHaveAttribute("href", links.ledgerLite);
    await expect(page.getByRole("link", { name: "Visit Order Limits ↗" })).toHaveAttribute("href", links.orderLimits);
    await expect(page.getByRole("link", { name: "Browse jobs ↗" })).toHaveAttribute("href", links.jobKiri);
    await expect(page.getByRole("link", { name: "Visit AP Guard ↗" })).toHaveAttribute("href", links.apGuard);
    await expect(page.getByRole("link", { name: "Try the demo ↗" })).toHaveAttribute("href", links.apGuardDemo);
    await expect(page.getByRole("link", { name: /Shopify App Store/ })).toHaveAttribute("href", links.shopifyListing);
    await page.getByRole("link", { name: "Read the case study →" }).click();
    await expect(page).toHaveURL(/\/work\/order-limits\/?$/);
  });

  test("CV link points at a PDF that is served", async ({ page, request }) => {
    await page.goto("/");
    const href = await page.locator("#intro").getByRole("link", { name: "Download CV" }).getAttribute("href");
    expect(href).toBe("/Krisantha_Sarma_CV.pdf");
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
  });

  test("contact links use the real email", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#contact").getByRole("link", { name: personalInfo.email })).toHaveAttribute(
      "href",
      `mailto:${personalInfo.email}`,
    );
  });

  test("Person JSON-LD and speculation rules are present", async ({ page }) => {
    await page.goto("/");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe(personalInfo.name);
    const rules = JSON.parse((await page.locator('script[type="speculationrules"]').textContent())!);
    expect(rules.prefetch[0].where.href_matches).toBe("/work/*");
  });

  test("no placeholder text is visible", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator("body").innerText()).not.toMatch(PLACEHOLDER);
  });

  test("unknown route shows the not-found page", async ({ page }) => {
    const res = await page.goto("/definitely-not-a-page");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page Not Found" })).toBeVisible();
    await page.getByRole("link", { name: /Back to Home/ }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("no console errors on home", async ({ page, errors }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
