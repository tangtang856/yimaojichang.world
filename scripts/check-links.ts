import fs from "node:fs";
import path from "node:path";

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

function main() {
  const htmlFiles = collectHtmlFiles(ROOT);
  const errors: string[] = [];
  const incomingLinks = new Map<string, number>();

  for (const f of htmlFiles) {
    incomingLinks.set(path.resolve(f), 0);
  }

  for (const filePath of htmlFiles) {
    const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
    const dir = path.dirname(filePath);
    const html = fs.readFileSync(filePath, "utf-8");

    const attrMatches = html.matchAll(/\b(?:href|src)="([^"]+)"/gi);
    for (const m of attrMatches) {
      const target = m[1].split("#")[0].split("?")[0].trim();
      if (
        !target ||
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("mailto:") ||
        target.startsWith("tel:") ||
        target.startsWith("data:")
      ) {
        continue;
      }

      if (target.startsWith("/")) {
        errors.push(`[Forbidden Root-Absolute Link] ${relPath} -> ${target}`);
        continue;
      }

      const resolved = path.resolve(dir, target);
      if (!fs.existsSync(resolved)) {
        errors.push(`[Broken Internal Link] ${relPath} -> ${target}`);
      } else if (incomingLinks.has(resolved) && resolved !== path.resolve(filePath)) {
        incomingLinks.set(resolved, (incomingLinks.get(resolved) || 0) + 1);
      }
    }
  }

  // 检查孤岛页面（除 index.html 与 404.html 之外，每页至少应有 1 个站内入口）
  for (const [absPath, count] of incomingLinks.entries()) {
    const relPath = path.relative(ROOT, absPath).replace(/\\/g, "/");
    if (relPath !== "index.html" && relPath !== "404.html" && count === 0) {
      errors.push(`[Orphan Page (0 incoming internal links)] ${relPath}`);
    }
  }

  console.log(`Link Checker verified ${htmlFiles.length} HTML files.`);
  if (errors.length > 0) {
    console.error("Link Check FAILED:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("Link Check PASSED (0 broken links, 0 orphan pages).");
}

main();
