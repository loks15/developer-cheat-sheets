// Checks the whole repository without using the network. Run: npm run check
//   1. Every sheet in data/sheets.json has a README, and every folder is in the data.
//   2. Every card has a code block and one link to its full card on the site.
//   3. No code line is longer than MAX_LINE, so poster cards never cut one off.
//   4. Every JavaScript and Python block runs (unless marked norun), and each
//      `expression; // → result` or `expression  # → result` line gives that result.
//   5. Everything scripts/build.mjs generates is up to date.
//   6. Every relative link and image in the Markdown files points to a file that exists.
// The links to readmedaily.com are checked separately, online: npm run check:live
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { isDeepStrictEqual, inspect } from "node:util";
import vm from "node:vm";
import { build } from "./build.mjs";
import { parseSheet } from "./lib/cards.mjs";
import { MAX_LINE, ROOT, allSheets, loadData, sheetDir, sheetUrl } from "./lib/data.mjs";

const errors = [];
const fail = (message) => errors.push(message);
const data = loadData();
const sheets = allSheets(data);
const counts = { js: 0, python: 0, notRun: 0 };

const JS_DECLARATION = /^(const|let|var|function|class|if|for|while|return|import|export|async|await|try|throw)\b/;
const PY_STATEMENT = /^(def|class|for|if|while|return|import|from|with|try|raise|async)\b/;

function runJs(code, where) {
  let bad = false;
  const source = code.map((line) => {
    const m = line.match(/^(\S.*?);?\s*\/\/ → (.*)$/);
    if (!m) return line;
    if (JS_DECLARATION.test(m[1])) {
      fail(`${where}: "// →" on a statement, not an expression: ${line}`);
      bad = true;
      return line;
    }
    return `__check((${m[1]}), (${m[2]}), ${JSON.stringify(m[1])});`;
  }).join("\n");
  if (bad) return;
  const context = vm.createContext({
    console: { log() {}, error() {} },
    __check(actual, expected, expr) {
      counts.js++;
      if (!isDeepStrictEqual(actual, expected)) {
        fail(`${where}: ${expr} gave ${inspect(actual)}, expected ${inspect(expected)}`);
      }
    },
  });
  try {
    vm.runInContext(source, context);
  } catch (error) {
    fail(`${where} threw: ${error.message}`);
  }
}

const PY_HARNESS = `import json
__results = []
def __check(actual, expected, expr):
    __results.append([expr, repr(actual), repr(expected), actual == expected])
`;
let pythonMissing = false;
function runPython(code, where) {
  if (pythonMissing) return;
  let bad = false;
  const source = code.map((line) => {
    const m = line.match(/^(\S.*?)\s+# → (.*)$/);
    if (!m) return line;
    if (PY_STATEMENT.test(m[1])) {
      fail(`${where}: "# →" on a statement, not an expression: ${line}`);
      bad = true;
      return line;
    }
    return `__check((${m[1]}), (${m[2]}), ${JSON.stringify(m[1])})`;
  }).join("\n");
  if (bad) return;
  const program = `${PY_HARNESS}\n${source}\nprint("__RESULTS__" + json.dumps(__results))\n`;
  const run = spawnSync("python3", ["-I", "-"], { input: program, encoding: "utf8" });
  if (run.error) {
    pythonMissing = true;
    fail(`python3 could not be started (${run.error.code}); install Python 3 to check the Python blocks`);
    return;
  }
  const line = run.stdout.split("\n").find((l) => l.startsWith("__RESULTS__"));
  if (run.status !== 0 || !line) {
    fail(`${where} failed:\n${run.stderr.trim()}`);
    return;
  }
  for (const [expr, actual, expected, ok] of JSON.parse(line.slice("__RESULTS__".length))) {
    counts.python++;
    if (!ok) fail(`${where}: ${expr} gave ${actual}, expected ${expected}`);
  }
}

// 1 to 4: each sheet.
for (const sheet of sheets) {
  const file = `${sheetDir(sheet)}/README.md`;
  if (!existsSync(join(ROOT, file))) {
    fail(`${file} is missing`);
    continue;
  }
  const groups = parseSheet(readFileSync(join(ROOT, file), "utf8"));
  if (!groups.length) fail(`${file} has no ## groups`);
  for (const group of groups) {
    if (!group.cards.length) fail(`${file}: group "${group.title}" has no cards`);
    for (const card of group.cards) {
      const where = `${file} › ${card.title}`;
      if (!card.blocks.length) fail(`${where} has no code block`);
      const siteLinks = card.links.filter((l) => l.startsWith(`${sheetUrl(data, sheet)}#`));
      if (siteLinks.length !== 1) fail(`${where} needs exactly one link to ${sheetUrl(data, sheet)}#<card>`);
      for (const block of card.blocks) {
        for (const line of block.code) {
          if ([...line].length > MAX_LINE) fail(`${where}: line longer than ${MAX_LINE} characters: ${line}`);
        }
        if (block.norun) counts.notRun++;
        else if (block.lang === "js") runJs(block.code, where);
        else if (block.lang === "python") runPython(block.code, where);
        else counts.notRun++;
      }
    }
  }
}
const listDirs = (path) => (existsSync(join(ROOT, path)) ? readdirSync(join(ROOT, path)) : [])
  .filter((name) => statSync(join(ROOT, path, name)).isDirectory());
for (const category of listDirs("sheets")) {
  for (const slug of listDirs(`sheets/${category}`)) {
    if (!sheets.some((s) => s.category.id === category && s.slug === slug)) {
      fail(`sheets/${category}/${slug}/ is not in data/sheets.json under ${category}`);
    }
  }
}

// 5. Generated files.
try {
  for (const path of await build({ check: true })) fail(`${path} is out of date: run npm run build`);
} catch (error) {
  fail(`build failed: ${error.message}`);
}

// 6. Relative links.
function markdownFiles(path) {
  return readdirSync(join(ROOT, path)).flatMap((name) => {
    const rel = path ? `${path}/${name}` : name;
    if (name.startsWith(".") || name === "node_modules") return [];
    if (statSync(join(ROOT, rel)).isDirectory()) return markdownFiles(rel);
    return name.endsWith(".md") ? [rel] : [];
  });
}
let links = 0;
for (const file of markdownFiles("")) {
  const text = readFileSync(join(ROOT, file), "utf8").replace(/```[\s\S]*?```/g, "");
  const targets = [
    ...[...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]),
    ...[...text.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]),
  ];
  for (const target of targets) {
    if (/^(https?:|mailto:|#)/.test(target) || target.startsWith("../../issues")) continue;
    links++;
    if (!existsSync(join(ROOT, dirname(file), target.split("#")[0]))) fail(`${file}: link to ${target} points nowhere`);
  }
}

console.log(`${sheets.length} sheets, ${counts.js} JavaScript checks, ${counts.python} Python checks, ${counts.notRun} blocks not run (SQL, JSX, norun), ${links} relative links`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("All checks passed.");
