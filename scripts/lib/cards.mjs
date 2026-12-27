// Splits a sheet's README.md into groups (## headings) and cards (###
// headings), each card with its code blocks and its link to the site.
export function parseSheet(markdown) {
  const body = markdown.replace(/<!-- generated:(\w+) -->[\s\S]*?<!-- \/generated:\1 -->/g, "");
  const groups = [];
  let card = null;
  const lines = body.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("## ")) {
      groups.push({ title: line.slice(3).trim(), cards: [] });
      card = null;
    } else if (line.startsWith("### ")) {
      if (!groups.length) throw new Error(`card "${line}" comes before any ## group`);
      card = { title: line.slice(4).trim(), blocks: [], links: [] };
      groups.at(-1).cards.push(card);
    } else if (line.startsWith("```") && card) {
      const [lang = "", ...flags] = line.slice(3).trim().split(/\s+/);
      const code = [];
      while (++i < lines.length && !lines[i].startsWith("```")) code.push(lines[i]);
      card.blocks.push({ lang, norun: flags.includes("norun"), code });
    } else if (card) {
      for (const m of line.matchAll(/\]\((https?:[^)\s]+)\)/g)) card.links.push(m[1]);
    }
  }
  return groups;
}

// The anchor GitHub gives a heading.
export const githubAnchor = (heading) =>
  heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");
