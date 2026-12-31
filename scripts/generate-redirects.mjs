import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const distDir = resolve(root, "dist");

// The Cloudflare adapter emits static assets to dist/client, and Cloudflare only
// processes _redirects (and _headers) from the root of that assets directory.
// Writing to dist/ leaves the file outside the served assets, so the rules would
// silently never apply. Fall back to dist/ if the client dir is absent.
const assetsDir = existsSync(resolve(distDir, "client"))
  ? resolve(distDir, "client")
  : distDir;

// 1. Explicit redirects from the redirect map
const redirects = JSON.parse(
  readFileSync(resolve(root, "src/redirects.json"), "utf-8")
);

const lines = [];
const seen = new Set();

function addRule(from, to) {
  const key = from;
  if (seen.has(key)) return;
  seen.add(key);
  lines.push(`${from} ${to} 301`);
}

addRule("/.md", "/index.md");

for (const [from, to] of Object.entries(redirects)) {
  addRule(from, to);
  addRule(`${from}/`, to);
  addRule(`${from}.html`, to);
  addRule(`${from}/index.html`, to);
  // Markdown version of an old page. External targets have none.
  if (to.startsWith("/") && !from.includes(".")) {
    const [path, hash] = to.split("#");
    const markdown = path === "/" ? "/index.md" : `${path}.md`;
    addRule(`${from}.md`, hash ? `${markdown}#${hash}` : markdown);
  }
}

// 2. Generic .html and /index.html stripping for all built pages
//    Scan the assets dir for all index.html files to discover page paths

function walkDir(dir, results = []) {
  for (const entry of readdirSync(dir)) {
    const full = resolve(dir, entry);
    if (entry.startsWith("_") || entry === "pagefind") continue;
    if (statSync(full).isDirectory()) {
      walkDir(full, results);
    } else if (entry === "index.html") {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkDir(assetsDir);

for (const file of htmlFiles) {
  // e.g. dist/client/hub/sdk/quickstart/index.html → /hub/sdk/quickstart
  const relative = file
    .slice(assetsDir.length)
    .replace(/\\/g, "/")
    .replace(/\/index\.html$/, "");
  const pagePath = relative || "/";

  if (pagePath === "/") continue; // skip root

  // /page.html → /page
  addRule(`${pagePath}.html`, pagePath);
  // /page/index.html → /page
  addRule(`${pagePath}/index.html`, pagePath);
  // /page/ → /page. Without this, Cloudflare's `html_handling:
  // "drop-trailing-slash"` strips the slash with a 307, which crawlers treat as
  // temporary and refuse to consolidate link equity through. A 301 here wins
  // because _redirects is evaluated before asset html_handling.
  addRule(`${pagePath}/`, pagePath);
}

const outFile = resolve(assetsDir, "_redirects");
writeFileSync(outFile, lines.join("\n") + "\n");

console.log(`Generated ${outFile.slice(root.length + 1)} with ${lines.length} rules`);
