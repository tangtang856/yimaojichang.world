import { AIRPORTS } from "../data/airports.js";
import { BLOG_DATA_1 } from "./data-blog-1.js";
import { BLOG_DATA_2 } from "./data-blog-2.js";
import { GUIDES_DATA } from "./data-guides.js";
import { LAST_UPDATED, SITE_DOMAIN, SITE_FULL_NAME, escapeHtml, rel } from "./layout.js";
import { BuiltPage } from "./pages-core.js";

export interface ArticleDef {
  slug: string;
  title: string;
  desc: string;
  h1: string;
  kw: string;
  summary: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  relatedLinks: { label: string; path: string }[];
  sources: string[];
}

interface ArticleNavContext {
  index: number;
  total: number;
  prev?: { slug: string; h1: string; subLabel?: string };
  next: { slug: string; h1: string; subLabel?: string };
  sameTopicPeers: { slug: string; h1: string }[];
}

function renderArticlePage(
  sectionKey: "guides" | "blog" | "glossary",
  sectionLabel: string,
  navKey: "guides" | "blog" | "glossary",
  schemaType: "Article" | "BlogPosting",
  art: ArticleDef,
  navCtx: ArticleNavContext
): BuiltPage {
  const d = 2;
  const outputPath = `${sectionKey}/${art.slug}/index.html`;
  const canonicalPath = `/${sectionKey}/${art.slug}/`;

  // 合并手动关联与同专题自动延伸链接（去重）
  const seenPaths = new Set(art.relatedLinks.map((l) => l.path));
  const autoPeers = navCtx.sameTopicPeers
    .map((p) => ({ label: p.h1, path: `${sectionKey}/${p.slug}/index.html` }))
    .filter((p) => !seenPaths.has(p.path))
    .slice(0, 3);

  // 为每篇文章轮换匹配 3 家收录品牌作为顺手对照内链
  const brandStart = navCtx.index % AIRPORTS.length;
  const matchedBrands = [0, 1, 2].map((offset) => AIRPORTS[(brandStart + offset) % AIRPORTS.length]);

  const prevHtml = navCtx.prev
    ? `<a class="pager-card" href="${rel(d, `${sectionKey}/${navCtx.prev.slug}/index.html`)}">
              <span class="pager-dir">← 上一篇${navCtx.prev.subLabel ? ` · ${escapeHtml(navCtx.prev.subLabel)}` : ""}</span>
              <span class="pager-title">${escapeHtml(navCtx.prev.h1)}</span>
            </a>`
    : `<a class="pager-card" href="${rel(d, `${sectionKey}/index.html`)}">
              <span class="pager-dir">← 返回目录</span>
              <span class="pager-title">查看全部${escapeHtml(sectionLabel)}（共 ${navCtx.total} 篇）</span>
            </a>`;

  const nextHtml = `<a class="pager-card pager-next" href="${rel(d, `${sectionKey}/${navCtx.next.slug}/index.html`)}">
              <span class="pager-dir">下一篇${navCtx.next.subLabel ? ` · ${escapeHtml(navCtx.next.subLabel)}` : ""} →</span>
              <span class="pager-title">${escapeHtml(navCtx.next.h1)}</span>
            </a>`;

  return {
    meta: {
      outputPath,
      canonicalPath,
      title: art.title,
      description: art.desc,
      h1: art.h1,
      navKey,
      ogType: "article",
      publishedTime: LAST_UPDATED,
      modifiedTime: LAST_UPDATED,
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: sectionLabel, path: `${sectionKey}/index.html` },
        { name: art.h1, path: outputPath }
      ],
      extraSchemas: [
        {
          "@context": "https://schema.org",
          "@type": schemaType,
          headline: art.h1,
          description: art.desc,
          datePublished: LAST_UPDATED,
          dateModified: LAST_UPDATED,
          author: { "@type": "Organization", name: SITE_FULL_NAME },
          publisher: { "@type": "Organization", name: SITE_FULL_NAME },
          mainEntityOfPage: `${SITE_DOMAIN}${canonicalPath}`
        }
      ],
      searchCategory: sectionLabel,
      searchKeywords: art.kw
    },
    body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">${escapeHtml(sectionLabel)}</span>
            <span class="tag">第 ${navCtx.index + 1} / ${navCtx.total} 篇</span>
            <span class="tag">更新日期：${LAST_UPDATED}</span>
          </div>
          <h1>${escapeHtml(art.h1)}</h1>
          <div class="callout">
            <span class="callout-title">核心结论</span>
            <p style="margin:0;">${escapeHtml(art.summary)}</p>
          </div>

          ${art.sections
            .map(
              (sec, idx) => `<h2 id="sec-${idx + 1}">${escapeHtml(sec.heading)}</h2>
          ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ")}
          ${
            sec.bullets && sec.bullets.length > 0
              ? `<ul>\n            ${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n            ")}\n          </ul>`
              : ""
          }`
            )
            .join("\n\n          ")}

          <h2>参考与信息来源</h2>
          <ul>
            ${art.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("\n            ")}
          </ul>

          <div class="card-muted" style="margin-top:1.5rem;">
            <strong>延伸阅读与站内关联推荐：</strong>
            <ul style="margin:0.5rem 0 0;">
              ${art.relatedLinks.map((l) => `<li><a href="${rel(d, l.path)}">${escapeHtml(l.label)}</a></li>`).join("\n              ")}
              ${autoPeers.map((l) => `<li><a href="${rel(d, l.path)}">同专题推荐：${escapeHtml(l.label)}</a></li>`).join("\n              ")}
            </ul>
          </div>

          <nav class="article-pager" aria-label="文章连续阅读导航">
            ${prevHtml}
            ${nextHtml}
          </nav>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>本文目录</h3>
            <ul class="sidebar-list">
              ${art.sections.map((sec, idx) => `<li><a href="#sec-${idx + 1}">${escapeHtml(sec.heading)}</a></li>`).join("\n              ")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>顺手对比参考品牌</h3>
            <ul class="sidebar-list">
              ${matchedBrands
                .map(
                  (b) =>
                    `<li><a href="${rel(d, `airport/${b.slug}/index.html`)}">${escapeHtml(b.name)}</a>（<a href="${rel(d, `review/${b.slug}/index.html`)}">评测</a>）</li>`
                )
                .join("\n              ")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>快捷导航入口</h3>
            <ul class="sidebar-list">
              <li><a href="${rel(d, `${sectionKey}/index.html`)}">返回${escapeHtml(sectionLabel)}目录</a></li>
              <li><a href="${rel(d, "recommend/index.html")}">按场景查看推荐专题</a></li>
              <li><a href="${rel(d, "ranking/value/index.html")}">性价比每 GB 排行榜</a></li>
              <li><a href="${rel(d, "compare/index.html")}">14 家机场横向对比</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>`
  };
}

