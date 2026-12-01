import { AIRPORTS, Airport, calculatePerGbCost } from "../data/airports.js";
import { LAST_UPDATED, PageMeta, SITE_DOMAIN, SITE_FULL_NAME, escapeHtml, rel } from "./layout.js";

export interface BuiltPage {
  meta: PageMeta;
  body: string;
}

function formatPriceLabel(a: Airport): string {
  if (a.startingPrice === undefined) return "尚未核实";
  const prefix = a.currency === "CNY" ? "¥" : `${a.currency || ""} `;
  const firstPlan = a.plans[0];
  const cycleNote = firstPlan?.billingCycle === "annual" ? "（年付折算）" : "";
  return `${prefix}${a.startingPrice}/月起${cycleNote}`;
}

function formatPriceCellHtml(a: Airport): string {
  if (a.startingPrice === undefined) return "尚未核实";
  const prefix = a.currency === "CNY" ? "¥" : `${a.currency || ""} `;
  const firstPlan = a.plans[0];
  const sub = firstPlan?.billingCycle === "annual" ? '<span class="td-sub">年付折算</span>' : "";
  return `<strong>${escapeHtml(prefix + a.startingPrice)}/月起</strong>${sub}`;
}

function formatQuotaSummary(a: Airport): string {
  const first = a.plans[0];
  if (!first) return "尚未核实";
  if (first.dataGb === null) return "不限流量";
  if (first.dataGb === undefined) return "尚未核实";
  return `${first.dataGb} GB/月`;
}

function getStarterPerGb(a: Airport): number | null {
  const first = a.plans[0];
  return first ? calculatePerGbCost(first) : null;
}

function getBestMonthlyPerGb(a: Airport): number | null {
  let min: number | null = null;
  for (const p of a.plans) {
    const c = calculatePerGbCost(p);
    if (c !== null && (min === null || c < min)) {
      min = c;
    }
  }
  return min;
}

function getRowFilterTags(a: Airport): string {
  const tags: string[] = [];
  if ((a.startingPrice ?? 999) <= 20) tags.push("budget");
  if (/IEPL|IPLC|专线/i.test(a.lineType)) tags.push("dedicated");
  if (a.protocols.some((p) => /VLESS|Hysteria2/i.test(p))) tags.push("modern");
  return tags.join(" ");
}

function renderSpotlightRow(a: Airport, depth: number): string {
  const perGb = getStarterPerGb(a);
  const perGbLabel = perGb !== null ? `¥${perGb.toFixed(3)}/GB` : "按套餐计";
  return `<article class="spotlight-row">
        <div class="spotlight-top">
          <div>
            <h3 class="card-title"><a href="${rel(depth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a></h3>
            <span style="font-size:0.84rem;color:#64748b;">适合：${escapeHtml(a.suitableFor[0] || "尚未核实")}</span>
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            <span class="tag tag-blue">${escapeHtml(a.lineType)}</span>
            ${a.couponCode ? `<span class="tag tag-ok">券: ${escapeHtml(a.couponCode)}</span>` : ""}
          </div>
        </div>
        <div class="spotlight-metrics">
          <span>起步：<strong>${escapeHtml(formatPriceLabel(a))}</strong></span>
          <span>流量：<strong>${escapeHtml(formatQuotaSummary(a))}</strong></span>
          <span>核算：<strong>${escapeHtml(perGbLabel)}</strong></span>
          <span>协议：${escapeHtml(a.protocols.slice(0, 2).join("/"))}</span>
        </div>
        <p style="font-size:0.88rem;margin:0;"><strong>亮点：</strong>${escapeHtml(a.advantages[0])}</p>
        <p style="font-size:0.85rem;margin:0;color:#b45309;"><strong>注意：</strong>${escapeHtml(a.disadvantages[0])}</p>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:auto;padding-top:0.25rem;">
          ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>` : ""}
          <a class="btn btn-secondary btn-sm" href="${rel(depth, `airport/${a.slug}/index.html`)}">参数档案</a>
          <a class="btn btn-ghost btn-sm" href="${rel(depth, `review/${a.slug}/index.html`)}">深度评测</a>
        </div>
      </article>`;
}

function renderAirportCard(a: Airport, depth: number): string {
  const affBtn = a.affiliateUrl
    ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>`
    : "";
  const couponTag = a.couponCode ? `<span class="tag tag-ok">优惠码: ${escapeHtml(a.couponCode)}</span>` : "";

  return `<article class="card">
        <div class="card-meta">
          <span class="tag tag-blue">${escapeHtml(a.lineType)}</span>
          ${couponTag}
        </div>
        <h3 class="card-title"><a href="${rel(depth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0.2rem;">${escapeHtml(a.description)}</p>
        <div class="kv-list">
          <div class="kv-row"><span class="kv-label">适合人群</span><span class="kv-val">${escapeHtml(a.suitableFor[0] || "尚未核实")}</span></div>
          <div class="kv-row"><span class="kv-label">起步价格</span><span class="kv-val">${escapeHtml(formatPriceLabel(a))}</span></div>
          <div class="kv-row"><span class="kv-label">套餐流量</span><span class="kv-val">${escapeHtml(formatQuotaSummary(a))}</span></div>
          <div class="kv-row"><span class="kv-label">协议支持</span><span class="kv-val">${escapeHtml(a.protocols.slice(0, 2).join(" / "))}</span></div>
        </div>
        <p style="font-size:0.86rem;margin:0;"><strong>优点：</strong>${escapeHtml(a.advantages[0])}</p>
        <p style="font-size:0.86rem;margin:0;color:#b45309;"><strong>注意：</strong>${escapeHtml(a.disadvantages[0])}</p>
        <div style="margin-top:auto;padding-top:0.45rem;display:flex;gap:0.45rem;flex-wrap:wrap;">
          ${affBtn}
          <a class="btn btn-secondary btn-sm" href="${rel(depth, `airport/${a.slug}/index.html`)}">查看详情</a>
          <a class="btn btn-ghost btn-sm" href="${rel(depth, `review/${a.slug}/index.html`)}">评测</a>
        </div>
      </article>`;
}

