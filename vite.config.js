import { defineConfig } from "vite";
import { projects } from "./src/content.js";
import { render, origin, route } from "./src/render.js";

export default defineConfig({
  appType: "mpa",
  plugins: [
    {
      name: "portfolio-pages",
      transformIndexHtml: { order: "pre", handler: render },
      handleHotUpdate({ file, server }) {
        if (file.includes("/src/partials/")) server.ws.send({ type: "full-reload" });
      },
      generateBundle() {
        const urls = ["/", ...projects.map(route)].map(
          (path) => `<url><loc>${origin}${path}</loc></url>`,
        );
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
        });
      },
    },
  ],
  build: {
    rollupOptions: {
      input: ["index.html", "404.html", ...projects.map((p) => route(p).slice(1) + "index.html")],
    },
  },
});
