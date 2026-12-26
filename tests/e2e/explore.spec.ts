import { test, expect } from "./fixtures";
import { apps, categories } from "../../data/apps";

const nonFeatured = apps.filter((a) => !a.featured);
const featured = apps.find((a) => a.featured)!;

test.describe("/explore", () => {
  test("shows featured app and all other cards", async ({ page }) => {
    await page.goto("/explore");
    await expect(page.getByRole("heading", { level: 2, name: featured.name })).toBeVisible();
    await expect(page.getByRole("link", { name: /Launch App/ })).toHaveAttribute("href", featured.demoUrl!);
    await expect(page.getByRole("link", { name: "Docs" })).toHaveAttribute("href", featured.docsUrl!);
    await expect(page.getByRole("link", { name: /Source/ }).first()).toHaveAttribute("href", featured.sourceUrl!);
    await expect(page.getByTestId("app-card")).toHaveCount(nonFeatured.length);
  });

  test("category filter changes the visible cards", async ({ page }) => {
    await page.goto("/explore");
    const cards = page.getByTestId("app-card");
    for (const cat of categories.filter((c) => c.key !== "all")) {
      await page.getByRole("button", { name: cat.label, exact: true }).click();
      const expected = nonFeatured.filter((a) => a.category === cat.key);
      await expect(cards).toHaveCount(expected.length);
      for (const a of expected) {
        await expect(page.getByRole("heading", { name: a.name })).toBeVisible();
      }
    }
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(cards).toHaveCount(nonFeatured.length);
  });

  test("empty category shows placeholder", async ({ page }) => {
    const empty = categories.find(
      (c) => c.key !== "all" && !nonFeatured.some((a) => a.category === c.key),
    );
    test.skip(!empty, "every category has at least one non-featured app");
    await page.goto("/explore");
    await page.getByRole("button", { name: empty!.label, exact: true }).click();
    await expect(page.getByText("Nothing here yet")).toBeVisible();
  });

  test("blazor demo is not linked anywhere", async ({ page }) => {
    await page.goto("/explore");
    await expect(page.locator('a[href*="blazor-demo"]')).toHaveCount(0);
    await page.goto("/");
    await expect(page.locator('a[href*="blazor-demo"]')).toHaveCount(0);
  });

  test("no console errors", async ({ page, errors }) => {
    await page.goto("/explore");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
