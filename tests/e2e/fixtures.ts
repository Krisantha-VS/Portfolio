import { test as base, expect } from "@playwright/test";

/**
 * `errors` collects console errors, uncaught page errors and failed (>=400)
 * responses so tests can assert a page is clean.
 *
 * One known, justified exclusion: Next 16's static export writes route
 * prefetch payloads as `<route>/__next.<route>/__PAGE__.txt`, but the client
 * requests `<route>/__next.<route>.__PAGE__.txt`. Static servers 404 that
 * request; it is only a prefetch and Next falls back to a normal navigation,
 * so it is not user-visible. Everything else must be clean.
 */
const KNOWN_PREFETCH_404 = /\/__next\.[^/]+\.__PAGE__\.txt(\?|$)/;

export const test = base.extend<{ errors: string[] }>({
  errors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      // Resource failures are reported via the response listener (with URL).
      if (msg.type() === "error" && !msg.text().startsWith("Failed to load resource")) {
        errors.push(`console: ${msg.text()}`);
      }
    });
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
    page.on("response", (res) => {
      if (res.status() >= 400 && !KNOWN_PREFETCH_404.test(res.url())) {
        errors.push(`${res.status()} ${res.url()}`);
      }
    });
    await use(errors);
  },
});

export { expect };
