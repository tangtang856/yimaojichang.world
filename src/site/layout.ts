export const SITE_DOMAIN = "https://yimaojichang.world";
export const SITE_NAME = "一毛机场";
export const SITE_FULL_NAME = "一毛机场资讯";
export const LAST_UPDATED = "2026-12-01";

export interface BreadcrumbItem {
  name: string;
  /** 相对于网站根目录的路径，例如 "index.html" 或 "recommend/index.html" */
  path: string;
}

export interface PageMeta {
  /** 相对于根目录的输出路径，例如 "index.html" 或 "recommend/budget/index.html" */
  outputPath: string;
  /** 用于 canonical 与 sitemap 的规范 URL 路径，例如 "/" 或 "/recommend/budget/" */
  canonicalPath: string;
  title: string;
  description: string;
  keywords?: string;
  h1: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  breadcrumbs?: BreadcrumbItem[];
  navKey?: "home" | "recommend" | "ranking" | "review" | "compare" | "guides" | "blog" | "glossary";
  extraSchemas?: Record<string, unknown>[];
  extraScripts?: string[];
  searchCategory?: string;
  searchKeywords?: string;
}

export function getDepth(outputPath: string): number {
  const parts = outputPath.split("/").filter(Boolean);
  return Math.max(0, parts.length - 1);
}

export function getRootPrefix(depth: number): string {
  return depth === 0 ? "" : "../".repeat(depth);
}

