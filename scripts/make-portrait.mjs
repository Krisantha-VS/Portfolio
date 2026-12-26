// One-off: build the hero portrait in AVIF + WebP at 1x/2x from a source JPEG kept outside public/.
// Usage: node scripts/make-portrait.mjs <source.jpg>
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = process.argv[2];
if (!src) throw new Error("usage: node scripts/make-portrait.mjs <source.jpg>");
const outDir = path.resolve("public/img");
fs.mkdirSync(outDir, { recursive: true });
for (const w of [640, 1280]) {
  const base = sharp(src).resize({ width: w });
  await base.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(outDir, `portrait-${w}.avif`));
  await base.clone().webp({ quality: 78 }).toFile(path.join(outDir, `portrait-${w}.webp`));
}
console.log("portrait written to public/img");
