import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
await mkdir("public/assets/optimized", { recursive: true });
let before = 0, after = 0;
for (const [name, extension] of [["sky", "jpg"], ["mountain-1", "png"], ["mountain-2", "png"], ["mountain-3", "png"], ["planets", "png"]]) {
  const input = `public/assets/${name}.${extension}`;
  const output = `public/assets/optimized/${name}.webp`;
  await sharp(input).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 82, effort: 6 }).toFile(output);
  before += (await stat(input)).size;
  after += (await stat(output)).size;
}
console.log(`Backgrounds: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
// Real, local social preview. No external screenshot or invented project UI.
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g"><stop stop-color="#14132b"/><stop offset="1" stop-color="#34234f"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><g fill="none" stroke="#8e7db1" opacity=".35"><circle cx="1020" cy="315" r="280"/><ellipse cx="1020" cy="315" rx="145" ry="280"/><ellipse cx="1020" cy="315" rx="280" ry="90"/></g><text x="80" y="130" fill="#a8ead6" font-family="sans-serif" font-size="28">BA.</text><text x="80" y="280" fill="#f5f1ff" font-family="sans-serif" font-size="70" font-weight="bold">Bainur</text><text x="80" y="365" fill="#d5c9eb" font-family="sans-serif" font-size="70" font-weight="bold">Absamatov</text><text x="80" y="440" fill="#a8ead6" font-family="sans-serif" font-size="28">Frontend Developer</text><text x="80" y="550" fill="#d5c9eb" font-family="sans-serif" font-size="21">React · TypeScript · Next.js / Osh, Kyrgyzstan</text></svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");

await Promise.all([
  sharp("public/favicon.svg").resize(32, 32).png().toFile("public/favicon-32.png"),
  sharp("public/favicon.svg").resize(180, 180).png().toFile("public/apple-touch-icon.png"),
]);