export function rel(depth: number, targetRelToRoot: string): string {
  const clean = targetRelToRoot.replace(/^\/+/, "");
  return getRootPrefix(depth) + clean;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toCanonicalUrl(canonicalPath: string): string {
  if (canonicalPath === "/") return `${SITE_DOMAIN}/`;
  const normalized = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
  return `${SITE_DOMAIN}${normalized}`;
}

export function renderPage(meta: PageMeta, mainContentHtml: string): string {
  const depth = getDepth(meta.outputPath);
  const rootPrefix = getRootPrefix(depth);
  const canonicalUrl = toCanonicalUrl(meta.canonicalPath);
  const robotsContent = meta.noindex ? "noindex, nofollow" : "index, follow";
  const ogType = meta.ogType || "website";

  const schemas: Record<string, unknown>[] = [];
  if (!meta.noindex) {
    if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: meta.breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: toCanonicalUrl(
            b.path === "index.html" ? "/" : `/${b.path.replace(/\/index\.html$/, "/")}`
          )
        }))
      });
    }
    if (meta.extraSchemas) {
      schemas.push(...meta.extraSchemas);
    }
  }

  const schemaScripts = schemas
    .map(
      (s) =>
        `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2)
          .split("\n")
          .map((l) => `  ${l}`)
          .join("\n")}\n  </script>`
    )
    .join("\n");

  const navItems: { key: PageMeta["navKey"]; label: string; path: string }[] = [
    { key: "home", label: "首页", path: "index.html" },
    { key: "recommend", label: "机场推荐", path: "recommend/index.html" },
    { key: "ranking", label: "机场排行", path: "ranking/overall/index.html" },
    { key: "review", label: "机场评测", path: "review/index.html" },
    { key: "compare", label: "机场对比", path: "compare/index.html" },
    { key: "guides", label: "使用教程", path: "guides/index.html" },
    { key: "blog", label: "博客文章", path: "blog/index.html" }
  ];

  const navHtml = navItems
    .map((item) => {
      const cls = meta.navKey === item.key ? ' class="active"' : "";
      return `<a href="${rel(depth, item.path)}"${cls}>${escapeHtml(item.label)}</a>`;
    })
    .join("\n          ");

  const breadcrumbHtml =
    meta.breadcrumbs && meta.breadcrumbs.length > 0
      ? `<div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航">
        ${meta.breadcrumbs
          .map((b, i) => {
            if (i === meta.breadcrumbs!.length - 1) {
              return `<span aria-current="page">${escapeHtml(b.name)}</span>`;
            }
            return `<a href="${rel(depth, b.path)}">${escapeHtml(b.name)}</a> <span aria-hidden="true">/</span>`;
          })
          .join("\n        ")}
      </nav>
    </div>`
      : "";

  const extraScriptTags = (meta.extraScripts || [])
    .map((s) => `  <script src="${rel(depth, s)}" defer></script>`)
    .join("\n");

  const keywordsContent = meta.keywords || (meta.searchKeywords ? meta.searchKeywords.trim().replace(/\s+/g, ", ") : "机场推荐, 机场节点, 性价比机场, 一毛机场");

  return `<!DOCTYPE html>
<html lang="zh-CN" data-root="${rootPrefix}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(meta.title)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}">
  <meta name="keywords" content="${escapeHtml(keywordsContent)}">
  <meta name="robots" content="${robotsContent}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${SITE_FULL_NAME}">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:title" content="${escapeHtml(meta.title)}">
  <meta property="og:description" content="${escapeHtml(meta.description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(meta.title)}">
  <meta name="twitter:description" content="${escapeHtml(meta.description)}">
  <link rel="icon" type="image/svg+xml" href="${rel(depth, "favicon.svg")}">
  <link rel="stylesheet" href="${rel(depth, "css/style.css")}">
${schemaScripts}
</head>
<body>
  <a class="skip-link" href="#main-content">跳至主要内容</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="site-logo" href="${rel(depth, "index.html")}">
        <span class="logo-mark" aria-hidden="true">毛</span>
        <span>${SITE_NAME}</span>
      </a>
      <nav class="main-nav" id="main-nav" aria-label="主导航">
          ${navHtml}
      </nav>
      <div class="header-actions">
        <button type="button" class="btn btn-primary btn-sm contact-header-btn" id="contact-open-btn" aria-label="联络我们">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <span>联络我们</span>
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="search-open-btn" aria-label="站内搜索">搜索</button>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-controls="main-nav">菜单</button>
      </div>
    </div>
  </header>

  <main id="main-content">
    ${breadcrumbHtml}
    ${mainContentHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3 class="footer-heading">${SITE_FULL_NAME}（yimaojichang.world）</h3>
          <p style="font-size:0.9rem;color:#94a3b8;margin-bottom:0.75rem;">专注于机场节点、性价比方案、VPN 协议科普与客户端教程的中文资讯站。所有品牌参数优先核对官方公开文档，未测速或未核实项均如实标注。</p>
          <p style="font-size:0.84rem;color:#94a3b8;margin:0;">最后更新日期：${LAST_UPDATED}</p>
        </div>
        <div>
          <h3 class="footer-heading">核心栏目</h3>
          <ul class="footer-links">
            <li><a href="${rel(depth, "recommend/index.html")}">机场推荐专题</a></li>
            <li><a href="${rel(depth, "ranking/overall/index.html")}">综合排行榜</a></li>
            <li><a href="${rel(depth, "ranking/value/index.html")}">性价比排行榜</a></li>
            <li><a href="${rel(depth, "compare/index.html")}">横向对比工具</a></li>
            <li><a href="${rel(depth, "guides/index.html")}">客户端教程中心</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">资讯与百科</h3>
          <ul class="footer-links">
            <li><a href="${rel(depth, "airport/index.html")}">品牌资料库</a></li>
            <li><a href="${rel(depth, "review/index.html")}">独立评测</a></li>
            <li><a href="${rel(depth, "blog/index.html")}">选购指南文章</a></li>
            <li><a href="${rel(depth, "glossary/index.html")}">术语知识百科</a></li>
            <li><a href="${rel(depth, "sitemap-index.xml")}">Sitemap 索引</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">规范与声明</h3>
          <ul class="footer-links">
            <li><a href="${rel(depth, "editorial-policy/index.html")}">编辑政策与评分标准</a></li>
            <li><a href="${rel(depth, "about/index.html")}">关于我们</a></li>
            <li><a href="${rel(depth, "contact/index.html")}">联系方式</a></li>
            <li><a href="${rel(depth, "privacy-policy/index.html")}">隐私政策</a></li>
            <li><a href="${rel(depth, "disclaimer/index.html")}">免责声明</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 ${SITE_FULL_NAME} · ${SITE_DOMAIN}</span>
        <span>内容仅供网络技术学习与公开资料参考，不构成任何商业背书。</span>
      </div>
    </div>
  </footer>

  <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title">
    <div class="search-dialog">
      <div class="search-input-row">
        <span id="search-dialog-title" class="tag tag-blue">站内检索</span>
        <input type="search" id="search-input" placeholder="输入关键词：机场推荐、性价比、Clash、WireGuard..." aria-label="搜索全站内容">
        <button type="button" class="btn btn-secondary btn-sm" id="search-close-btn">关闭</button>
      </div>
      <div class="search-results" id="search-results"></div>
    </div>
  </div>

  <div class="search-overlay" id="contact-overlay" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title">
    <div class="contact-dialog">
      <div class="contact-dialog-head">
        <div>
          <span class="tag tag-green">官方联络通道</span>
          <h2 id="contact-dialog-title">联络一毛机场资讯编辑部</h2>
          <p class="contact-dialog-sub">品牌收录与参数勘误 · 商务合作对接 · 选型与客户端咨询</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="contact-close-btn" aria-label="关闭联络窗口">关闭</button>
      </div>
      <div class="contact-dialog-body">
        <p class="contact-lead">若您希望提交套餐价格变动、直达链接/优惠码勘误，或咨询机场品牌收录与商务测评合作，欢迎通过以下唯一官方认证渠道直接与我们取得联系。</p>
        <div class="contact-channel-grid">
          <div class="contact-channel-card">
            <div>
              <div class="contact-channel-top">
                <span class="contact-icon-badge contact-icon-gmail" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <div>
                  <p class="contact-channel-name">Gmail 官方邮箱</p>
                  <p class="contact-channel-role">商务合作 · 深度评测 · 正式勘误函</p>
                </div>
              </div>
            </div>
            <span class="contact-channel-value">xintangtang888@gmail.com</span>
            <div class="contact-channel-actions">
              <a class="btn btn-gmail btn-sm" href="mailto:xintangtang888@gmail.com">发送 Gmail 邮件</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="xintangtang888@gmail.com">复制邮箱</button>
            </div>
          </div>
          <div class="contact-channel-card">
            <div>
              <div class="contact-channel-top">
                <span class="contact-icon-badge contact-icon-tlg" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </span>
                <div>
                  <p class="contact-channel-name">Telegram 官方账号</p>
                  <p class="contact-channel-role">即时沟通 · 节点异常反馈 · 快速对接</p>
                </div>
              </div>
            </div>
            <span class="contact-channel-value">@xintangtang</span>
            <div class="contact-channel-actions">
              <a class="btn btn-telegram btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">前往 Telegram 对话</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="@xintangtang">复制账号</button>
            </div>
          </div>
        </div>
        <div class="contact-dialog-foot">
          <span>安全提示：请认准官方邮箱与唯一 Telegram 用户名，谨防假冒账号。</span>
          <a href="${rel(depth, "contact/index.html")}">查看完整联络说明 →</a>
        </div>
      </div>
    </div>
  </div>

  <button type="button" class="back-to-top" id="back-to-top-btn" aria-label="回到顶部">↑ 顶部</button>
  <script src="${rel(depth, "js/search-index.js")}" defer></script>
  <script src="${rel(depth, "js/app.js")}" defer></script>
${extraScriptTags}
</body>
</html>
`;
}
