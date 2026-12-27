// Renders assets/social-preview.png (1280 × 640) from assets/banner.svg, for
// Settings → General → Social preview on GitHub. Needs the sharp package,
// which is not installed by default: npm install --no-save sharp
import { join } from "node:path";
import { ROOT } from "./lib/data.mjs";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is not installed. Run: npm install --no-save sharp");
  process.exit(1);
}
await sharp(join(ROOT, "assets", "banner.svg"))
  .resize(1280, 640)
  .png()
  .toFile(join(ROOT, "assets", "social-preview.png"));
console.log("Wrote assets/social-preview.png");
