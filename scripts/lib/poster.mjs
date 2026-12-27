// Draws a sheet's one-page poster from its parsed cards: every card with its
// first code block, packed into three columns.
import { ACCENTS, C, box, codeLine, esc, text } from "./svg.mjs";

const W = 1240;
const PAD = 40;
const GAP = 20;
const COLS = 3;
const COL_W = (W - PAD * 2 - GAP * (COLS - 1)) / COLS;
const LINE_H = 18;
const MAX_LINES = 12;

function cardLines(card) {
  const lines = (card.blocks[0]?.code ?? []).filter((l, i, all) => l.trim() || (i > 0 && all[i - 1].trim()));
  while (lines.length && !lines.at(-1).trim()) lines.pop();
  return lines.length > MAX_LINES ? [...lines.slice(0, MAX_LINES - 1), "…"] : lines;
}

export function poster(data, sheet, groups) {
  const top = 150;
  const heights = Array(COLS).fill(top);
  let body = "";
  groups.forEach((group, g) => {
    const accent = ACCENTS[g % ACCENTS.length];
    for (const card of group.cards) {
      const lines = cardLines(card);
      const h = 62 + lines.length * LINE_H + 12;
      const col = heights.indexOf(Math.min(...heights));
      const x = PAD + col * (COL_W + GAP);
      const y = heights[col];
      body += box(x, y, COL_W, h, { fill: C.faint });
      body += `<rect x="${x}" y="${y + 1}" width="5" height="${h - 2}" rx="2" fill="${accent}"/>`;
      body += text(x + 18, y + 22, group.title.toUpperCase(), { size: 11, weight: 700, color: accent });
      body += text(x + 18, y + 44, card.title, { size: 17, weight: 700 });
      lines.forEach((line, i) => {
        body += codeLine(x + 18, y + 70 + i * LINE_H, line, 12.5);
      });
      heights[col] += h + GAP;
    }
  });
  const h = Math.max(...heights) + 50;
  const url = `${data.site.replace(/^https:\/\//, "")}/cheatsheets/${sheet.slug}/`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(sheet.title)} cheat sheet: ${esc(sheet.summary)}">
<title>${esc(sheet.title)} cheat sheet</title>
${box(1, 1, W - 2, h - 2, { rx: 18 })}
<rect x="1" y="1" width="${W - 2}" height="10" rx="5" fill="${C.blue}"/>
${text(PAD, 78, `${sheet.title} cheat sheet`, { size: 40, weight: 800 })}
${text(PAD, 114, sheet.summary, { size: 18, color: C.muted })}
${text(W - PAD, 78, "ReadMe Daily", { size: 18, weight: 700, color: C.blue, anchor: "end" })}
${body}
${text(W / 2, h - 26, `Every card, explained in full: ${url}`, { size: 16, weight: 600, color: C.blue, anchor: "middle" })}
</svg>
`;
}
