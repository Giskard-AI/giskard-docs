/**
 * Check homepage JSON-LD and the uniqueness of titles and meta descriptions.
 *
 * Runs against the BUILT html in dist/client, not the markdown source, because
 * Starlight generates the final page metadata, so source frontmatter alone is
 * not enough to find two pages that render the same title or description.
 *
 * Duplicate metadata is only visible site-wide. Length guidance remains a
 * review concern, not a merge-blocking requirement.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "fs";
import { resolve, dirname, relative } from "path";
import { fileURLToPath } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const clientDir = resolve(root, "dist", "client");

// noindex pages have no search presence to protect.
const EXEMPT = new Set(["/404"]);

if (!existsSync(clientDir)) {
  console.error("✖ dist/client not found — run the build first: pnpm run build:ci");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith("_") || entry === "pagefind") continue;
    const full = resolve(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (entry === "index.html") out.push(full);
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

function attribute(tag, name) {
  const match = tag.match(
    new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>]+))`, "i"),
  );
  return match && (match[1] ?? match[2] ?? match[3]);
}

function metaDescription(html) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if (attribute(tag, "name")?.toLowerCase() === "description") return attribute(tag, "content") || "";
  }
  return "";
}

const failures = [];

// Check the Organization itself. A TechArticle description on the same page
// describes the page and cannot substitute for the company description.
function checkHomepageOrganization(html) {
  const nodes = [];
  // Allow whitespace and ignored attributes on end tags while matching only the script tag name.
  const scripts = /(<script(?=[\s/>])[^>]*>)([\s\S]*?)<\/script(?=[\s/>])[^>]*>/gi;
  for (const [, tag, body] of html.matchAll(scripts)) {
    if (attribute(tag, "type") === "application/ld+json") nodes.push(JSON.parse(body));
  }

  const org = nodes.find((node) => node["@type"] === "Organization");
  if (!org) {
    failures.push("missing Organization JSON-LD on the homepage");
    return;
  }
  for (const field of ["name", "description"]) {
    if (typeof org[field] !== "string" || !org[field].trim())
      failures.push(`missing Organization.${field} on the homepage`);
  }
  for (const field of ["@id", "url", "logo"]) {
    if (!URL.canParse(org[field]))
      failures.push(`invalid Organization.${field} URL on the homepage`);
  }
  if (!Array.isArray(org.sameAs) || !org.sameAs.length || !org.sameAs.every((url) => URL.canParse(url)))
    failures.push("expected valid Organization.sameAs profile URLs on the homepage");

  const article = nodes.find((node) => node["@type"] === "TechArticle");
  if (article && article.publisher?.["@id"] !== org["@id"])
    failures.push("homepage TechArticle.publisher must reference the Organization");
}

const titles = new Map();
const descriptions = new Map();
let checked = 0;

for (const file of walk(clientDir)) {
  const page = "/" + relative(clientDir, file).replace(/\\/g, "/").replace(/\/?index\.html$/, "");
  if (EXEMPT.has(page)) continue;
  checked++;

  const html = readFileSync(file, "utf-8");
  if (page === "/") checkHomepageOrganization(html);
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [, ""])[1]).trim();
  const desc = decode(metaDescription(html)).trim();

  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(page);
  }

  if (desc) {
    if (!descriptions.has(desc)) descriptions.set(desc, []);
    descriptions.get(desc).push(page);
  }
}

// Two pages sharing a title or description compete for the same query, and
// Google picks the winner rather than you.
for (const [title, pages] of titles)
  if (pages.length > 1) failures.push(`duplicate <title> "${title}" on: ${pages.join(", ")}`);
for (const [desc, pages] of descriptions)
  if (pages.length > 1)
    failures.push(`duplicate meta description on: ${pages.join(", ")} — "${desc.slice(0, 60)}..."`);

if (failures.length) {
  console.error(`✖ SEO check FAILED (${failures.length}):\n`);
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}

console.log(
  `✓ SEO check passed for homepage Organization JSON-LD and unique titles and descriptions on ${checked} pages.`,
);
