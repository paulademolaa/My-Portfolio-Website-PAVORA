// Writes public/sitemap.xml and public/robots.txt from your pages and projects.
// Runs on every build (see "build" in package.json), so new projects are added automatically.
import { writeFileSync } from "node:fs";
import { site } from "../src/data/site.js";
import { projects } from "../src/data/projects.js";

const base = site.url.replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

const pages = [
  { path: "/", priority: "1.0" },
  { path: "/work", priority: "0.9" },
  { path: "/services", priority: "0.8" },
  { path: "/about", priority: "0.7" },
  { path: "/contact", priority: "0.7" },
  { path: "/faq", priority: "0.5" },
  ...projects.map((p) => ({ path: `/work/${p.slug}`, priority: "0.8" })),
  ...projects.filter((p) => p.guidelines).map((p) => ({ path: `/work/${p.slug}/guidelines`, priority: "0.6" })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${base}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${base}/sitemap.xml
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), sitemap);
writeFileSync(new URL("../public/robots.txt", import.meta.url), robots);
console.log(`SEO files written: ${pages.length} pages in sitemap.xml, plus robots.txt`);
