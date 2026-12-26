import { test, expect } from "./fixtures";

for (const width of [390, 768]) {
  test.describe(`${width}px viewport`, () => {
    test.use({ viewport: { width, height: 844 } });
    for (const path of ["/", "/work/order-limits"]) {
      test(`no horizontal overflow on ${path}`, async ({ page }) => {
        await page.goto(path);
        await page.waitForLoadState("networkidle");
        const { sw, iw } = await page.evaluate(() => ({
          sw: document.scrollingElement!.scrollWidth,
          iw: window.innerWidth,
        }));
        expect(sw).toBeLessThanOrEqual(iw);
      });
    }
  });
}

test.describe("390px interactions", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("menu button opens the quick menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open quick menu" }).click();
    await expect(page.getByRole("dialog", { name: "Quick menu" })).toBeVisible();
  });
});
