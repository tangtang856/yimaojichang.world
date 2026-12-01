import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";

const ROOT = process.cwd();
const EXCLUDE_DIRS = new Set(["node_modules", ".git", "dist", "src", "scripts", "docs"]);

function collectHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue;
      results.push(...collectHtmlFiles(path.join(dir, entry.name)));
    } else if (entry.name.endsWith(".html")) {
      results.push(path.join(dir, entry.name));
    }
  }
  return results;
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function main() {
  const htmlFiles = collectHtmlFiles(ROOT);
  const errors: string[] = [];
  const mainBodies = new Map<string, string>();

  // 1. 验证数据库字段完整性
  for (const a of AIRPORTS) {
    if (!a.id || !a.name || !a.slug || !a.description || a.plans.length === 0) {
      errors.push(`[Invalid Airport Record] ${a.id}`);
    }
    if (a.sources.length === 0) {
      errors.push(`[Missing Sources in Airport] ${a.id}`);
    }
  }

  // 2. 验证每页正文非空且无重复文章
  for (const filePath of htmlFiles) {
    const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
    const html = fs.readFileSync(filePath, "utf-8");

    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const bodyText = stripTags(mainMatch ? mainMatch[1] : html);

    if (bodyText.length < 120) {
      errors.push(`[Blank or Thin Page (${bodyText.length} chars)] ${relPath}`);
    }

    if (relPath !== "404.html") {
      if (mainBodies.has(bodyText)) {
        errors.push(`[Duplicate Page Content] ${relPath} duplicates ${mainBodies.get(bodyText)}`);
      } else {
        mainBodies.set(bodyText, relPath);
      }
    }

    // 禁止出现占位符或虚构测速话术
    if (/Lorem ipsum|TODO:|TBD|待补充占位/i.test(bodyText)) {
      errors.push(`[Placeholder Text Detected] ${relPath}`);
    }
  }

  // 3. 验证 Sitemap 中所有 URL 对应静态文件存在，且不包含 noindex 页面
  const sitemapXml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf-8");
  const locs = [...sitemapXml.matchAll(/<loc>(https:\/\/yimaojichang\.world([^<]*))<\/loc>/g)];
  const seenLocs = new Set<string>();

  for (const m of locs) {
    const fullUrl = m[1];
    const urlPath = m[2];
    if (seenLocs.has(fullUrl)) {
      errors.push(`[Duplicate Sitemap URL] ${fullUrl}`);
    }
    seenLocs.add(fullUrl);

    const diskPath =
      urlPath === "/" || urlPath === ""
        ? path.join(ROOT, "index.html")
        : path.join(ROOT, urlPath.replace(/^\/+/, ""), "index.html");

    if (!fs.existsSync(diskPath)) {
      errors.push(`[Sitemap URL Missing on Disk] ${fullUrl} -> ${diskPath}`);
    } else {
      const content = fs.readFileSync(diskPath, "utf-8");
      if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(content)) {
        errors.push(`[Noindex Page in Sitemap] ${fullUrl}`);
      }
    }
  }

  console.log(`Content Validator checked ${htmlFiles.length} HTML files and ${seenLocs.size} sitemap URLs.`);
  if (errors.length > 0) {
    console.error("Content Validation FAILED:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("Content Validation PASSED (0 errors).");
}

main();
