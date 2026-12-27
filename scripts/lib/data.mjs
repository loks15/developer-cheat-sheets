// Reads data/sheets.json and works out every path and URL from it, so no
// script hard-codes a sheet.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export function loadData() {
  return JSON.parse(readFileSync(join(ROOT, "data", "sheets.json"), "utf8"));
}

// Every sheet with its category attached, in reading order.
export function allSheets(data) {
  return data.categories.flatMap((category) => category.sheets.map((sheet) => ({ ...sheet, category })));
}

// Paths relative to the repository root.
export const categoryDir = (category) => `sheets/${category.id}`;
export const sheetDir = (sheet) => `sheets/${sheet.category.id}/${sheet.slug}`;

// The full sheet on the site.
export const sheetUrl = (data, sheet) => `${data.site}/cheatsheets/${sheet.slug}/`;

// Longest code line allowed, so a poster card never cuts a line off.
export const MAX_LINE = 44;
