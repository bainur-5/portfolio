import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL = "" } = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = VITE_SITE_URL ? new URL(VITE_SITE_URL).origin : "";
  if (siteUrl && !siteUrl.startsWith("https://")) throw new Error("VITE_SITE_URL must use HTTPS");
  return {
    plugins: [react(), tailwindcss(), {
      name: "portfolio-metadata",
      transformIndexHtml(html) {
        if (!siteUrl) return html;
        return {
          html: html.replaceAll('content="/og-image.png"', `content="${siteUrl}/og-image.png"`),
          tags: [
            { tag: "link", attrs: { rel: "canonical", href: `${siteUrl}/` }, injectTo: "head" },
            { tag: "meta", attrs: { property: "og:url", content: `${siteUrl}/` }, injectTo: "head" },
          ],
        };
      },
      generateBundle() {
        if (!siteUrl) return;
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>` });
      },
    }],
  };
});
