import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const STATIC_DIRS = [
  "css",
  "js",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

const STATIC_FILES = [
  "index.html",
  "404.html",
  "favicon.svg",
  "robots.txt",
  "sitemap.xml",
  "sitemap-index.xml",
  "e8b4c2a19d7f46b38c10a5e2d74f9b31.txt"
];

function copyDirRecursive(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST, { recursive: true });

  for (const file of STATIC_FILES) {
    const src = path.join(ROOT, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(DIST, file));
    }
  }

  for (const dir of STATIC_DIRS) {
    copyDirRecursive(path.join(ROOT, dir), path.join(DIST, dir));
  }

  console.log("Static production build completed -> dist/");
}

main();
