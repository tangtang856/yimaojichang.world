import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";
import { LAST_UPDATED, SITE_DOMAIN, renderPage } from "../src/site/layout.js";
import { buildArticlePages } from "../src/site/pages-articles.js";
import { buildBrandPages } from "../src/site/pages-brands.js";
import { buildCorePages } from "../src/site/pages-core.js";

const ROOT = process.cwd();

function ensureDir(filePath: string) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function main() {
  const allPages = [...buildCorePages(), ...buildBrandPages(), ...buildArticlePages()];

  for (const page of allPages) {
    const html = renderPage(page.meta, page.body);
    const outFile = path.join(ROOT, page.meta.outputPath);
    ensureDir(outFile);
    fs.writeFileSync(outFile, html, "utf-8");
  }

  // 同步生成 js/airports-data.js 与 js/nodes-data.js（供 compare.js 与 nodes-widget.js 使用）
  const airportsJs = `// 自动同步自 src/data/airports.ts，请勿手动重复维护价格\nwindow.YIMAO_AIRPORTS = ${JSON.stringify(AIRPORTS, null, 2)};\n`;
  fs.writeFileSync(path.join(ROOT, "js/airports-data.js"), airportsJs, "utf-8");

  const benchmarksJson = fs.readFileSync(path.join(ROOT, "src/data/node-benchmarks.json"), "utf-8");
  const nodesJs = `// 自动同步自 src/data/node-benchmarks.json\nwindow.YIMAO_BENCHMARKS = ${benchmarksJson.trim()};\n`;
  fs.writeFileSync(path.join(ROOT, "js/nodes-data.js"), nodesJs, "utf-8");

  // 同步生成 js/search-index.js（仅包含公开非 noindex 页面）
  const searchEntries = allPages
    .filter((p) => !p.meta.noindex)
    .map((p) => ({
      title: p.meta.h1,
      path: p.meta.outputPath,
      category: p.meta.searchCategory || "站内内容",
      keywords: p.meta.searchKeywords || p.meta.title
    }));
  const searchJs = `window.YIMAO_SEARCH_INDEX = ${JSON.stringify(searchEntries, null, 2)};\n`;
  fs.writeFileSync(path.join(ROOT, "js/search-index.js"), searchJs, "utf-8");

  // 生成 sitemap.xml（排除 noindex、404 与重复 URL）
  const publicPages = allPages.filter((p) => !p.meta.noindex);
  const urlItems = publicPages
    .map((p) => {
      const loc =
        p.meta.canonicalPath === "/"
          ? `${SITE_DOMAIN}/`
          : `${SITE_DOMAIN}${p.meta.canonicalPath}`;
      const lastmod = p.meta.modifiedTime || LAST_UPDATED;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlItems}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf-8");

  // 生成 sitemap-index.xml
  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${SITE_DOMAIN}/sitemap.xml</loc>\n    <lastmod>${LAST_UPDATED}</lastmod>\n  </sitemap>\n</sitemapindex>\n`;
  fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf-8");

  // 生成 robots.txt（允许抓取公开页面与静态资源）
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_DOMAIN}/sitemap-index.xml\nSitemap: ${SITE_DOMAIN}/sitemap.xml\n`;
  fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf-8");

  console.log(`Generated ${allPages.length} HTML pages (${publicPages.length} indexable).`);
}

main();
