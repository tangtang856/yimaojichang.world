import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAIN = "https://yimaojichang.world";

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

function main() {
  const htmlFiles = collectHtmlFiles(ROOT);
  const errors: string[] = [];
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();

  for (const filePath of htmlFiles) {
    const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
    const html = fs.readFileSync(filePath, "utf-8");

    // 1. 缺失或重复 Title
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`[Missing Title] ${relPath}`);
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) {
        errors.push(`[Duplicate Title] "${t}" in ${relPath} and ${titles.get(t)}`);
      } else {
        titles.set(t, relPath);
      }
    }

    // 2. 缺失或重复 Description
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`[Missing Description] ${relPath}`);
    } else {
      const d = descMatch[1].trim();
      if (descriptions.has(d)) {
        errors.push(`[Duplicate Description] "${d}" in ${relPath} and ${descriptions.get(d)}`);
      } else {
        descriptions.set(d, relPath);
      }
    }

    // 2.5 缺失 Keywords（全站 TDK 完整度校验）
    const kwMatch = html.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);
    if (!kwMatch || !kwMatch[1].trim()) {
      errors.push(`[Missing Keywords] ${relPath}`);
    }
    const h1Matches = html.match(/<h1[\s>]/gi) || [];
    if (h1Matches.length !== 1) {
      errors.push(`[H1 Count=${h1Matches.length}] ${relPath}`);
    }

    // 4. Canonical 检查
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonicalMatch || !canonicalMatch[1].startsWith(DOMAIN)) {
      errors.push(`[Invalid Canonical] ${relPath} -> ${canonicalMatch?.[1] || "missing"}`);
    }
    if (/localhost|127\.0\.0\.1|example\.com/i.test(canonicalMatch?.[1] || "")) {
      errors.push(`[Test Domain in Canonical] ${relPath}`);
    }

    // 5. Robots Meta 检查
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robotsMatch) {
      errors.push(`[Missing Robots Meta] ${relPath}`);
    } else if (relPath === "404.html" && !robotsMatch[1].includes("noindex")) {
      errors.push(`[404 Must Be noindex] ${relPath}`);
    }

    // 6. 未替换变量检查
    if (/\{\{[^}]+\}\}/.test(html)) {
      errors.push(`[Unreplaced Template Variable] ${relPath}`);
    }

    // 7. 严格相对路径检查（禁止 href="/" 或 src="/" 根绝对路径，允许外部 https://、mailto:、#锚点）
    const attrMatches = html.matchAll(/\b(?:href|src)="([^"]+)"/gi);
    for (const m of attrMatches) {
      const val = m[1];
      if (val.startsWith("/")) {
        errors.push(`[Root-Absolute Path Forbidden] ${relPath}: "${val}"`);
      }
    }

    // 8. JSON-LD Schema 检查
    const schemaMatches = html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
    for (const sm of schemaMatches) {
      try {
        const parsed = JSON.parse(sm[1]);
        if (!parsed["@context"] || !parsed["@type"]) {
          errors.push(`[Invalid Schema Fields] ${relPath}`);
        }
      } catch (err) {
        errors.push(`[Invalid JSON-LD] ${relPath}: ${(err as Error).message}`);
      }
    }
  }

  // 9. Sitemap 检查
  const sitemapPath = path.join(ROOT, "sitemap.xml");
  const sitemapIndexPath = path.join(ROOT, "sitemap-index.xml");
  if (!fs.existsSync(sitemapPath) || !fs.existsSync(sitemapIndexPath)) {
    errors.push("[Missing Sitemap Files]");
  } else {
    const sm = fs.readFileSync(sitemapPath, "utf-8");
    if (sm.includes("404.html") || sm.includes("localhost")) {
      errors.push("[Invalid URL in sitemap.xml]");
    }
  }

  console.log(`SEO Audit scanned ${htmlFiles.length} HTML files.`);
  if (errors.length > 0) {
    console.error("SEO Audit FAILED:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("SEO Audit PASSED (0 errors).");
}

main();
