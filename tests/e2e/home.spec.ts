import { test, expect } from "./fixtures";
import { personalInfo } from "../../data/portfolio";

test.describe("home", () => {
  test("renders hero and key sections", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(personalInfo.name);
    for (const id of ["home", "about", "services", "experience", "projects", "contact"]) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
    }
    for (const name of [/Get In\s*Touch/, /What I Deliver/, /Work Experience/, /Frequently Asked Questions/]) {
      await expect(page.getByRole("heading", { level: 2, name }).first()).toBeAttached();
    }
  });

  test("nav links scroll to their section", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("header nav");
    await nav.getByRole("link", { name: "Contact", exact: true }).click();
    await expect
      .poll(() => page.locator("#contact").evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
      .toBeLessThan(200);
  });

  test("Live Work link routes to /explore", async ({ page }) => {
    await page.goto("/");
    await page.locator("header nav").getByRole("link", { name: /Live Work/ }).click();
    await expect(page).toHaveURL(/\/explore\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("real use");
  });

  test("theme toggle persists across reload", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/); // defaultTheme="dark"
    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(html).toHaveClass(/light/);
    expect(await page.evaluate(() => localStorage.getItem("portfolio-theme"))).toBe("light");
    await page.reload();
    await expect(html).toHaveClass(/light/);
    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(html).toHaveClass(/dark/);
  });

  test("CV link points at a PDF that is served", async ({ page, request }) => {
    await page.goto("/");
    const href = await page.getByRole("link", { name: /Download CV/ }).getAttribute("href");
    expect(href).toBe("/Krisantha_Sarma_CV.pdf");
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
  });

  test("contact form builds a mailto and does not POST", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (r) => {
      if (r.method() === "POST") posts.push(r.url());
    });
    // The browser silently drops mailto: navigations, so observe the request via CDP.
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Page.enable");
    const requested: string[] = [];
    cdp.on("Page.frameRequestedNavigation", (e) => requested.push(e.url));

    await page.goto("/");
    const form = page.locator("form[name=contact]");
    await form.scrollIntoViewIfNeeded();
    await form.getByLabel("Full Name").fill("Ada Lovelace");
    await form.getByLabel("Email Address").fill("ada@example.com");
    await form.getByLabel("Subject").fill("Hello there");
    await form.getByLabel("Message").fill("Line one & more");
    await form.getByRole("button", { name: "Send Message" }).click();

    await expect(page.getByRole("heading", { name: "Email Ready!" })).toBeVisible();
    await expect.poll(() => requested.find((u) => u.startsWith("mailto:"))).toBeTruthy();
    const url = new URL(requested.find((u) => u.startsWith("mailto:"))!);
    expect(decodeURIComponent(url.pathname)).toBe(personalInfo.email);
    expect(url.searchParams.get("subject")).toBe("Hello there");
    expect(url.searchParams.get("body")).toBe(
      "Name: Ada Lovelace\nEmail: ada@example.com\n\nLine one & more",
    );
    expect(posts).toEqual([]);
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
