/**
 * Check what agents read, in the BUILT site:
 *  - .md pages carry no component tags, imports, MDX comments or relative links
 *  - every docs link in the llms.txt files points to a built file
 *  - old .md URLs redirect to a built .md file
 */
import { existsSync, readFileSync, readdirSync } from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";

const SITE = "https://docs.giskard.ai";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const clientDir = resolve(root, "dist", "client");
const failures = [];

const built = (path) =>
  existsSync(join(clientDir, path)) && path !== "/"
    ? true
    : existsSync(join(clientDir, path, "index.html"));

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    // .well-known holds skill packages, not docs pages
    if (entry.isDirectory()) return entry.name.startsWith(".") ? [] : walk(full);
    return entry.name.endsWith(".md") ? [full] : [];
  });
}

/** Lines outside code blocks, without their inline code. */
function prose(markdown) {
  let fence = null;
  return markdown.split("\n").map((line) => {
    const mark = line.match(/^[\s>-]*(`{3,}|~{3,})/)?.[1];
    if (mark) {
      if (!fence) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length) fence = null;
      return "";
    }
    return fence ? "" : line.replace(/`[^`]*`/g, "");
  });
}

const LEFTOVERS = [
  [/^\s*import .+ from /, "import statement"],
  [/<\/?(?:[A-Z][A-Za-z]*|a|div|span|iframe|pre)\b[^>]*>/, "tag"],
  [/\{\/\*/, "MDX comment"],
  [/\]\(\//, "relative link"],
  // Wrapped paragraphs must not keep or gain source indentation
  [/^ {16,}(?![-*|>\d ])\S/, "over-indented line"],
];

const pages = walk(clientDir);
if (pages.length < 100) failures.push(`only ${pages.length} .md pages were built`);
for (const file of pages) {
  prose(readFileSync(file, "utf-8")).forEach((line, i) => {
    for (const [pattern, name] of LEFTOVERS) {
      if (pattern.test(line)) failures.push(`${name} in ${file.slice(clientDir.length)}:${i + 1}`);
    }
  });
}

for (const file of ["/llms.txt", "/hub/llms.txt", "/oss/llms.txt"]) {
  if (!existsSync(join(clientDir, file))) {
    failures.push(`missing ${file}`);
    continue;
  }
  const text = readFileSync(join(clientDir, file), "utf-8");
  for (const [url] of text.matchAll(new RegExp(`${SITE}[^\\s)]*`, "g"))) {
    const path = url.slice(SITE.length).replace(/[#?].*$/, "").replace(/[.:]$/, "") || "/";
    if (!built(path)) failures.push(`${file} links to a missing file: ${url}`);
  }
}
if (!existsSync(join(clientDir, "llms-full.txt"))) failures.push("missing /llms-full.txt");

const redirects = JSON.parse(readFileSync(resolve(root, "src/redirects.json"), "utf-8"));
const rules = new Map(
  readFileSync(join(clientDir, "_redirects"), "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((line) => line.split(" ")),
);
for (const [from, to] of [["/", "/"], ...Object.entries(redirects)]) {
  if (!to.startsWith("/") || from.includes(".")) continue;
  const old = from === "/" ? "/.md" : `${from}.md`;
  const target = rules.get(old)?.replace(/#.*$/, "");
  if (!target) failures.push(`no redirect for ${old}`);
  else if (!existsSync(join(clientDir, target))) failures.push(`${old} redirects to missing ${target}`);
}

if (failures.length) {
  console.error(`✖ Markdown check FAILED (${failures.length}):\n`);
  for (const failure of failures.slice(0, 40)) console.error("  - " + failure);
  process.exit(1);
}
console.log(`✓ Markdown check passed on ${pages.length} pages and the llms.txt files.`);
