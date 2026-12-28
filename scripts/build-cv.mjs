// Renders cv/cv.html to public/Krisantha_Sarma_CV.pdf with Playwright's Chromium (T-127).
// Run where Playwright browsers are installed (CI image or `npx playwright install chromium`):
//   node scripts/build-cv.mjs
import { chromium } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = pathToFileURL(path.join(root, "cv", "cv.html")).href;
const out = path.join(root, "public", "Krisantha_Sarma_CV.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(src, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`wrote ${path.relative(root, out)}`);
