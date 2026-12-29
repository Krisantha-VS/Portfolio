import { test, expect } from "./fixtures";
import type { Page } from "@playwright/test";

const names = ["Order Limits", "LedgerLite", "Toolbelt Money", "JobKiri", "AP Guard"];
const opener = (page: Page, name: string, view: "desktop" | "phone") =>
  page.getByRole("button", { name: `Enlarge ${name} ${view} screenshot` });
const locked = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).overflowY === "hidden");

test.describe("project screenshots", () => {
  test("every frame has its own enlarge button and full images are not preloaded", async ({ page }) => {
    const full: string[] = [];
    page.on("request", (r) => r.url().includes("-full.webp") && full.push(r.url()));
    await page.goto("/");
    for (const name of names) {
      await expect(opener(page, name, "desktop")).toBeAttached();
      await expect(opener(page, name, "phone")).toBeAttached();
    }
    await page.waitForLoadState("networkidle");
    expect(full).toEqual([]);
  });

  test("opens with the keyboard, locks scroll, closes with Escape and restores focus", async ({ page }) => {
    await page.goto("/");
    const button = opener(page, "JobKiri", "desktop");
    await button.focus();
    await button.press("Enter");
    const dialog = page.getByRole("dialog", { name: "JobKiri desktop screenshot" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    await expect(dialog.getByRole("img")).toHaveJSProperty("naturalWidth", 2880);
    expect(await locked(page)).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
    expect(await locked(page)).toBe(false);
  });

  test("close button and backdrop both close", async ({ page }) => {
    await page.goto("/");
    const button = opener(page, "AP Guard", "phone");
    const dialog = page.getByRole("dialog", { name: "AP Guard phone screenshot" });

    await button.click();
    await expect(dialog.getByRole("img")).toHaveJSProperty("naturalWidth", 1170);
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();

    await button.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("img").click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeHidden();
    expect(await locked(page)).toBe(false);
  });

  test("opening either view leaves the page where it was", async ({ page }) => {
    await page.goto("/");
    for (const view of ["desktop", "phone"] as const) {
      const button = opener(page, "Toolbelt Money", view);
      await button.scrollIntoViewIfNeeded();
      const before = await page.evaluate(() => window.scrollY);
      await button.click();
      await expect(page.getByRole("dialog")).toBeInViewport();
      expect(await page.evaluate(() => window.scrollY)).toBe(before);
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toBeHidden();
    }
  });

  test.describe("390px", () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

    test("a desktop shot is shown large and can be panned", async ({ page }) => {
      await page.goto("/");
      await opener(page, "LedgerLite", "desktop").tap();
      const pan = page.getByRole("dialog").getByRole("group", { name: /pan/ });
      await expect(pan).toBeVisible();
      const size = await pan.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth }));
      expect(size.scroll).toBeGreaterThanOrEqual(1000);
      expect(size.client).toBeLessThanOrEqual(390);
      expect(await page.evaluate(() => document.scrollingElement!.scrollWidth)).toBeLessThanOrEqual(390);
    });
  });
});
