import { test, expect } from "./fixtures";
import { orderLimitsCase } from "../../data/case-study";

const PLACEHOLDER = /\[[A-Z]{2,}/;

test.describe("/work/order-limits", () => {
  test("loads with a single h1 and its sections", async ({ page }) => {
    await page.goto("/work/order-limits");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText("Order Limits");
    for (const id of ["hero", "problem", "constraints", "decisions", "architecture", "results", "next"]) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
    }
    await expect(page).toHaveTitle(/Order Limits by Royalda/);
  });

  test("shows verified results and no placeholders", async ({ page }) => {
    await page.goto("/work/order-limits");
    const results = page.locator("#results");
    await expect(results).toContainText("< 5 ms");
    await expect(results).toContainText("First merchant live — Dec 2026");
    await expect(results).not.toContainText("Merchant quote");
    expect(await page.locator("body").innerText()).not.toMatch(PLACEHOLDER);
  });

  test("architecture node updates the detail panel", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/work/order-limits");
    const fn = orderLimitsCase.nodes.find((n) => n.id === "fn")!;
    await page.getByRole("button", { name: `${fn.title}: ${fn.sub}` }).focus();
    await expect(page.locator(".arch-panel h3")).toHaveText(fn.title);
  });

  test("has Article JSON-LD and links back home", async ({ page }) => {
    await page.goto("/work/order-limits");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(ld["@type"]).toBe("Article");
    await page.locator("header").getByRole("link", { name: "← Back to portfolio" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("no console errors", async ({ page, errors }) => {
    await page.goto("/work/order-limits");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
