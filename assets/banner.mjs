// The banner at the top of the README; social-preview.png is rendered from it.
// The list of sheets comes from data/sheets.json.
import { C, box, codeLine, text } from "../scripts/lib/svg.mjs";
import { allSheets } from "../scripts/lib/data.mjs";

export default function draw(data) {
  const sheets = allSheets(data);
  const w = 1280;
  const h = 640;
  const cards = [
    ["JavaScript", ["[1, 2, 3].map((n) => n * 2);", "// → [2, 4, 6]"]],
    ["Python", ["x = [0, 1, 2, 3, 4]", "x[::-1]  # → [4, 3, 2, 1, 0]"]],
    ["MySQL", ["SELECT name FROM users", "WHERE email IS NULL;"]],
  ];
  let b = "";
  cards.forEach(([title, lines], i) => {
    const x = 90 + i * 375;
    b += box(x, 380, 350, 160, { fill: C.faint, rx: 14, width: 2 });
    b += `<rect x="${x}" y="381" width="7" height="158" rx="3" fill="${["#2563eb", "#d97706", "#16a34a"][i]}"/>`;
    b += text(x + 26, 424, title, { size: 24, weight: 700 });
    lines.forEach((line, j) => { b += codeLine(x + 26, 466 + j * 30, line, 17); });
  });
  const shown = sheets.slice(0, 5).map((s) => s.title).join(" · ");
  const names = sheets.length > 5 ? `${shown} and ${sheets.length - 5} more` : shown;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Developer cheat sheets: ${names}">
<title>Developer cheat sheets</title>
<rect width="${w}" height="${h}" fill="${C.bg}"/>
<rect x="0" y="0" width="${w}" height="12" fill="${C.blue}"/>
${text(640, 160, "Developer Cheat Sheets", { size: 76, anchor: "middle", weight: 800 })}
${text(640, 230, `${sheets.length} printable cheat sheets: ${names}`, { size: 30, anchor: "middle", color: C.muted })}
${text(640, 290, "readmedaily.com/cheatsheets", { size: 30, anchor: "middle", weight: 600, color: C.blue })}
${b}
</svg>
`;
}
