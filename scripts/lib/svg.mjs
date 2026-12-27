// Drawing helpers. Posters are plain SVG with system fonts, so GitHub
// renders them with no external files.
export const C = {
  bg: "#ffffff",
  border: "#e2e8f0",
  text: "#0f172a",
  muted: "#64748b",
  faint: "#f8fafc",
  blue: "#2563eb",
  green: "#15803d",
};
// One accent colour per group on a poster, used in turn.
export const ACCENTS = ["#2563eb", "#d97706", "#16a34a", "#9333ea", "#dc2626", "#0891b2", "#db2777", "#4f46e5", "#65a30d"];
export const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
export const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function text(x, y, s, o = {}) {
  const { size = 16, color = C.text, anchor = "start", weight = 400, mono = false } = o;
  return `<text x="${x}" y="${y}" font-family="${mono ? MONO : FONT}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" xml:space="preserve">${esc(s)}</text>`;
}

export function box(x, y, w, h, o = {}) {
  const { fill = C.bg, stroke = C.border, rx = 8, width = 1.5 } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
}

// One line of code: comments in grey, a "→ result" in green.
export function codeLine(x, y, line, size) {
  const result = line.match(/^(.*?)((?:\/\/|#|--) →.*)$/);
  const comment = /^\s*(\/\/|#|--)/.test(line);
  const attrs = `x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" xml:space="preserve"`;
  if (result) {
    return `<text ${attrs} fill="${C.text}">${esc(result[1])}<tspan fill="${C.green}">${esc(result[2])}</tspan></text>`;
  }
  return `<text ${attrs} fill="${comment ? C.muted : C.text}">${esc(line)}</text>`;
}
