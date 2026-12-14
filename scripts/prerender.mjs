import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
// Build real Russian HTML for crawlers and browsers without JavaScript.
const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
  const html = await readFile("dist/index.html", "utf8");
  await writeFile("dist/index.html", html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));
  const site = process.env.VITE_SITE_URL || server.config.env.VITE_SITE_URL;
  if (site) await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${new URL(site).origin}/sitemap.xml\n`);
  console.log("Pre-rendered the Russian portfolio into dist/index.html");
} finally { await server.close(); }