export function buildArticlePages(): BuiltPage[] {
  const pages: BuiltPage[] = [];

  // 1. 教程中心 (/guides/ + 30 篇教程)
  const guideIdxDepth = 1;
  const guidePlatforms = [...new Set(GUIDES_DATA.map((g) => g.platformGroup))];

  pages.push({
    meta: {
      outputPath: "guides/index.html",
      canonicalPath: "/guides/",
      title: `全平台客户端使用教程中心（共 ${GUIDES_DATA.length} 篇）- Windows、Android、iOS、macOS 与软路由 | 一毛机场`,
      description: `汇总 ${GUIDES_DATA.length} 篇客户端配置与排障教程，全面覆盖 Windows、Android、iOS、macOS、Linux、OpenWrt 软路由及常见网络异常排查。`,
      h1: `全平台客户端使用教程中心（共 ${GUIDES_DATA.length} 篇）`,
      navKey: "guides",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "使用教程", path: "guides/index.html" }
      ],
      searchCategory: "使用教程",
      searchKeywords: "客户端教程 Clash Verge v2rayNG Shadowrocket sing-box OpenClash"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>全平台客户端使用教程中心（共 ${GUIDES_DATA.length} 篇）</h1>
        <p class="section-desc" style="margin-bottom:1.25rem;">覆盖 Windows、Android、iOS、macOS、Linux 与软路由全场景，点击下方平台标签可快速筛选对应教程。</p>

        <div class="archive-toolbar">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
            <input type="search" class="archive-search-input" data-archive-search="guides-list" placeholder="输入系统或软件关键词筛选教程（如 Clash、v2rayNG、TUN、Mac）..." aria-label="筛选教程">
            <span class="tag tag-blue" data-archive-count="guides-list">当前显示 ${GUIDES_DATA.length} / ${GUIDES_DATA.length} 篇</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;" data-filter-bar="guides-list">
            <button type="button" class="btn btn-primary btn-sm" data-cat="all">全部（${GUIDES_DATA.length}）</button>
            ${guidePlatforms
              .map((p) => {
                const cnt = GUIDES_DATA.filter((g) => g.platformGroup === p).length;
                return `<button type="button" class="btn btn-secondary btn-sm" data-cat="${escapeHtml(p)}">${escapeHtml(p)}（${cnt}）</button>`;
              })
              .join("\n            ")}
          </div>
        </div>

        <div class="feed-list" id="guides-list">
          ${GUIDES_DATA.map(
            (g) => `<div class="feed-item" data-cat="${escapeHtml(g.platformGroup)}">
            <div>
              <a class="feed-item-title" href="${rel(guideIdxDepth, `guides/${g.slug}/index.html`)}">${escapeHtml(g.h1)}</a>
              <p class="feed-item-desc">${escapeHtml(g.summary)}</p>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;flex-shrink:0;">
              <span class="tag tag-blue">${escapeHtml(g.platformGroup)}</span>
              <a class="btn btn-secondary btn-sm" href="${rel(guideIdxDepth, `guides/${g.slug}/index.html`)}">查看</a>
            </div>
          </div>`
          ).join("\n          ")}
        </div>
      </div>
    </section>`
  });

  for (let i = 0; i < GUIDES_DATA.length; i++) {
    const g = GUIDES_DATA[i];
    const prev = i > 0 ? GUIDES_DATA[i - 1] : undefined;
    const next = GUIDES_DATA[(i + 1) % GUIDES_DATA.length];
    const sameTopicPeers = GUIDES_DATA.filter(
      (item) => item.slug !== g.slug && item.platformGroup === g.platformGroup
    );
    pages.push(
      renderArticlePage("guides", "使用教程", "guides", "Article", g, {
        index: i,
        total: GUIDES_DATA.length,
        prev: prev ? { slug: prev.slug, h1: prev.h1, subLabel: prev.platformGroup } : undefined,
        next: { slug: next.slug, h1: next.h1, subLabel: next.platformGroup },
        sameTopicPeers
      })
    );
  }

  // 2. 博客文章 (/blog/ + 100 篇原创文章)
  const ALL_BLOGS = [...BLOG_DATA_1, ...BLOG_DATA_2];
  const blogIdxDepth = 1;
  const blogCategories = [...new Set(ALL_BLOGS.map((b) => b.category))];

  pages.push({
    meta: {
      outputPath: "blog/index.html",
      canonicalPath: "/blog/",
      title: `博客文章与深度选购指南（共 ${ALL_BLOGS.length} 篇）- 选型避坑、线路原理、AI 与流媒体 | 一毛机场`,
      description: `汇集 ${ALL_BLOGS.length} 篇机场与 VPN 选购攻略、线路协议深度解析、AI 与流媒体场景指南、14 家品牌横评及分流安全实务文章。`,
      h1: `博客文章与深度选购指南（共 ${ALL_BLOGS.length} 篇）`,
      navKey: "blog",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "博客文章", path: "blog/index.html" }
      ],
      searchCategory: "博客文章",
      searchKeywords: "机场选购指南 避坑文章 性价比核算 线路解析 分流规则"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>博客文章与深度选购指南（共 ${ALL_BLOGS.length} 篇）</h1>
        <p class="section-desc" style="margin-bottom:1.25rem;">系统覆盖选型避坑、线路与原理、协议与客户端、AI 与办公、流媒体与影音、14 家品牌对比及分流安全实务，点击标签即可快速按专题过滤。</p>

        <div class="archive-toolbar">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
            <input type="search" class="archive-search-input" data-archive-search="blog-list" placeholder="输入关键词快速过滤 100 篇文章（如 IEPL、ChatGPT、4K、微风网络、倍率）..." aria-label="筛选文章">
            <span class="tag tag-blue" data-archive-count="blog-list">当前显示 ${ALL_BLOGS.length} / ${ALL_BLOGS.length} 篇</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;" data-filter-bar="blog-list">
            <button type="button" class="btn btn-primary btn-sm" data-cat="all">全部文章（${ALL_BLOGS.length}）</button>
            ${blogCategories
              .map((c) => {
                const cnt = ALL_BLOGS.filter((b) => b.category === c).length;
                return `<button type="button" class="btn btn-secondary btn-sm" data-cat="${escapeHtml(c)}">${escapeHtml(c)}（${cnt}）</button>`;
              })
              .join("\n            ")}
          </div>
        </div>

        <div class="feed-list" id="blog-list">
          ${ALL_BLOGS.map(
            (b) => `<div class="feed-item" data-cat="${escapeHtml(b.category)}">
            <div>
              <a class="feed-item-title" href="${rel(blogIdxDepth, `blog/${b.slug}/index.html`)}">${escapeHtml(b.h1)}</a>
              <p class="feed-item-desc">${escapeHtml(b.summary)}</p>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;flex-shrink:0;">
              <span class="tag tag-blue">${escapeHtml(b.category)}</span>
              <a class="btn btn-secondary btn-sm" href="${rel(blogIdxDepth, `blog/${b.slug}/index.html`)}">阅读</a>
            </div>
          </div>`
          ).join("\n          ")}
        </div>
      </div>
    </section>`
  });

  for (let i = 0; i < ALL_BLOGS.length; i++) {
    const b = ALL_BLOGS[i];
    const prev = i > 0 ? ALL_BLOGS[i - 1] : undefined;
    const next = ALL_BLOGS[(i + 1) % ALL_BLOGS.length];
    const sameTopicPeers = ALL_BLOGS.filter(
      (item) => item.slug !== b.slug && item.category === b.category
    );
    pages.push(
      renderArticlePage("blog", "博客文章", "blog", "BlogPosting", b, {
        index: i,
        total: ALL_BLOGS.length,
        prev: prev ? { slug: prev.slug, h1: prev.h1, subLabel: prev.category } : undefined,
        next: { slug: next.slug, h1: next.h1, subLabel: next.category },
        sameTopicPeers
      })
    );
  }

  // 3. 知识百科 / 5 篇术语条目
  const glossaries: ArticleDef[] = [
    {
      slug: "iepl-iplc",
      title: "IEPL 与 IPLC 专线及 VPN 节点基础概念解析 | 一毛机场",
      desc: "解释跨境网络中常见的 IPLC（国际专线）、IEPL（国际以太网专线）与公网直连之间的技术含义与适用前提。",
      h1: "IEPL、IPLC 与跨境节点基础概念",
      kw: "IEPL IPLC 专线 机场节点 vpn节点",
      summary:
        "IPLC 与 IEPL 本质上是运营商提供的跨境点对点私有传输电路，特点是路径可控、不绕行拥堵公网，但租赁成本远高于普通 VPS。",
      sections: [
        {
          heading: "一、术语定义",
          paragraphs: [
            "IPLC（International Private Leased Circuit）即国际私用出租线路，是在两地端到端之间建立物理或逻辑隔离的专线连接。",
            "IEPL（International Ethernet Private Line）则是基于以太网技术的国际专线，在带宽弹性与多点调度上更加灵活。"
          ]
        },
        {
          heading: "二、为什么用户选节点时经常看到这两个词",
          paragraphs: [
            "由于专线不经过常规国际公网拥塞出口，在理论上可以大幅降低晚高峰丢包与延迟抖动。但普通用户无法从客户端表面直接分辨后端是否真走了专线，仍需结合服务商透明度判断。"
          ]
        }
      ],
      relatedLinks: [
        { label: "文章：机场节点线路解析（直连/中转/专线）", path: "blog/iepl-iplc-vs-direct/index.html" },
        { label: "推荐专题：高端专线方案评估", path: "recommend/premium/index.html" }
      ],
      sources: ["通信行业 IPLC / IEPL 标准业务定义"]
    },
    {
      slug: "traffic-multiplier",
      title: "机场节点倍率是什么意思 - 0.5x、1x 与 3x 倍率计费规则说明 | 一毛机场",
      desc: "通俗解释节点倍率（Traffic Multiplier）的扣费机制，以及如何在计算性价比机场时准确折算实际可用流量。",
      h1: "节点倍率与真实可用流量计算规则",
      kw: "节点倍率 流量倍率 性价比机场",
      summary:
        "节点倍率是代理机场用来平衡不同地区昂贵线路成本的计费系数。1x 代表消耗 1GB 扣除 1GB 配额，3x 则代表实际使用 1GB 会从套餐内扣除 3GB。",
      sections: [
        {
          heading: "一、常见倍率设置逻辑",
          paragraphs: [
            "普通直连或低成本冷门节点有时会标为 0.2x 或 0.5x，鼓励用户分流下载任务；常规中转线路多为 1x；高成本专线、冷门原生 IP 或特定高负载节点则可能标为 2x–5x。"
          ]
        },
        {
          heading: "二、对套餐选购的实际影响",
          paragraphs: [
            "如果一个 100GB 月套餐的主力可用节点全为 2x 倍率，那么实际可传输数据量只有 50GB。因此在对比“性价比”时，必须同步考虑常用节点的倍率。"
          ]
        }
      ],
      relatedLinks: [
        { label: "教程：在客户端中识别节点名称并切换线路", path: "guides/windows/index.html" },
        { label: "文章：性价比机场怎么算（公式拆解）", path: "blog/cost-per-gb-guide/index.html" }
      ],
      sources: ["主流代理面板通用流量计费倍率规范"]
    },
    {
      slug: "vless-trojan-hysteria2",
      title: "VLESS、Trojan 与 Hysteria2 协议区别及各自适用环境 | 一毛机场",
      desc: "介绍现代代理常见的 VLESS、Trojan 与基于 QUIC 的 Hysteria2 协议特点，以及对应的客户端兼容性。",
      h1: "常见代理协议对比：VLESS、Trojan 与 Hysteria2",
      kw: "VLESS Trojan Hysteria2 代理协议",
      summary:
        "不同传输协议在加密方式、底层传输（TCP vs UDP/QUIC）与抗丢包能力上各有所长。新客户端如 Mihomo 与 sing-box 已基本实现三者兼容。",
      sections: [
        {
          heading: "一、Trojan 与 VLESS（偏重 TLS / TCP 伪装）",
          paragraphs: [
            "Trojan 通过模仿标准 HTTPS（TLS）流量特征工作，在主流桌面和移动端生态支持最广泛。",
            "VLESS 属于轻量级无状态传输协议，常与 XTLS / Reality 等技术结合，减少重复加密开销并增强握手的真实性。"
          ]
        },
        {
          heading: "二、Hysteria2（基于 QUIC / UDP 的拥塞控制）",
          paragraphs: [
            "Hysteria2 基于修改版 QUIC（UDP）构建，在高丢包或弱网环境下通常具有更激进的吞吐恢复能力。但在部分对 UDP 流量进行严格限速（QoS）的校园网或企业网络下，反而可能不如基于 TCP 的 Trojan / VLESS 稳定。"
          ]
        }
      ],
      relatedLinks: [
        { label: "教程：sing-box 多协议通用内核入门", path: "guides/sing-box/index.html" },
        { label: "教程：Android v2rayNG 配置指南", path: "guides/android/index.html" }
      ],
      sources: ["Xray-core / Mihomo / Hysteria 官方技术文档"]
    },
    {
      slug: "clash-subscription",
      title: "Clash 订阅链接与规则分流原理解析 - 绕过大陆与直连规则 | 一毛机场",
      desc: "说明订阅链接（Subscription URL）的工作方式，以及 Clash / Mihomo 规则分流如何同时兼顾国内直连速度与海外访问。",
      h1: "订阅链接与 Clash 规则分流基础原理",
      kw: "Clash 订阅链接 规则分流",
      summary:
        "订阅链接本质上是一个返回节点与规则配置文本的 HTTPS 地址；而规则分流通过域名、GeoIP 或规则集决定哪些请求直接走本地宽带、哪些转发给代理节点。",
      sections: [
        {
          heading: "一、订阅链接的作用与隐私保管",
          paragraphs: [
            "服务商通过订阅链接下发最新节点域名、端口、密钥和分流规则。由于订阅 URL 内通常包含个人身份认证 Token，切勿将自己的订阅地址截图或分享给他人，否则可能导致流量被盗用甚至账号封禁。"
          ]
        },
        {
          heading: "二、全局（Global）、规则（Rule）与直连（Direct）",
          paragraphs: [
            "日常使用务必选择“规则（Rule）”模式：访问国内网站与局域网设备时走 DIRECT（直连），不经过海外中转；访问海外服务时再按策略组自动匹配代理节点。"
          ]
        }
      ],
      relatedLinks: [
        { label: "教程：Windows Clash Verge Rev 配置", path: "guides/windows/index.html" },
        { label: "教程：iOS Shadowrocket 订阅设置", path: "guides/ios/index.html" }
      ],
      sources: ["Mihomo / Clash 配置规范文档"]
    },
    {
      slug: "tun-mode-dns-leak",
      title: "VPN 加密隧道、TUN 模式与 DNS 泄露防护原理解析 | 一毛机场",
      desc: "解释为什么普通系统代理无法接管终端命令、TUN 虚拟网卡的作用，以及如何理解与防范 DNS 泄露。",
      h1: "TUN 模式、VPN 隧道与 DNS 泄露防护说明",
      kw: "vpn TUN模式 DNS泄露",
      summary:
        "传统系统代理仅在应用层生效，部分程序会忽略它；而开启 TUN 模式后会在系统内核层创建虚拟网卡，实现类似系统级 VPN 的全流量接管并降低 DNS 泄露风险。",
      sections: [
        {
          heading: "一、系统代理与 TUN 虚拟网卡的区别",
          paragraphs: [
            "系统代理（HTTP/SOCKS5）相当于在操作系统设置里登记了一个“推荐出口”，浏览器会遵守，但命令行工具、游戏或系统后台进程经常直接绕过。",
            "TUN 模式则是在系统网络栈创建一个虚拟网络接口，把所有出站 IP 数据包统一送入客户端核心处理，效果与 WireGuard / OpenVPN 这类系统级 VPN 类似。"
          ]
        },
        {
          heading: "二、什么是 DNS 泄露",
          paragraphs: [
            "如果在代理连接时，域名解析（DNS 查询）仍然直接发往本地 ISP 解析器，就会发生 DNS 泄露——不仅暴露访问域名记录，也可能导致 CDN 分配到错误的地区 IP。配置加密 DNS（DoH / Fake-IP）有助于规避这一问题。"
          ]
        }
      ],
      relatedLinks: [
        { label: "教程：macOS 客户端 TUN 模式与终端代理", path: "guides/macos/index.html" },
        { label: "文章：VPN 与机场节点的本质区别", path: "blog/vpn-vs-airport/index.html" }
      ],
      sources: ["DNS over HTTPS (RFC 8484) 与虚拟网卡路由基础文档"]
    }
  ];

  const gloIdxDepth = 1;
  pages.push({
    meta: {
      outputPath: "glossary/index.html",
      canonicalPath: "/glossary/",
      title: "知识百科 - 机场节点、VPN 协议、倍率与分流术语解析 | 一毛机场",
      description: "用通俗准确的中文解释 IEPL/IPLC、节点倍率、VLESS/Trojan/Hysteria2、Clash 订阅分流与 TUN 模式等高频技术术语。",
      h1: "知识百科：机场与 VPN 核心术语词典",
      navKey: "glossary",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "知识百科", path: "glossary/index.html" }
      ],
      searchCategory: "知识百科",
      searchKeywords: "IEPL IPLC 节点倍率 VLESS Trojan Hysteria2 TUN"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>知识百科：机场与 VPN 核心术语词典</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">看懂底层原理，才能不被宣传话术误导。点击下方词条了解详细定义及对应的配置教程。</p>
        <div class="grid grid-3">
          ${glossaries
            .map(
              (gl) => `<article class="card">
            <span class="tag tag-blue">知识百科</span>
            <h2 style="font-size:1.15rem;"><a href="${rel(gloIdxDepth, `glossary/${gl.slug}/index.html`)}">${escapeHtml(gl.h1)}</a></h2>
            <p style="font-size:0.9rem;">${escapeHtml(gl.summary)}</p>
            <a class="btn btn-secondary btn-sm" href="${rel(gloIdxDepth, `glossary/${gl.slug}/index.html`)}" style="margin-top:auto;">查看词条 →</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`
  });

  for (let i = 0; i < glossaries.length; i++) {
    const gl = glossaries[i];
    const prev = i > 0 ? glossaries[i - 1] : undefined;
    const next = glossaries[(i + 1) % glossaries.length];
    const sameTopicPeers = glossaries.filter((item) => item.slug !== gl.slug);
    pages.push(
      renderArticlePage("glossary", "知识百科", "glossary", "Article", gl, {
        index: i,
        total: glossaries.length,
        prev: prev ? { slug: prev.slug, h1: prev.h1 } : undefined,
        next: { slug: next.slug, h1: next.h1 },
        sameTopicPeers
      })
    );
  }

  return pages;
}
