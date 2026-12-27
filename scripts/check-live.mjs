// Checks every link to readmedaily.com in the Markdown files: the page must
// load, and a #card anchor must exist on it. Run: npm run check:live
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadData } from "./lib/data.mjs";

const { site } = loadData();
function markdownFiles(path) {
  return readdirSync(join(ROOT, path)).flatMap((name) => {
    const rel = path ? `${path}/${name}` : name;
    if (name.startsWith(".") || name === "node_modules") return [];
    if (statSync(join(ROOT, rel)).isDirectory()) return markdownFiles(rel);
    return name.endsWith(".md") ? [rel] : [];
  });
}
const urls = new Set();
for (const file of markdownFiles("")) {
  const text = readFileSync(join(ROOT, file), "utf8");
  // Stops at "<" so placeholders such as /cheatsheets/<sheet>/ are not fetched.
  for (const m of text.matchAll(/https:\/\/readmedaily\.com[^)\s"<`]*/g)) urls.add(m[0]);
}
const pages = new Map();
for (const url of urls) {
  const [page] = url.split("#");
  if (!pages.has(page)) pages.set(page, new Set());
  if (url.includes("#")) pages.get(page).add(url.split("#")[1]);
}
const errors = [];
await Promise.all([...pages].map(async ([page, anchors]) => {
  const res = await fetch(page);
  if (!res.ok) return errors.push(`${page} returned ${res.status}`);
  const html = await res.text();
  for (const id of anchors) if (!html.includes(`id="${id}"`)) errors.push(`${page}#${id}: no such anchor`);
}));
console.log(`${pages.size} pages and ${urls.size} links to ${site} checked`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
