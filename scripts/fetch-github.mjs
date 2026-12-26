// Prebuild: fetch public GitHub data (no token) into data/generated/github.json.
// On any failure the last committed JSON is kept, so offline builds never break.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "data/generated/github.json");
const user = "Krisantha-VS";
const repos = JSON.parse(fs.readFileSync(path.join(root, "data/oss-repos.json"), "utf8")).map((r) => r.repo);

async function get(url) {
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-build" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

try {
  const u = await get(`https://api.github.com/users/${user}`);
  const pushed = {};
  for (const r of repos) {
    const d = await get(`https://api.github.com/repos/${user}/${r}`);
    pushed[r] = d.pushed_at;
  }
  const data = {
    asOf: new Date().toISOString().slice(0, 10),
    user,
    publicRepos: u.public_repos,
    pushedAt: pushed,
  };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(data, null, 2) + "\n");
  console.log(`[github] ${data.publicRepos} public repos, as of ${data.asOf}`);
} catch (err) {
  if (!fs.existsSync(out)) throw new Error(`[github] fetch failed and no fallback JSON: ${err.message}`);
  console.warn(`[github] fetch failed (${err.message}); keeping committed ${path.relative(root, out)}`);
}
