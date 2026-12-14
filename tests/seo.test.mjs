import test from "node:test";
import assert from "node:assert/strict";
import viteConfig from "../vite.config.js";

test("deployment metadata uses the supplied origin without inventing a domain", () => {
  const previous = process.env.VITE_SITE_URL;
  try {
    process.env.VITE_SITE_URL = "";
    const local = viteConfig({ mode: "test" }).plugins.find(p => p.name === "portfolio-metadata");
    assert.equal(local.transformIndexHtml("<head></head>"), "<head></head>");
    process.env.VITE_SITE_URL = "https://portfolio.example/";
    const published = viteConfig({ mode: "test" }).plugins.find(p => p.name === "portfolio-metadata");
    const result = published.transformIndexHtml('<meta property="og:image" content="/og-image.png">');
    assert.match(result.html, /https:\/\/portfolio.example\/og-image.png/);
    assert.ok(result.tags.some(tag => tag.attrs.rel === "canonical" && tag.attrs.href === "https://portfolio.example/"));
    const emitted = [];
    published.generateBundle.call({ emitFile: file => emitted.push(file) });
    assert.equal(emitted[0].fileName, "sitemap.xml");
    assert.match(emitted[0].source, /<loc>https:\/\/portfolio.example\/<\/loc>/);
    process.env.VITE_SITE_URL = "http://portfolio.example";
    assert.throws(() => viteConfig({ mode: "test" }), /HTTPS/);
  } finally {
    if (previous === undefined) delete process.env.VITE_SITE_URL;
    else process.env.VITE_SITE_URL = previous;
  }
});
