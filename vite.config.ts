import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Rotas públicas indexáveis. A 404 fica de fora de propósito.
const PUBLIC_ROUTES = [
  { path: "/", priority: "1.0" },
  { path: "/projects", priority: "0.9" },
  { path: "/career", priority: "0.8" },
  { path: "/contact", priority: "0.7" },
  { path: "/articles", priority: "0.6" },
  { path: "/social-networks", priority: "0.5" },
];

/**
 * Gera sitemap.xml e robots.txt e injeta canonical/og:url no index.html
 * a partir de VITE_SITE_URL (definida em .env ou no painel da hospedagem).
 */
function seoPlugin(siteUrl: string | undefined): Plugin {
  const base = siteUrl?.replace(/\/$/, "");

  return {
    name: "portfolio-seo",
    transformIndexHtml() {
      if (!base) return [];
      return [
        {
          tag: "link",
          attrs: { rel: "canonical", href: base },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:url", content: base },
          injectTo: "head",
        },
      ];
    },
    generateBundle() {
      if (!base) {
        this.warn(
          "VITE_SITE_URL não definida: sitemap.xml e canonical não foram gerados."
        );
      }

      const today = new Date().toISOString().slice(0, 10);

      if (base) {
        const urls = PUBLIC_ROUTES.map(
          ({ path, priority }) =>
            `  <url>\n    <loc>${base}${path === "/" ? "" : path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
        ).join("\n");

        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ""}`,
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    plugins: [react(), seoPlugin(env.VITE_SITE_URL)],
  };
});
