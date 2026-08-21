// scripts/generate-sitemap.js
const fs = require("fs");
const baseUrl = "https://saleszium.com";

const staticPaths = [
  "/",
  "/features",
  "/about",
  "/pricing",
  "/book-demo",
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPaths
    .map(
      (path) => `
    <url>
      <loc>${baseUrl}${path}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>${path === "/" ? "1.0" : "0.8"}</priority>
    </url>`
    )
    .join("")}
</urlset>`;

fs.writeFileSync("public/sitemap.xml", sitemap);

console.log("✅ Sitemap generated successfully!");