export function buildCorePages(): BuiltPage[] {
  const pages: BuiltPage[] = [];

  // 1. 首页 (index.html) - Editorial Bento & Data-Matrix 全新布局框架
  const homeDepth = 0;
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "机场推荐和传统 VPN 推荐有什么本质区别？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "中文语境中的“机场”多指提供 Shadowsocks、VLESS、Trojan 或 Hysteria2 节点订阅的服务，需搭配 Clash Verge Rev、Shadowrocket 或 v2rayNG 客户端并按月流量计费；传统商业 VPN 多使用官方自研 WireGuard/OpenVPN 客户端并按时间计费。"
        }
      },
      {
        "@type": "Question",
        name: "性价比机场怎么判断才不容易踩坑？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "先核算每 GB 真实单价（套餐价格 ÷ 有效可用流量，注意乘以节点倍率），再区分月付、年付折算与不限时流量包，并检查设备并发限制。"
        }
      },
      {
        "@type": "Question",
        name: "为什么本站单独标注“尚未核实”项目？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "跨境网络速度受本地宽带运营商、时段和路由策略影响极强。本站收录的 14 个机场品牌价格、流量与第三方测速参考均注明来源，对于未在本站完成本地独立复测的指标统一标注为“尚未核实”。"
        }
      },
      {
        "@type": "Question",
        name: "新手第一次选梯子或 VPN 建议按什么顺序操作？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "建议优先明确使用设备与预算，先选支持标准月付的低门槛方案试错，随后参照 Windows、Android、iOS 或 macOS 教程完成客户端订阅导入与分流设置。"
        }
      }
    ]
  };

  const homeOrgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_FULL_NAME,
    url: `${SITE_DOMAIN}/`,
    description: "专注机场推荐、机场节点科普、性价比方案整理与客户端配置教程的中文技术资讯站。"
  };

  const homeWebSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_FULL_NAME,
    url: `${SITE_DOMAIN}/`
  };

  pages.push({
    meta: {
      outputPath: "index.html",
      canonicalPath: "/",
      title: "一毛机场推荐与梯子 VPN 节点评估指南 - 14 大机场价格流量与测速对照 | 一毛机场",
      description:
        "提供机场推荐、机场节点解析、性价比机场单 GB 核算、梯子推荐与 VPN 对比工具。收录微风网络、暮光网络、飞猫云、无忧、灵猫、隐形人、飞V等 14 家机场价格、测速参考、100 篇选购攻略与 30 篇客户端教程。",
      keywords: "机场推荐, 机场节点, 性价比机场, 梯子推荐, vpn, vpn机场, vpn节点, vpn推荐, 一毛机场",
      h1: "2026 机场推荐与梯子 VPN 节点实用评估指南",
      navKey: "home",
      extraScripts: ["js/airports-data.js", "js/nodes-data.js", "js/nodes-widget.js", "js/hero-globe.js"],
      extraSchemas: [homeOrgSchema, homeWebSiteSchema, homeFaqSchema],
      searchCategory: "首页总览",
      searchKeywords: "机场推荐 机场节点 性价比机场 梯子推荐 vpn vpn机场 vpn节点 vpn推荐"
    },
    body: `
    <!-- Section 2: Split Asymmetric Hero + Interactive Global Node Globe -->
    <section class="hero-split-wrap">
      <div class="container hero-split">
        <div>
          <span class="hero-eyebrow">14 家机场公开资费矩阵 · 100 篇选型文章 · 30 篇教程</span>
          <h1>2026 机场推荐与梯子 VPN 节点实用评估指南</h1>
          <p class="hero-lead">
            面向搜索<strong>机场推荐</strong>、<strong>性价比机场</strong>与 <strong>VPN 推荐</strong>的中文用户，一毛机场直接拆解 14 家服务的起步价格、月度流量、每 GB 成本、协议支持及区域节点延迟参考，省去在营销话术里翻找参数的时间。
          </p>
          <div class="hero-links">
            <a class="btn btn-primary" href="${rel(homeDepth, "compare/index.html")}">打开横向对比工具</a>
            <a class="btn btn-secondary" href="${rel(homeDepth, "ranking/value/index.html")}">查看性价比排行榜</a>
            <a class="btn btn-secondary" href="${rel(homeDepth, "guides/index.html")}">30 篇客户端教程</a>
          </div>
          <p class="hero-note">透明原则：价格与测速参考均标明出处，本地跨运营商实际复测状态统一标示“尚未核实”。</p>
        </div>

        <aside class="hero-globe-panel" id="hero-globe-panel" aria-label="全球节点分布地球">
          <div class="hero-globe-head">
            <span class="hero-globe-title"><span class="pulse-dot" aria-hidden="true"></span>全球节点拓扑地球</span>
            <span class="hero-globe-sub">点击国家标记查看节点参考</span>
          </div>
          <div class="globe-svg-wrap">
            <svg class="globe-svg" viewBox="0 0 400 285" role="img" aria-label="标记日本、台湾、美国、新加坡和香港的节点地球图">
              <defs>
                <radialGradient id="globeSphereGrad" cx="42%" cy="35%" r="65%">
                  <stop offset="0%" stop-color="#115e59" stop-opacity="0.9"/>
                  <stop offset="55%" stop-color="#0f172a" stop-opacity="0.95"/>
                  <stop offset="100%" stop-color="#020617" stop-opacity="1"/>
                </radialGradient>
                <clipPath id="globeClip">
                  <circle cx="200" cy="142" r="116"/>
                </clipPath>
              </defs>

              <!-- 外层轨道环 -->
              <circle class="globe-orbit" cx="200" cy="142" r="129" fill="none" stroke="rgba(45,212,191,0.18)" stroke-width="1" stroke-dasharray="4 6"/>
              <!-- 地球本体 -->
              <circle cx="200" cy="142" r="116" fill="url(#globeSphereGrad)" stroke="rgba(94,234,212,0.35)" stroke-width="1.5"/>

              <g clip-path="url(#globeClip)">
                <!-- 经纬网格 -->
                <ellipse cx="200" cy="142" rx="116" ry="38" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
                <ellipse cx="200" cy="142" rx="116" ry="78" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
                <ellipse cx="200" cy="142" rx="44" ry="116" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
                <ellipse cx="200" cy="142" rx="86" ry="116" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
                <line x1="84" y1="142" x2="316" y2="142" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>

                <!-- 简化大陆轮廓（亚太、东南亚、北美） -->
                <path d="M92,90 C112,72 152,65 182,78 C196,86 198,108 184,126 C172,142 156,154 140,152 C122,150 104,138 94,118 Z" fill="rgba(45,212,191,0.13)" stroke="rgba(94,234,212,0.22)" stroke-width="0.8"/>
                <path d="M132,164 C146,162 160,170 162,184 C156,198 140,202 128,190 Z" fill="rgba(45,212,191,0.13)" stroke="rgba(94,234,212,0.22)" stroke-width="0.8"/>
                <path d="M214,88 C226,86 236,96 232,110 C224,118 214,112 214,98 Z" fill="rgba(45,212,191,0.16)" stroke="rgba(94,234,212,0.25)" stroke-width="0.8"/>
                <path d="M266,76 C294,74 316,90 318,118 C314,142 296,154 282,142 C270,126 262,102 266,76 Z" fill="rgba(45,212,191,0.13)" stroke="rgba(94,234,212,0.22)" stroke-width="0.8"/>

                <!-- 动态航线连接弧 -->
                <path class="globe-arc" data-globe-arc="hk" d="M142,126 Q152,132 162,138"/>
                <path class="globe-arc" data-globe-arc="tw" d="M162,138 Q178,128 192,132"/>
                <path class="globe-arc active" data-globe-arc="jp" d="M162,138 Q194,104 224,100"/>
                <path class="globe-arc" data-globe-arc="sg" d="M162,138 Q148,158 146,180"/>
                <path class="globe-arc" data-globe-arc="us" d="M162,138 Q236,78 296,108"/>
              </g>

              <!-- 交互国家节点标记 -->
              <g class="globe-pin active" data-globe-node="jp">
                <circle class="globe-pin-ring" cx="224" cy="100" r="11"/>
                <circle class="globe-pin-core" cx="224" cy="100" r="4.5"/>
                <text class="globe-pin-label" x="236" y="96">🇯🇵 日本</text>
              </g>
              <g class="globe-pin" data-globe-node="tw">
                <circle class="globe-pin-ring" cx="192" cy="132" r="10"/>
                <circle class="globe-pin-core" cx="192" cy="132" r="4"/>
                <text class="globe-pin-label" x="204" y="136">🇹🇼 台湾</text>
              </g>
              <g class="globe-pin" data-globe-node="us">
                <circle class="globe-pin-ring" cx="296" cy="108" r="11"/>
                <circle class="globe-pin-core" cx="296" cy="108" r="4.5"/>
                <text class="globe-pin-label" x="266" y="88">🇺🇸 美国</text>
              </g>
              <g class="globe-pin" data-globe-node="sg">
                <circle class="globe-pin-ring" cx="146" cy="180" r="10.5"/>
                <circle class="globe-pin-core" cx="146" cy="180" r="4.2"/>
                <text class="globe-pin-label" x="158" y="186">🇸🇬 新加坡</text>
              </g>
              <g class="globe-pin" data-globe-node="hk">
                <circle class="globe-pin-ring" cx="162" cy="138" r="10"/>
                <circle class="globe-pin-core" cx="162" cy="138" r="4"/>
                <text class="globe-pin-label" x="114" y="136">🇭🇰 香港</text>
              </g>
            </svg>
          </div>

          <div class="globe-country-bar">
            <button type="button" class="globe-country-btn active" data-globe-btn="jp">🇯🇵 日本</button>
            <button type="button" class="globe-country-btn" data-globe-btn="tw">🇹🇼 台湾</button>
            <button type="button" class="globe-country-btn" data-globe-btn="us">🇺🇸 美国</button>
            <button type="button" class="globe-country-btn" data-globe-btn="sg">🇸🇬 新加坡</button>
            <button type="button" class="globe-country-btn" data-globe-btn="hk">🇭🇰 香港</button>
          </div>

          <div class="globe-info-card">
            <div>
              <strong id="globe-info-title">🇯🇵 日本节点 · 东京原生落地</strong>
              <small id="globe-info-meta">覆盖 AI 服务与日区低延迟节点（采样参考）</small>
            </div>
            <a id="globe-info-link" href="${rel(homeDepth, "airport/yinxingren/index.html")}">查看节点档案 →</a>
          </div>
        </aside>
      </div>
    </section>

    <!-- Section 3: 快速答案（4 栏数字条，告别大块卡片堆砌） -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>快速答案：选机场与 VPN 的 4 条硬规则</h2>
            <p class="section-desc">先对照这四条核心原则筛一遍，能避开 90% 的年付和虚标坑。</p>
          </div>
          <a href="${rel(homeDepth, "blog/how-to-choose-airport/index.html")}">完整选购 7 项标准 →</a>
        </div>
        <div class="strip-grid">
          <div class="strip-item">
            <span class="strip-num">01 / 起步周期</span>
            <h3>新手先选标准月付</h3>
            <p style="font-size:0.9rem;margin:0;">优先用 ¥4.9–¥20 标准月付在自家宽带跑通晚高峰，拒绝一上来绑定超长年付。</p>
          </div>
          <div class="strip-item">
            <span class="strip-num">02 / 核心指标</span>
            <h3>盯紧线路与现代协议</h3>
            <p style="font-size:0.9rem;margin:0;">重点核查 IEPL/IPLC 专线还是公网中转，以及是否支持 VLESS、Trojan、Hysteria2。</p>
          </div>
          <div class="strip-item">
            <span class="strip-num">03 / 真实单价</span>
            <h3>看清倍率与年付折算</h3>
            <p style="font-size:0.9rem;margin:0;">区分标准月付、年付折算（如 ¥7/月）与不限时包，按 <code>价格 ÷ 有效流量</code> 核算。</p>
          </div>
          <div class="strip-item">
            <span class="strip-num">04 / 购前核查</span>
            <h3>设备并发与客户端兼容</h3>
            <p style="font-size:0.9rem;margin:0;">核对 3–8 台并发上限与 Clash/Shadowrocket 订阅，详情见<a href="${rel(homeDepth, "blog/before-buying-checklist/index.html")}">购前必查清单</a>。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐（水平紧凑对比条，非重复大卡片） -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>精选推荐机场（多价位代表档案）</h2>
            <p class="section-desc">从极低门槛到纯专线并发各选代表，完整 14 家请查看<a href="${rel(homeDepth, "airport/index.html")}">品牌资料库</a>。</p>
          </div>
          <a href="${rel(homeDepth, "airport/index.html")}">全部 14 家档案 →</a>
        </div>
        <div class="spotlight-grid">
          ${[AIRPORTS[0], AIRPORTS[8], AIRPORTS[2], AIRPORTS[9], AIRPORTS[5], AIRPORTS[3]]
            .map((a) => renderSpotlightRow(a, homeDepth))
            .join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 + 右侧动态国家节点面板 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>14 家机场综合参数排行榜与动态国家节点</h2>
            <p class="section-desc">左侧按起步套餐对齐核算单 GB 成本；右侧可点击或自动轮播各国家/地区落地机房延迟参考。</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-rank-filter="all">全部 14 家</button>
            <button type="button" class="btn btn-secondary btn-sm" data-rank-filter="budget">≤ ¥20 低预算</button>
            <button type="button" class="btn btn-secondary btn-sm" data-rank-filter="dedicated">IEPL/IPLC 专线</button>
            <button type="button" class="btn btn-secondary btn-sm" data-rank-filter="modern">VLESS / Hysteria2</button>
          </div>
        </div>

        <div class="ranking-matrix-split">
          <!-- 左侧：精致 UI 排名矩阵 -->
          <div>
            <div class="rank-shell">
              <div class="rank-shell-bar">
                <strong>2026 综合资费与协议矩阵</strong>
                <small>单 GB 成本严格对应起步套餐 · 支持横向对比</small>
              </div>
              <div class="table-wrap" style="border:none;border-radius:0;">
                <table class="rank-table">
                  <thead>
                    <tr>
                      <th>排名</th>
                      <th>品牌与线路定位</th>
                      <th>套餐与单价</th>
                      <th>协议 / 并发</th>
                      <th>直达与评测</th>
                    </tr>
                  </thead>
                  <tbody id="home-ranking-body">
                    ${AIRPORTS.map((a, idx) => {
                      const perGb = getStarterPerGb(a);
                      const perGbStr = perGb !== null ? `¥${perGb.toFixed(3)}/GB` : "尚未核实";
                      const badgeCls = idx < 3 ? `rank-badge rank-badge-${idx + 1}` : "rank-badge";
                      const lineCls = /IEPL|IPLC/i.test(a.lineType)
                        ? "line-pill line-pill-iepl"
                        : /专线/.test(a.lineType)
                        ? "line-pill line-pill-dedicated"
                        : "line-pill line-pill-transit";
                      const cycleNote = a.plans[0]?.billingCycle === "annual" ? " · 年付折算" : "";
                      const affBtn = a.affiliateUrl
                        ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达</a>`
                        : "";
                      return `<tr data-tags="${getRowFilterTags(a)}">
                      <td class="td-nowrap"><span class="${badgeCls}">#${idx + 1}</span></td>
                      <td>
                        <a class="rank-brand-name" href="${rel(homeDepth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a>
                        <span class="${lineCls}">${escapeHtml(a.lineType)}</span>
                        <span class="rank-sub-line">${escapeHtml(a.suitableFor[0] || "尚未核实")}</span>
                      </td>
                      <td class="td-nowrap">
                        <span class="rank-price-main">¥${escapeHtml(String(a.startingPrice ?? "?"))}/月起</span>
                        <span class="td-sub">${escapeHtml(formatQuotaSummary(a))} · ${escapeHtml(perGbStr)}${cycleNote}</span>
                      </td>
                      <td>
                        <span style="font-size:0.85rem;font-weight:600;">${escapeHtml(a.protocols.slice(0, 2).join(" / "))}</span>
                        <span class="td-sub">${escapeHtml(a.deviceLimit || "尚未核实")}</span>
                      </td>
                      <td class="td-nowrap">
                        <span class="table-actions">
                          ${affBtn}
                          <a class="btn btn-secondary btn-sm" href="${rel(homeDepth, `review/${a.slug}/index.html`)}">评测</a>
                        </span>
                      </td>
                    </tr>`;
                    }).join("\n                    ")}
                  </tbody>
                </table>
              </div>
            </div>
            <div style="margin-top:0.9rem;display:flex;gap:1rem;flex-wrap:wrap;font-size:0.88rem;">
              <a href="${rel(homeDepth, "ranking/overall/index.html")}">综合排行榜 →</a>
              <a href="${rel(homeDepth, "ranking/value/index.html")}">性价比排行榜 →</a>
              <a href="${rel(homeDepth, "ranking/budget/index.html")}">低预算排行榜 →</a>
              <a href="${rel(homeDepth, "ranking/stable/index.html")}">稳定性排行榜 →</a>
            </div>
          </div>

          <!-- 右侧：动态国家节点雷达面板 -->
          <aside class="node-radar-panel" id="node-radar-panel" aria-label="动态国家节点参考面板">
            <div class="node-radar-head">
              <span class="node-radar-title"><span class="pulse-dot" aria-hidden="true"></span>动态国家节点</span>
              <button type="button" class="radar-mode-btn" id="radar-mode-btn">自动轮播中</button>
            </div>
            <div class="country-pills" id="country-pills">
              <button type="button" class="country-pill active" data-region-idx="0">🇭🇰 香港</button>
              <button type="button" class="country-pill" data-region-idx="1">🇯🇵 日本</button>
              <button type="button" class="country-pill" data-region-idx="2">🇸🇬 新加坡</button>
              <button type="button" class="country-pill" data-region-idx="3">🇹🇼 台湾</button>
              <button type="button" class="country-pill" data-region-idx="4">🇺🇸 美国</button>
              <button type="button" class="country-pill" data-region-idx="5">🇪🇺 英/德</button>
              <button type="button" class="country-pill" data-region-idx="6">🇰🇷 韩国</button>
            </div>
            <div class="route-flow">
              <span>本地接入</span>
              <span class="route-line" aria-hidden="true"></span>
              <strong id="radar-target-label" style="color:#5eead4;">🇭🇰 香港 · 香港骨干落地</strong>
            </div>
            <div class="node-feed-list" id="node-feed-list">
              ${AIRPORTS.slice(0, 4)
                .map(
                  (a) => `<div class="node-feed-card">
                <div class="node-feed-top">
                  <a href="${rel(homeDepth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a>
                  <span class="node-ping">${escapeHtml(a.lineType)}</span>
                </div>
                <span class="node-feed-dc">覆盖地区：${escapeHtml(a.regions.slice(0, 4).join(" / "))}</span>
                <div class="node-bar-track"><div class="node-bar-fill" style="width:82%;"></div></div>
                <div class="node-feed-foot">
                  <span>¥${escapeHtml(String(a.startingPrice ?? "?"))}/月起 · ${escapeHtml(formatQuotaSummary(a))}</span>
                  ${a.affiliateUrl ? `<a href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网 →</a>` : ""}
                </div>
              </div>`
                )
                .join("\n              ")}
            </div>
            <p class="node-radar-note">采样参考来源：jiediantuijian.shop (2026-11-26 晚高峰)，点击上方国家标签可固定切换节点视图，本站未作本地独立复测。</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选择（6 格 Bento 导航条） -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>按使用场景筛选专题</h2>
            <p class="section-desc">按预算、线路与特定应用一键进入对应专题筛选。</p>
          </div>
        </div>
        <div class="bento-6">
          <a class="bento-tile" href="${rel(homeDepth, "recommend/budget/index.html")}">
            <span class="tag tag-blue">低预算</span>
            <strong>性价比方案</strong>
            <small style="color:#64748b;">¥4.9–¥20 档位</small>
          </a>
          <a class="bento-tile" href="${rel(homeDepth, "recommend/premium/index.html")}">
            <span class="tag tag-blue">高端专线</span>
            <strong>IEPL / IPLC</strong>
            <small style="color:#64748b;">低丢包多并发</small>
          </a>
          <a class="bento-tile" href="${rel(homeDepth, "recommend/beginner/index.html")}">
            <span class="tag tag-blue">新手入门</span>
            <strong>零基础上手</strong>
            <small style="color:#64748b;">低门槛好配置</small>
          </a>
          <a class="bento-tile" href="${rel(homeDepth, "recommend/stable/index.html")}">
            <span class="tag tag-blue">稳定优先</span>
            <strong>协议与容灾</strong>
            <small style="color:#64748b;">抗干扰多协议</small>
          </a>
          <a class="bento-tile" href="${rel(homeDepth, "recommend/ai/index.html")}">
            <span class="tag tag-blue">AI 服务</span>
            <strong>ChatGPT/Claude</strong>
            <small style="color:#64748b;">地区与防风控</small>
          </a>
          <a class="bento-tile" href="${rel(homeDepth, "recommend/streaming/index.html")}">
            <span class="tag tag-blue">流媒体</span>
            <strong>大流量影音</strong>
            <small style="color:#64748b;">150–500GB 档</small>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 7: 机场比较（深色视觉焦点条） -->
    <section class="section">
      <div class="container">
        <div class="dark-banner">
          <div>
            <span class="tag" style="background:#1e293b;color:#5eead4;border-color:#334155;margin-bottom:0.5rem;">交互对比矩阵</span>
            <h2>拿不准买哪家？同屏对比 2–4 家机场全参数</h2>
            <p>支持从 14 家收录品牌中任选 2–4 家，直观对照月付/年付成本、每 GB 单价、协议、设备并发及优缺点。</p>
          </div>
          <a class="btn btn-primary" href="${rel(homeDepth, "compare/index.html")}">进入横向对比工具 →</a>
        </div>
      </div>
    </section>

    <!-- Section 8–11: 杂志双栏信息流（深度评测 + 文章 + 教程 + 百科，告别重复卡片墙） -->
    <section class="section section-alt">
      <div class="container magazine-split">
        <div>
          <div class="section-header" style="margin-bottom:0.85rem;">
            <div>
              <h2>深度评测与精选攻略</h2>
              <p class="section-desc">收录 14 篇品牌深度评测与 100 篇原创指南文章。</p>
            </div>
            <div style="display:flex;gap:0.75rem;">
              <a href="${rel(homeDepth, "review/index.html")}">14 篇评测 →</a>
              <a href="${rel(homeDepth, "blog/index.html")}">100 篇文章 →</a>
            </div>
          </div>

          <div class="feed-list" style="margin-bottom:1.25rem;">
            ${AIRPORTS.slice(0, 3)
              .map(
                (a) => `<div class="feed-item">
              <div>
                <a class="feed-item-title" href="${rel(homeDepth, `review/${a.slug}/index.html`)}">${escapeHtml(a.name)} 深度评测与节点测速参考</a>
                <p class="feed-item-desc">${escapeHtml(a.lineType)} · ${escapeHtml(formatPriceLabel(a))} · ${escapeHtml(formatQuotaSummary(a))}</p>
              </div>
              <span class="tag tag-blue">评测</span>
            </div>`
              )
              .join("\n            ")}
          </div>

          <div class="feed-list">
            <div class="feed-item">
              <div>
                <a class="feed-item-title" href="${rel(homeDepth, "blog/how-to-choose-airport/index.html")}">机场怎么选：新手选购机场与梯子的 7 个核查标准</a>
                <p class="feed-item-desc">从计费周期、协议兼容、并发限制到退款规则，建立个人筛选基准。</p>
              </div>
              <span class="tag">选型避坑</span>
            </div>
            <div class="feed-item">
              <div>
                <a class="feed-item-title" href="${rel(homeDepth, "blog/vpn-vs-airport/index.html")}">VPN 与机场节点的本质区别：协议、路线与选型对比</a>
                <p class="feed-item-desc">拆解应用层分流代理与系统级加密隧道在日常场景下的适用边界。</p>
              </div>
              <span class="tag">线路原理</span>
            </div>
            <div class="feed-item">
              <div>
                <a class="feed-item-title" href="${rel(homeDepth, "blog/cost-per-gb-guide/index.html")}">性价比机场怎么算：流量倍率、月付与年付避坑指南</a>
                <p class="feed-item-desc">公式拆解真实每 GB 支出，避免被低价年付或高倍率节点误导。</p>
              </div>
              <span class="tag">成本核算</span>
            </div>
            <div class="feed-item">
              <div>
                <a class="feed-item-title" href="${rel(homeDepth, "blog/iepl-iplc-vs-direct/index.html")}">机场节点线路解析：直连、BGP 中转与 IEPL/IPLC 专线差异</a>
                <p class="feed-item-desc">理解不同跨境路由在晚高峰丢包与成本上的真实差异。</p>
              </div>
              <span class="tag">线路基础</span>
            </div>
          </div>
        </div>

        <div>
          <div class="sidebar-box" style="margin-bottom:1.15rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
              <h3 style="margin:0;border:none;padding:0;">客户端教程中心（30 篇）</h3>
              <a href="${rel(homeDepth, "guides/index.html")}" style="font-size:0.84rem;">全部 →</a>
            </div>
            <ul class="sidebar-list">
              <li><a href="${rel(homeDepth, "guides/windows/index.html")}">Windows：Clash Verge Rev 安装与配置</a></li>
              <li><a href="${rel(homeDepth, "guides/windows-flclash/index.html")}">Windows：FlClash 与 WebDAV 同步</a></li>
              <li><a href="${rel(homeDepth, "guides/android/index.html")}">Android：v2rayNG 导入订阅与分流</a></li>
              <li><a href="${rel(homeDepth, "guides/ios/index.html")}">iOS：Shadowrocket 小火箭配置教程</a></li>
              <li><a href="${rel(homeDepth, "guides/macos/index.html")}">macOS：客户端权限与 TUN 模式设置</a></li>
              <li><a href="${rel(homeDepth, "guides/openwrt-openclash/index.html")}">软路由：OpenWrt OpenClash 指南</a></li>
            </ul>
          </div>

          <div class="sidebar-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
              <h3 style="margin:0;border:none;padding:0;">知识百科术语速查</h3>
              <a href="${rel(homeDepth, "glossary/index.html")}" style="font-size:0.84rem;">全部 →</a>
            </div>
            <ul class="sidebar-list">
              <li><a href="${rel(homeDepth, "glossary/iepl-iplc/index.html")}">IEPL 与 IPLC 跨境专线定义</a></li>
              <li><a href="${rel(homeDepth, "glossary/traffic-multiplier/index.html")}">节点倍率（0.5x / 1x / 3x）计费规则</a></li>
              <li><a href="${rel(homeDepth, "glossary/vless-trojan-hysteria2/index.html")}">VLESS、Trojan 与 Hysteria2 区别</a></li>
              <li><a href="${rel(homeDepth, "glossary/clash-subscription/index.html")}">订阅链接与 Clash 规则分流原理</a></li>
              <li><a href="${rel(homeDepth, "glossary/tun-mode-dns-leak/index.html")}">TUN 虚拟网卡与 DNS 泄露防护</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ（双栏分列） -->
    <section class="section">
      <div class="container faq-split">
        <div>
          <h2>常见问题 FAQ</h2>
          <p class="section-desc">购买机场、配置客户端与核对测速参考前的高频疑问汇总。</p>
          <p style="margin-top:0.85rem;font-size:0.9rem;">更多细节可查阅<a href="${rel(homeDepth, "editorial-policy/index.html")}">编辑政策与评分标准</a>。</p>
        </div>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>机场推荐和传统 VPN 推荐有什么本质区别？</summary>
            <p style="margin:0;">代理机场下发 Shadowsocks、VLESS、Trojan 或 Hysteria2 节点订阅，配合 Clash Verge Rev、v2rayNG 或 Shadowrocket 按规则分流，通常按月流量配额计费；传统 VPN 多以 WireGuard/OpenVPN 官方客户端接管全局流量。</p>
          </details>
          <details class="faq-item">
            <summary>性价比机场怎么判断才不容易踩坑？</summary>
            <p style="margin:0;">不能只看首屏宣传月价。应当检查单月流量是否满足需求、宣传低价是否仅限年付折算、常用节点倍率、设备在线上限以及是否有可复核的价格说明。</p>
          </details>
          <details class="faq-item">
            <summary>为什么本站单独标注“尚未核实”项目？</summary>
            <p style="margin:0;">遵循本站<a href="${rel(homeDepth, "editorial-policy/index.html")}">编辑政策</a>，14 个品牌的套餐价格与流量均对照参考来源完成核对，但本地宽带晚高峰独立复测尚未在本站完成，因此一律诚实标明边界。</p>
          </details>
          <details class="faq-item">
            <summary>新手第一次选梯子或 VPN 建议按什么顺序操作？</summary>
            <p style="margin:0;">先确定自己使用的系统平台，再通过<a href="${rel(homeDepth, "compare/index.html")}">对比工具</a>核对 14 家机场的价格与设备数，优先选择标准月付档试错，最后参照<a href="${rel(homeDepth, "guides/index.html")}">教程中心</a>完成客户端配置。</p>
          </details>
        </div>
      </div>
    </section>`
  });

  // 2. 推荐专题 Pillar Page (/recommend/) & 6 个子专题
  const recTopics = [
    {
      slug: "budget",
      title: "性价比机场与低预算方案选购指南 - 每 GB 成本与避坑要点 | 一毛机场",
      desc: "系统整理低预算与性价比机场选购思路，对比微风网络、飞V、飞猫云、萤火虫、无忧、暮光网络等低门槛方案。",
      h1: "性价比机场与低预算方案怎么选",
      kw: "性价比机场 低预算梯子 便宜机场",
      intro: "预算有限时，核心目标是在每月 ¥5–¥20 区间内拿到够用的流量与基本连接可用性，同时注意区分标准月付、年付折算与不限时流量包。",
      filterTag: "budget" as const,
      checklist: [
        "区分标准月付（如飞V ¥4.9/月、微风网络 ¥8/月）与年付折算月均价（如飞猫云年付折算 ¥7/月、萤火虫年付折算 ¥8/月）。",
        "如果使用频率极低，可考虑飞V 的 ¥29/200GB 不限时流量包作为备用通道。",
        "核对每 GB 真实单价，低价档普遍在 ¥0.040–¥0.170/GB 之间。"
      ]
    },
    {
      slug: "premium",
      title: "高端专线与高稳定性跨境网络方案挑选标准 | 一毛机场",
      desc: "汇总隐形人、闪跃 FlashLeap、灵猫、跨界、浪网 WaveNet 等专线或高规格方案的套餐价格、流量与协议对照。",
      h1: "高端专线方案如何评估：延迟、冗余与透明度参考",
      kw: "高端机场 专线机场 IPLC IEPL",
      intro: "高预算用户通常更看重晚高峰抗拥堵能力、IEPL/IPLC 纯专线架构及更多的同时在线设备数量。选购时应着重核对专线类型与设备并发上限。",
      filterTag: "premium" as const,
      checklist: [
        "重点关注 IEPL 纯专线 / IPLC 架构品牌（如隐形人、闪跃 FlashLeap、灵猫、跨界）。",
        "需要多达 5–8 台设备并发时，可优先对比隐形人主力版与浪网 WaveNet。",
        "即便选择高价位专线，首次也建议先用月付验证自己本地宽带的晚高峰表现。"
      ]
    },
    {
      slug: "beginner",
      title: "新手机场与梯子入门推荐 - 零基础选购与客户端配置路径 | 一毛机场",
      desc: "专为新手打造的梯子推荐与入门攻略，覆盖低门槛机场套餐选择以及 Clash Verge Rev / v2rayNG / Shadowrocket 配置步骤。",
      h1: "新手入门指南：第一次选机场与 VPN 应该怎么开始",
      kw: "新手机场推荐 梯子推荐 新手机场",
      intro: "第一次接触机场订阅时，建议选择套餐清晰、协议通用且月付试错成本低的品牌，避免一开始就购买复杂或长周期绑定方案。",
      filterTag: "beginner" as const,
      checklist: [
        "从标准月付入门（如飞V ¥4.9、微风网络 ¥8、飞猫云月付 ¥16 或无忧 ¥19）。",
        "下单后在后台复制 Clash 或通用订阅链接，参照对应平台教程导入客户端。",
        "开启规则（Rule）分流模式，确保访问国内网站直接直连不走节点流量。"
      ]
    },
    {
      slug: "stable",
      title: "稳定优先方案评估 - 专线架构、协议抗干扰与排查思路 | 一毛机场",
      desc: "聚焦连接稳定性，梳理 IEPL/IPLC 专线品牌以及 VLESS / Trojan / Hysteria2 协议的适用边界。",
      h1: "稳定优先方案怎么选：协议抗干扰与架构冗余分析",
      kw: "稳定机场推荐 稳定梯子 抗干扰协议",
      intro: "长期办公、远程开发与文献检索最怕晚高峰频繁断流。具备 IEPL/IPLC 专线定位及现代传输协议（VLESS / Trojan / Hysteria2）的方案在架构上更具优势。",
      filterTag: "stable" as const,
      checklist: [
        "核查服务是否同时支持多协议备份（例如 Shadowsocks + Trojan + Hysteria2 或 VLESS）。",
        "工作流较重时建议主备双机场搭配（主力专线 + 飞V 等低价不限时包作应急备用）。",
        "本地宽带差异显著，建议先按月付费在常用网络下实测确认。"
      ]
    },
    {
      slug: "ai",
      title: "AI 服务访问方案参考 - 地区支持与 IP 风控要点 | 一毛机场",
      desc: "梳理使用 ChatGPT、Claude、Midjourney、Gemini 等 AI 服务时面临的地区限制与 IP 风控问题，汇总适用品牌参考。",
      h1: "AI 服务访问方案：地区支持与 IP 风控注意事项",
      kw: "AI机场 ChatGPT 节点推荐 Claude节点",
      intro: "生成式 AI 平台对出口 IP 地区与并发风控十分敏感。选择覆盖美国、日本、新加坡、英国等地区且支持稳定传输协议的方案有助于日常稳定访问。",
      filterTag: "ai" as const,
      checklist: [
        "确认服务提供美、日、新、英等目标 AI 平台支持地区节点。",
        "尽量在单一支持地区节点下使用同一 AI 账号，减少频繁跨国切 IP 引发验证。",
        "各品牌对 OpenAI / Anthropic 的实时风控通过率暂未在本站独立实测，均标为待本地验证。"
      ]
    },
    {
      slug: "streaming",
      title: "流媒体解锁评估指南 - 流量需求、大流量套餐与常见限制说明 | 一毛机场",
      desc: "汇总适合高清视频与流媒体观看的大流量机场套餐（120GB–500GB），客观说明解锁机制与实测边界。",
      h1: "流媒体解锁能力怎么判断：大流量套餐与限制说明",
      kw: "流媒体机场 奈飞解锁 4K大流量机场",
      intro: "观看 4K 流媒体对月流量消耗极大，通常建议选择 150GB–500GB 起步的套餐。同时由于流媒体平台风控处于动态变化中，需理性看待宣传解锁列表。",
      filterTag: "streaming" as const,
      checklist: [
        "按每小时 4K 视频消耗约 5–7GB 估算，常看高画质流媒体应优先看 150GB–500GB 档（如微风网络、飞猫云、梯子云、闪跃、浪网）。",
        "留意是否有高倍率节点导致流量快速扣减。",
        "本站对流媒体实时解锁状态标记为待本地验证，建议月付先测常看片库。"
      ]
    }
  ];

  const recDepth = 1;
  pages.push({
    meta: {
      outputPath: "recommend/index.html",
      canonicalPath: "/recommend/",
      title: "梯子推荐与机场分类选购指南 - 按预算与场景筛选 14 家机场 | 一毛机场",
      description: "按低预算、高端专线、新手入门、稳定优先、AI 服务与流媒体六大场景分类整理 14 家机场推荐与选购核查建议。",
      h1: "梯子推荐：按预算与使用场景选择合适方案",
      navKey: "recommend",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "机场推荐", path: "recommend/index.html" }
      ],
      searchCategory: "推荐专题",
      searchKeywords: "梯子推荐 机场推荐 场景选购"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>梯子推荐：按预算与使用场景选择合适方案</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">不同用户对月预算、流量配额、协议兼容性与设备上限的权重不同。点击下方场景专题筛选对应机场，或直接跳转<a href="${rel(recDepth, "ranking/overall/index.html")}">综合排行榜</a>。</p>
        <div class="grid grid-3">
          ${recTopics
            .map(
              (t) => `<article class="card">
            <h2 style="font-size:1.15rem;"><a href="${rel(recDepth, `recommend/${t.slug}/index.html`)}">${escapeHtml(t.h1)}</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(t.intro)}</p>
            <a class="btn btn-secondary btn-sm" href="${rel(recDepth, `recommend/${t.slug}/index.html`)}" style="margin-top:auto;">进入专题 →</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`
  });

  for (const topic of recTopics) {
    const d = 2;
    const matchedAirports = AIRPORTS.filter((a) => a.categoryTags.includes(topic.filterTag));
    const displayAirports = matchedAirports.length > 0 ? matchedAirports : AIRPORTS;
    pages.push({
      meta: {
        outputPath: `recommend/${topic.slug}/index.html`,
        canonicalPath: `/recommend/${topic.slug}/`,
        title: topic.title,
        description: topic.desc,
        h1: topic.h1,
        navKey: "recommend",
        breadcrumbs: [
          { name: "首页", path: "index.html" },
          { name: "机场推荐", path: "recommend/index.html" },
          { name: topic.h1, path: `recommend/${topic.slug}/index.html` }
        ],
        searchCategory: "推荐专题",
        searchKeywords: topic.kw
      },
      body: `
    <section class="section">
      <div class="container">
        <h1>${escapeHtml(topic.h1)}</h1>
        <div class="sibling-pills" aria-label="场景专题切换">
          ${recTopics
            .map((t) => {
              const cls = t.slug === topic.slug ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
              const shortNames: Record<string, string> = {
                budget: "低预算性价比",
                premium: "高端专线",
                beginner: "新手入门",
                stable: "稳定优先",
                ai: "AI 服务",
                streaming: "流媒体大流量"
              };
              return `<a class="${cls}" href="${rel(d, `recommend/${t.slug}/index.html`)}">${shortNames[t.slug] || t.slug}</a>`;
            })
            .join("\n          ")}
        </div>
        <p style="max-width:780px;">${escapeHtml(topic.intro)}</p>

        <div class="callout" style="max-width:860px;">
          <span class="callout-title">本场景核查要点</span>
          <ul style="margin:0;">
            ${topic.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("\n            ")}
          </ul>
        </div>

        <h2 style="margin-top:2rem;">符合本场景的机场参考（${displayAirports.length} 家）</h2>
        <p class="section-desc" style="margin-bottom:1.25rem;">以下条目均包含公开套餐价格、起步流量与直达官网入口。</p>
        <div class="spotlight-grid">
          ${displayAirports.map((a) => renderSpotlightRow(a, d)).join("\n          ")}
        </div>

        <div class="card-muted" style="margin-top:2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>
            <strong>下一步建议：</strong>查看<a href="${rel(d, "ranking/value/index.html")}">性价比排行榜</a>按单 GB 成本排序，或打开<a href="${rel(d, "compare/index.html")}">横向对比工具</a>逐项对比。
          </div>
          <a class="btn btn-primary btn-sm" href="${rel(d, "ranking/overall/index.html")}">前往排行榜</a>
        </div>
      </div>
    </section>`
    });
  }

  // 3. 排行榜系统
  const rankIntroPageDepth = 1;
  pages.push({
    meta: {
      outputPath: "ranking/index.html",
      canonicalPath: "/ranking/",
      title: "机场排行榜汇总 - 综合、性价比、低预算与稳定性榜单 | 一毛机场",
      description: "汇总 14 家机场的综合排行榜、性价比每 GB 单价榜、低预算门槛榜与稳定性架构榜。",
      h1: "机场多维度排行榜汇总",
      navKey: "ranking",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "排行榜", path: "ranking/index.html" }
      ],
      searchCategory: "排行榜",
      searchKeywords: "机场排行 性价比排行 便宜机场 稳定机场"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>机场多维度排行榜汇总</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">所有榜单数据均读取自 <code>src/data/airports.ts</code>，公开排序依据并明确区分标准月付、年付折算与不限时流量包。</p>
        <div class="grid grid-2">
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/overall/index.html")}">
            <h2 style="font-size:1.2rem;">综合排行榜</h2>
            <p style="margin:0;">综合比较 14 家机场的线路架构、月付门槛、流量配额与协议生态。</p>
          </a>
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/value/index.html")}">
            <h2 style="font-size:1.2rem;">性价比排行榜（每 GB 成本）</h2>
            <p style="margin:0;">按每 GB 单价公式自动排序，年付折算与不限时流量包清晰标识。</p>
          </a>
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/budget/index.html")}">
            <h2 style="font-size:1.2rem;">低预算排行榜</h2>
            <p style="margin:0;">按最低月门槛从低到高排序，覆盖 ¥4.9 至 ¥30 各档位。</p>
          </a>
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/stable/index.html")}">
            <h2 style="font-size:1.2rem;">稳定性评估排行榜</h2>
            <p style="margin:0;">优先展示 IEPL/IPLC 纯专线与支持 VLESS / Hysteria2 现代协议的品牌。</p>
          </a>
        </div>
      </div>
    </section>`
  });

  const valueSorted = [...AIRPORTS].sort((a, b) => {
    const ca = getBestMonthlyPerGb(a) ?? 999;
    const cb = getBestMonthlyPerGb(b) ?? 999;
    return ca - cb;
  });

  const budgetSorted = [...AIRPORTS].sort((a, b) => (a.startingPrice ?? 999) - (b.startingPrice ?? 999));

  const stableOrderSlugs = [
    "yinxingren",
    "flashleap",
    "lingmao",
    "kuajiecloud",
    "breezenet",
    "wuyou",
    "muguang",
    "laddercloud",
    "wavenet",
    "feimaoyun",
    "quanqiuyun",
    "lingdongcloud",
    "firefly",
    "feiv"
  ];
  const stableSorted = stableOrderSlugs
    .map((s) => AIRPORTS.find((a) => a.slug === s))
    .filter((a): a is Airport => Boolean(a));

  const rankingDefs = [
    {
      slug: "overall",
      title: "2026 机场综合排行榜 - 14 家机场价格、流量与线路总览 | 一毛机场",
      desc: "综合对比微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云。",
      h1: "综合推荐排行榜（14 家机场公开参数版）",
      quickConclusion:
        "追求极致低价与 200GB 大流量可优先查看微风网络（¥8/200GB）与飞V（¥4.9/100GB）；看重 IEPL/IPLC 专线与多设备并发可优先查看隐形人、闪跃 FlashLeap、灵猫、无忧与跨界。",
      basis: [
        "线路架构（IEPL/IPLC 专线、中转优化或常规优化线路）",
        "起步价格、月流量配额及单 GB 真实折算成本",
        "协议栈现代化程度（VLESS / Trojan / Hysteria2 / Shadowsocks）与设备并发数",
        "透明说明：本站未自行执行跨运营商跑分测速，不使用虚构测速分参与排名。"
      ],
      items: AIRPORTS
    },
    {
      slug: "value",
      title: "性价比机场排行榜 - 每 GB 单价自动折算排名 | 一毛机场",
      desc: "按每 GB 单价公式排序 14 家机场：微风网络 ¥0.036–¥0.040/GB、飞猫云 ¥0.046/GB、飞V ¥0.049/GB，严格区分月付、年付折算与不限时包。",
      h1: "性价比排行榜：按每 GB 成本核算排序",
      quickConclusion:
        "按公开套餐单 GB 成本核算，微风网络 Breezenet（入门 ¥0.040/GB，进阶 ¥0.036/GB）、飞猫云（畅享月付 ¥16/350GB，¥0.046/GB）与飞V（¥4.9/100GB，¥0.049/GB）处于性价比第一梯队。",
      basis: [
        "计算公式：每 GB 单价 = 套餐价格 ÷ (标称可用流量 ÷ 节点倍率)",
        "飞猫云 ¥7/月与萤火虫 ¥8/月为年付折算价，列表中已按年付计算并与标准月付明确区分",
        "飞V 的 ¥29/200GB 不限时流量包已标记为 isUnlimitedTime，不直接混作月付套餐排序"
      ],
      items: valueSorted
    },
    {
      slug: "budget",
      title: "低预算便宜机场排行榜 - ¥4.9 至 ¥30 入门门槛对比 | 一毛机场",
      desc: "按入门起步价从低到高排序 14 家机场，包含飞V ¥4.9/月、飞猫云年付折算 ¥7/月、微风网络 ¥8/月等低预算选择。",
      h1: "低预算方案排行榜：入门月付门槛与流量整理",
      quickConclusion:
        "纯月付预算 10 元以内首选飞V（¥4.9/100GB）与微风网络（¥8/200GB）；15–20 元区间可选飞猫云月付版（¥16/350GB）、萤火虫月付版（¥16/160GB）、无忧（¥19/100GB IPLC）与暮光网络/跨界/全球云/灵动云（¥20）。",
      basis: [
        "按各品牌公开最低套餐价格升序排列",
        "同步标明“年付折算”与“标准月付”差异，防止把一次性年付门槛误当成单月无绑定消费",
        "所有优惠码均源自对应资料页面标注，实际可用性以注册结账页为准"
      ],
      items: budgetSorted
    },
    {
      slug: "stable",
      title: "稳定性评估排行榜 - IEPL/IPLC 专线与现代协议排序 | 一毛机场",
      desc: "优先梳理 IEPL 纯专线、IPLC 专线及支持 Hysteria2 / VLESS 的高稳定性候选品牌，附参数对照与直达入口。",
      h1: "稳定性评估排行榜（基于专线定位与协议架构）",
      quickConclusion:
        "从架构定位来看，隐形人（IEPL 纯专线 + Hysteria2/Trojan/SS）、闪跃 FlashLeap（IPLC 纯专线）、灵猫（IPLC）、跨界（全专线）与微风网络（IEPL/IPLC + VLESS）具备更明确的专线与多协议基础。",
      basis: [
        "优先排序明确标注 IEPL / IPLC 纯专线及全专线架构的品牌",
        "结合 VLESS、Trojan、Hysteria2 等协议的抗丢包与抗干扰特性",
        "明确声明：各地宽带实际晚高峰丢包率属于“尚未核实”，建议通过短周期月付验证。"
      ],
      items: stableSorted
    }
  ];

  for (const r of rankingDefs) {
    const d = 2;
    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: r.h1,
      itemListElement: r.items.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: a.name,
        url: `${SITE_DOMAIN}/review/${a.slug}/`
      }))
    };

    pages.push({
      meta: {
        outputPath: `ranking/${r.slug}/index.html`,
        canonicalPath: `/ranking/${r.slug}/`,
        title: r.title,
        description: r.desc,
        h1: r.h1,
        navKey: "ranking",
        breadcrumbs: [
          { name: "首页", path: "index.html" },
          { name: "排行榜", path: "ranking/index.html" },
          { name: r.h1, path: `ranking/${r.slug}/index.html` }
        ],
        extraSchemas: [itemListSchema],
        searchCategory: "排行榜",
        searchKeywords: `${r.h1} 排行榜 性价比`
      },
      body: `
    <section class="section">
      <div class="container">
        <div class="card-meta" style="margin-bottom:0.65rem;">
          <span class="tag tag-blue">数据更新：${LAST_UPDATED}</span>
          <span class="tag">覆盖全部 14 个品牌</span>
        </div>
        <h1>${escapeHtml(r.h1)}</h1>
        <div class="sibling-pills" aria-label="排行榜单切换">
          ${rankingDefs
            .map((rk) => {
              const cls = rk.slug === r.slug ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
              const shortRankNames: Record<string, string> = {
                overall: "综合排行榜",
                value: "性价比排行榜",
                budget: "低预算排行榜",
                stable: "稳定性排行榜"
              };
              return `<a class="${cls}" href="${rel(d, `ranking/${rk.slug}/index.html`)}">${shortRankNames[rk.slug] || rk.slug}</a>`;
            })
            .join("\n          ")}
        </div>

        <div class="callout">
          <span class="callout-title">快速结论</span>
          <p style="margin:0;">${escapeHtml(r.quickConclusion)}</p>
        </div>

        <h2>前三名速览（Top 3）</h2>
        <div class="podium-grid">
          ${r.items
            .slice(0, 3)
            .map(
              (a, idx) => `<article class="podium-card">
            <div class="card-meta">
              <span class="tag tag-blue">#${idx + 1}</span>
              <span class="tag">${escapeHtml(a.lineType)}</span>
            </div>
            <h3 class="card-title"><a href="${rel(d, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a></h3>
            <p style="font-size:0.88rem;margin:0;">${escapeHtml(formatPriceLabel(a))} · ${escapeHtml(formatQuotaSummary(a))}</p>
            <div style="display:flex;gap:0.45rem;margin-top:auto;padding-top:0.35rem;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(d, `review/${a.slug}/index.html`)}">深度评测</a>
            </div>
          </article>`
            )
            .join("\n          ")}
        </div>

        <h2>排名依据与规则说明</h2>
        <ul>
          ${r.basis.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n          ")}
        </ul>

        <h2 style="margin-top:1.75rem;">完整比较表格</h2>
        <div class="table-wrap" style="margin-bottom:2rem;">
          <table>
            <thead>
              <tr>
                <th>排序</th>
                <th>品牌</th>
                <th>起步价格</th>
                <th>套餐流量与每 GB 成本</th>
                <th>线路类型</th>
                <th>设备限制</th>
                <th>协议</th>
                <th>操作入口</th>
              </tr>
            </thead>
            <tbody>
              ${r.items
                .map((a, idx) => {
                  const perGbText = a.plans
                    .map((p) => {
                      const cost = calculatePerGbCost(p);
                      if (p.isUnlimitedTime) return `${p.name}: ¥${p.price}/${p.dataGb}GB (不限时)`;
                      if (cost !== null) return `${p.name}: ¥${cost.toFixed(3)}/GB`;
                      return `${p.name}: 尚未核实`;
                    })
                    .join("<br>");
                  const aff = a.affiliateUrl
                    ? `<a href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow"><strong>直达</strong></a><span>·</span>`
                    : "";
                  return `<tr>
                <td class="td-nowrap"><strong>#${idx + 1}</strong></td>
                <td class="td-nowrap"><a href="${rel(d, `airport/${a.slug}/index.html`)}"><strong>${escapeHtml(a.name)}</strong></a></td>
                <td class="td-nowrap">${formatPriceCellHtml(a)}</td>
                <td>${perGbText}</td>
                <td class="td-nowrap">${escapeHtml(a.lineType)}</td>
                <td class="td-nowrap">${escapeHtml(a.deviceLimit || "尚未核实")}</td>
                <td>${escapeHtml(a.protocols.slice(0, 2).join("、"))}</td>
                <td class="td-nowrap"><span class="table-actions">${aff}<a href="${rel(d, `review/${a.slug}/index.html`)}">评测</a></span></td>
              </tr>`;
                })
                .join("\n              ")}
            </tbody>
          </table>
        </div>

        <h2>各品牌适合人群与资料来源</h2>
        <div class="feed-list">
          ${r.items
            .map(
              (a, idx) => `<div class="feed-item">
            <div>
              <a class="feed-item-title" href="${rel(d, `review/${a.slug}/index.html`)}">#${idx + 1} ${escapeHtml(a.name)} — ${escapeHtml(a.suitableFor.join("；"))}</a>
              <p class="feed-item-desc">${escapeHtml(a.description)}（来源：${escapeHtml(a.sources.join(" , "))}）</p>
            </div>
            <div style="display:flex;gap:0.4rem;flex-shrink:0;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(d, `airport/${a.slug}/index.html`)}">资料</a>
            </div>
          </div>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`
    });
  }

  // 4. 横向对比页面 (/compare/)
  const cmpDepth = 1;
  pages.push({
    meta: {
      outputPath: "compare/index.html",
      canonicalPath: "/compare/",
      title: "机场横向对比工具 - 14 家机场价格、流量、协议与设备对照 | 一毛机场",
      description:
        "支持从微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云、全球云中任选 2 至 4 家进行横向对比。",
      h1: "机场横向对比工具",
      navKey: "compare",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "横向对比", path: "compare/index.html" }
      ],
      extraScripts: ["js/airports-data.js", "js/compare.js"],
      searchCategory: "工具",
      searchKeywords: "机场对比 横向比较 参数对照"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>机场横向对比工具</h1>
        <p class="section-desc" style="margin-bottom:1.25rem;">从下拉菜单选择 2–4 个机场品牌并排对照全部关键参数。所有数据均同步自统一数据库（<code>src/data/airports.ts</code>）。</p>

        <div id="compare-app">
          <div class="compare-controls">
            <label for="compare-select" style="font-weight:600;">添加候选品牌：</label>
            <select id="compare-select"></select>
            <button type="button" class="btn btn-primary btn-sm" id="compare-add-btn">添加到对比表</button>
            <div class="compare-chips" id="compare-chips" aria-live="polite"></div>
          </div>

          <div id="compare-table-area">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>比较维度</th>
                    ${AIRPORTS.slice(0, 3).map((a) => `<th>${escapeHtml(a.name)}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  <tr><th>起步价格</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(formatPriceLabel(a))}</td>`).join("")}</tr>
                  <tr><th>起步流量</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(formatQuotaSummary(a))}</td>`).join("")}</tr>
                  <tr><th>线路类型</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(a.lineType)}</td>`).join("")}</tr>
                  <tr><th>设备限制</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(a.deviceLimit || "尚未核实")}</td>`).join("")}</tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p style="font-size:0.88rem;color:#64748b;margin-top:1rem;">提示：移动端支持左右滑动表格。如需查看单品牌详细套餐表与测速参考，请访问<a href="${rel(cmpDepth, "review/index.html")}">独立评测栏目</a>。</p>
      </div>
    </section>`
  });

  // 5. 网站可信度页面 & 404
  const trustPages: { slug: string; title: string; desc: string; h1: string; html: string }[] = [
    {
      slug: "about",
      title: "关于我们 - 站点定位与资料整理方式 | 一毛机场",
      desc: "了解一毛机场资讯（yimaojichang.world）的建站初衷、14 家品牌收录方式与客观资料整理原则。",
      h1: "关于一毛机场资讯",
      html: `
        <p><strong>一毛机场资讯（yimaojichang.world）</strong>是一个面向中文用户的机场节点推荐、性价比核算与客户端教程资讯站点。</p>
        <h2>我们解决什么问题</h2>
        <p>用户在搜索“机场推荐”、“性价比机场”或“VPN 推荐”时，经常遇到虚构测速排行、隐瞒高倍率计费与年付折算套路等问题。本站希望用结构化参数表和透明核算公式，降低信息不对称。</p>
        <h2>真实性原则</h2>
        <p>本站收录的 14 个机场品牌价格、流量与节点测速参考均标明出处与核对日期；对于未在本站开展实地复测的指标，一律如实说明核验边界。</p>`
    },
    {
      slug: "contact",
      title: "联系方式与勘误反馈 | 一毛机场",
      desc: "通过一毛机场官方 Gmail（xintangtang888@gmail.com）或 Telegram（@xintangtang）提交品牌价格勘误、线路反馈与商务合作对接。",
      h1: "联络我们与资料勘误",
      html: `
        <p>欢迎与<strong>一毛机场资讯（yimaojichang.world）</strong>编辑部取得联系。无论是品牌资费变动勘误、优惠码失效提醒、节点延迟反馈，还是品牌收录与商务合作对接，请认准以下唯一官方联络方式：</p>
        <h2>官方直连渠道</h2>
        <div class="contact-channel-grid" style="margin:1.1rem 0 1.4rem;">
          <div class="contact-channel-card">
            <div class="contact-channel-top">
              <span class="contact-icon-badge contact-icon-gmail" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </span>
              <div>
                <p class="contact-channel-name">Gmail 官方邮箱</p>
                <p class="contact-channel-role">商务合作 · 深度评测 · 正式勘误函</p>
              </div>
            </div>
            <span class="contact-channel-value">xintangtang888@gmail.com</span>
            <div class="contact-channel-actions">
              <a class="btn btn-gmail btn-sm" href="mailto:xintangtang888@gmail.com">发送 Gmail 邮件</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="xintangtang888@gmail.com">复制邮箱</button>
            </div>
          </div>
          <div class="contact-channel-card">
            <div class="contact-channel-top">
              <span class="contact-icon-badge contact-icon-tlg" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </span>
              <div>
                <p class="contact-channel-name">Telegram 官方账号</p>
                <p class="contact-channel-role">即时沟通 · 节点异常反馈 · 快速对接</p>
              </div>
            </div>
            <span class="contact-channel-value">@xintangtang</span>
            <div class="contact-channel-actions">
              <a class="btn btn-telegram btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">前往 Telegram 对话</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="@xintangtang">复制账号</button>
            </div>
          </div>
        </div>
        <h2>反馈受理范围与建议格式</h2>
        <ul>
          <li><strong>价格与套餐勘误</strong>：请附带官网最新套餐页面截图或文字说明，核实后将于次日内同步更新对应品牌档案。</li>
          <li><strong>商务收录与测评对接</strong>：请通过 Gmail 或 Telegram 发送品牌简介、线路架构、月付/年付标准与公开测试信息。</li>
          <li><strong>GitHub 开源勘误通道</strong>：<a href="https://github.com/tangtang856/yimaojichang.world/issues" target="_blank" rel="noopener noreferrer">tangtang856/yimaojichang.world Issues</a></li>
        </ul>
        <p>安全提醒：本站官方域名仅限 <code>https://yimaojichang.world</code>，除上述 Gmail 与 Telegram 账号外，本站不通过任何第三方私人代理或群组进行商业联系。</p>`
    },
    {
      slug: "editorial-policy",
      title: "编辑政策、排行依据与推广披露 | 一毛机场",
      desc: "公开说明一毛机场资讯的内容来源、推荐标准、排行榜计算公式、更新机制与联盟推广链接披露。",
      h1: "编辑政策与评分标准",
      html: `
        <h2>1. 内容来源分类</h2>
        <ul>
          <li><strong>公开整理资料</strong>：品牌起步价格、流量配额、协议、优惠码与节点采样数据整理自指定来源（<code>jiediantuijian.shop</code>）公开页面。</li>
          <li><strong>编辑计算资料</strong>：每 GB 成本核算、月付与年付折算区分、不限时包剥离规则。</li>
          <li><strong>未实测项标明</strong>：本地三大运营商独立复测状态一律标明“尚未核实”。</li>
        </ul>
        <h2>2. 排行榜依据</h2>
        <p>综合榜、性价比榜、低预算榜与稳定性榜均公开展示评判维度，绝不虚构本站实地测速分数。不限时流量包不按月付折算排序。</p>
        <h2>3. 联盟推广链接披露</h2>
        <p>本站部分“直达官网”按钮包含合作推广（Affiliate）推荐链接，通过链接注册或购买不会增加你的消费成本，也不会改变本站对其起步价格、局限性与“尚未核实”项的客观列示。</p>
        <h2>4. 更新机制</h2>
        <p>每篇档案与评测均标注核验日期（${LAST_UPDATED}），套餐调整时同步更新数据库与 Sitemap。</p>`
    },
    {
      slug: "privacy-policy",
      title: "隐私政策 | 一毛机场",
      desc: "说明一毛机场资讯站（yimaojichang.world）对访问日志、本地存储与第三方服务的隐私处理规则。",
      h1: "隐私政策",
      html: `
        <p>一毛机场资讯重视访客隐私。本站作为纯静态资讯网站，不设立用户注册系统，也不主动收集个人身份信息。</p>
        <h2>信息处理说明</h2>
        <ul>
          <li><strong>本地交互功能</strong>：站内搜索与横向对比工具均在浏览器本地运行静态数据，不会将你的筛选记录上传至后台服务器。</li>
          <li><strong>托管与网络基础设施</strong>：网站部署于静态托管与 CDN 服务时，基础 HTTP 访问日志由托管平台按其标准安全策略处理。</li>
          <li><strong>外部链接</strong>：点击“直达官网”跳转至第三方机场服务后，适用对应网站的隐私政策。</li>
        </ul>`
    },
    {
      slug: "disclaimer",
      title: "免责声明与合规使用提示 | 一毛机场",
      desc: "阅读一毛机场资讯的免责声明、价格变动提示以及网络工具合规使用说明。",
      h1: "免责声明",
      html: `
        <p>本站（yimaojichang.world）发布的所有文章、资料档案、价格对比与客户端配置教程，仅作网络技术学习与公开商业资讯参考。</p>
        <ul>
          <li><strong>价格与条款时效</strong>：各机场服务的套餐定价、优惠码有效性、地区可用性与退款规则可能随时调整，下单前请务必以服务商官网实时结账页面为准。</li>
          <li><strong>使用合规性</strong>：请使用者严格遵守所在国家及地区的法律法规，合理合规使用网络代理与加密工具。</li>
          <li><strong>消费风险提示</strong>：本站不对任何第三方机场服务商的持续运营能力承担连带担保，强烈建议新手从月付小额试错开始，切勿盲目购买超长周期套餐。</li>
        </ul>`
    }
  ];

  for (const tp of trustPages) {
    pages.push({
      meta: {
        outputPath: `${tp.slug}/index.html`,
        canonicalPath: `/${tp.slug}/`,
        title: tp.title,
        description: tp.desc,
        h1: tp.h1,
        breadcrumbs: [
          { name: "首页", path: "index.html" },
          { name: tp.h1, path: `${tp.slug}/index.html` }
        ],
        searchCategory: "站点说明",
        searchKeywords: tp.h1
      },
      body: `
    <section class="section">
      <div class="container">
        <article class="article-body" style="max-width:820px;margin:0 auto;">
          <h1>${escapeHtml(tp.h1)}</h1>
          ${tp.html}
        </article>
      </div>
    </section>`
    });
  }

  // 404 页面
  pages.push({
    meta: {
      outputPath: "404.html",
      canonicalPath: "/404.html",
      title: "页面未找到 (404) | 一毛机场",
      description: "你访问的页面不存在或已迁移，请返回首页或使用站内搜索查找机场推荐、排行榜与教程。",
      h1: "404 · 页面未找到",
      noindex: true
    },
    body: `
    <section class="section">
      <div class="container" style="text-align:center;padding:3rem 1rem;">
        <h1>404 · 页面未找到</h1>
        <p style="max-width:600px;margin:0 auto 1.25rem;">你访问的地址不存在、已被移除或 URL 拼写有误。你可以点击顶部“搜索”按钮检索全站内容，或通过下方常用栏目入口返回浏览机场推荐、排行榜、横向对比工具与全平台客户端配置教程。</p>
        <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${rel(0, "index.html")}">返回首页</a>
          <a class="btn btn-secondary" href="${rel(0, "recommend/index.html")}">机场推荐</a>
          <a class="btn btn-secondary" href="${rel(0, "ranking/overall/index.html")}">综合排行</a>
          <a class="btn btn-secondary" href="${rel(0, "compare/index.html")}">横向对比</a>
          <a class="btn btn-secondary" href="${rel(0, "guides/index.html")}">使用教程</a>
        </div>
      </div>
    </section>`
  });

  return pages;
}
