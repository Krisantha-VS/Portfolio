import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "../..");

export function isWellFormedUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:" || u.protocol === "mailto:";
  } catch {
    return false;
  }
}

/** True if an internal path (e.g. "/apps/task-manager", "/x.pdf") is served by this site. */
export function internalPathExists(p: string): boolean {
  const clean = p.split("#")[0].split("?")[0];
  if (clean === "/" || clean === "") return true;
  const rel = clean.replace(/^\//, "");
  if (fs.existsSync(path.join(root, "public", rel))) return true;
  return (
    fs.existsSync(path.join(root, "app", rel, "page.tsx")) ||
    fs.existsSync(path.join(root, "app", rel + ".tsx"))
  );
}
