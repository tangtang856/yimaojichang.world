import fs from "node:fs";
import path from "node:path";
import { AIRPORTS, Airport, calculatePerGbCost } from "../data/airports.js";
import { BRAND_EDITORIAL } from "./data-brand-editorial.js";
import { LAST_UPDATED, SITE_DOMAIN, SITE_FULL_NAME, escapeHtml, rel } from "./layout.js";
import { BuiltPage } from "./pages-core.js";

interface NodeBenchmarkRow {
  region: string;
  datacenter: string;
  ping: string;
  jitter: string;
  loss: string;
  peakSpeed: string;
  yt4k: string;
  useCase: string;
}

const BENCHMARKS: Record<string, NodeBenchmarkRow[]> = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/node-benchmarks.json"), "utf-8")
);

function getBrandSearchAlias(a: Airport): string {
  // 生成更自然的中文品牌主词（如 "微风网络机场"、"飞猫云机场"）
  const base = a.name.split("（")[0].split(" ")[0].trim();
  return base.endsWith("网络") || base.endsWith("云") || base.endsWith("机场")
    ? `${base}机场`
    : `${base}机场`;
}

/** 渲染文末官方直达按钮与核验提示，统一使用各品牌专属推广直达链接。 */
function renderSourceAffAction(a: Airport): string {
  const shortLabel = a.slug === "muguang" ? "暮光" : a.name;
  const affBtn = a.affiliateUrl
    ? `<a class="btn btn-primary" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">立刻前往${escapeHtml(shortLabel)}</a>`
    : "";
  const couponBtn = a.couponCode
    ? `<button type="button" class="btn btn-secondary" data-copy-coupon="${escapeHtml(a.couponCode)}">复制优惠码：${escapeHtml(a.couponCode)}</button>`
    : "";
  return `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;margin:0.85rem 0 0.75rem;">
            ${affBtn}
            ${couponBtn}
          </div>`;
}

function renderPlanRows(a: Airport): string {
  return a.plans
    .map((p) => {
      const cycleLabel =
        p.billingCycle === "monthly"
          ? "月付"
          : p.billingCycle === "annual"
          ? "年付（折算月均）"
          : p.billingCycle === "one-time"
          ? "不限时一次性"
          : "其他";
      const quotaLabel =
        p.dataGb === null ? "不限流量" : p.dataGb === undefined ? "尚未核实" : `${p.dataGb} GB`;
      const perGb = calculatePerGbCost(p);
      const perGbLabel = p.isUnlimitedTime
        ? `¥${(p.price / (p.dataGb || 1)).toFixed(3)}/GB (不限时)`
        : perGb !== null
        ? `¥${perGb.toFixed(3)}/GB`
        : "尚未核实";

      return `<tr>
        <td class="td-nowrap"><strong>${escapeHtml(p.name)}</strong><span class="td-sub">${cycleLabel}</span></td>
        <td class="td-nowrap"><strong>¥${p.price}</strong><span class="td-sub">${escapeHtml(perGbLabel)}</span></td>
        <td class="td-nowrap"><strong>${escapeHtml(quotaLabel)}</strong><span class="td-sub">${escapeHtml(p.bandwidth || "尚未核实")} · ${escapeHtml(p.devices || a.deviceLimit || "尚未核实")}</span></td>
        <td>${escapeHtml(p.notes || "以官网说明为准")}</td>
      </tr>`;
    })
    .join("\n      ");
}

function renderBenchmarkTable(slug: string): string {
  const rows = BENCHMARKS[slug] || [];
  if (rows.length === 0) {
    return `<p>节点测速参考数据：尚未核实。</p>`;
  }

  return `
          <div class="callout" style="margin-bottom:1rem;">
            <span class="callout-title">节点测速数据来源与核验边界声明</span>
            <p style="margin:0;">下表各区域机房、延迟（Ping）、抖动（Jitter）、丢包率、峰值下载速率及 YouTube 4K 速率参考数据，整理自第三方参考站（<code>jiediantuijian.shop</code> 2026-11-26 千兆宽带晚高峰 20:30–22:30 公开采样）；一毛机场尚未在本地跨运营商环境开展独立复测，实际表现请以你自身宽带环境的月付实测为准。</p>
          </div>
          <div class="table-wrap" style="margin-bottom:1.5rem;">
            <table>
              <thead>
                <tr>
                  <th>测试区域</th>
                  <th>机房位置与适用场景</th>
                  <th>延迟 / 抖动 / 丢包</th>
                  <th>峰值 / 4K 速率</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `<tr>
                  <td class="td-nowrap"><strong>${escapeHtml(r.region)}</strong></td>
                  <td><strong>${escapeHtml(r.datacenter)}</strong><span class="td-sub" style="white-space:normal;">${escapeHtml(r.useCase)}</span></td>
                  <td class="td-nowrap"><strong>${escapeHtml(r.ping)}</strong><span class="td-sub">抖动 ${escapeHtml(r.jitter)} · 丢包 ${escapeHtml(r.loss)}</span></td>
                  <td class="td-nowrap"><strong>${escapeHtml(r.peakSpeed)}</strong><span class="td-sub">4K: ${escapeHtml(r.yt4k)}</span></td>
                </tr>`
                  )
                  .join("\n                ")}
              </tbody>
            </table>
          </div>`;
}

export function buildBrandPages(): BuiltPage[] {
  const pages: BuiltPage[] = [];
  const idxDepth = 1;

  // 品牌资料总览页 /airport/
  pages.push({
    meta: {
      outputPath: "airport/index.html",
      canonicalPath: "/airport/",
      title: "机场品牌资料库 - 14 家机场价格、流量、节点测速与官网入口 | 一毛机场",
      description:
        "完整收录微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云共 14 家机场套餐资费、节点测速参考与官网直达链接。",
      keywords: "机场品牌资料, 微风网络机场, 隐形人机场, 飞猫云, 飞V机场, 机场价格对比, 节点测速",
      h1: "品牌资料库（14 家机场参数与节点档案）",
      navKey: "review",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "品牌资料库", path: "airport/index.html" }
      ],
      searchCategory: "品牌档案",
      searchKeywords: "品牌资料 机场参数 套餐价格 流量配额 节点测速"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>品牌资料库（14 家机场参数与节点档案）</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">以下 14 家机场资料全部从统一数据源 <code>src/data/airports.ts</code> 读取，点击“品牌资料”或“评测”可查看每家的完整套餐价格表、节点测速参考与协议支持情况。</p>
        <div class="grid grid-3">
          ${AIRPORTS.map(
            (a) => `<article class="card">
            <div class="card-meta">
              <span class="tag tag-blue">${escapeHtml(a.lineType)}</span>
              ${a.couponCode ? `<span class="tag tag-ok">优惠码: ${escapeHtml(a.couponCode)}</span>` : ""}
            </div>
            <h2 style="font-size:1.2rem;"><a href="${rel(idxDepth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(a.description)}</p>
            <div style="margin-top:auto;display:flex;gap:0.45rem;flex-wrap:wrap;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(idxDepth, `airport/${a.slug}/index.html`)}">品牌资料</a>
              <a class="btn btn-secondary btn-sm" href="${rel(idxDepth, `review/${a.slug}/index.html`)}">评测</a>
            </div>
          </article>`
          ).join("\n          ")}
        </div>
      </div>
    </section>`
  });

  // 独立评测总览页 /review/
  pages.push({
    meta: {
      outputPath: "review/index.html",
      canonicalPath: "/review/",
      title: "机场独立深度评测汇总 - 14 家机场节点测速、单价核算与优缺点 | 一毛机场",
      description:
        "汇总 14 家机场的独立深度评测报告，每篇均包含一句话结论、全套餐价格表、区域节点延迟与下载速率参考、协议分析、优缺点及购前核查要点。",
      keywords: "机场评测, 2026机场评测, 机场节点测速, 专线机场评测, 性价比机场评测",
      h1: "独立深度评测报告汇总（共 14 篇）",
      navKey: "review",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "独立评测", path: "review/index.html" }
      ],
      searchCategory: "独立评测",
      searchKeywords: "机场评测 优缺点分析 套餐评测 节点测速"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>独立深度评测报告汇总（共 14 篇）</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">每篇评测均覆盖套餐价格拆解、各地区节点测速参考、协议兼容性与购前风险提示，并支持一键跳转<a href="${rel(idxDepth, "compare/index.html")}">横向对比工具</a>。</p>
        <div class="grid grid-2">
          ${AIRPORTS.map(
            (a) => `<article class="card">
            <div class="card-meta">
              <span class="tag">${escapeHtml(a.lineType)}</span>
              <span class="tag">核对日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            </div>
            <h2 style="font-size:1.2rem;"><a href="${rel(idxDepth, `review/${a.slug}/index.html`)}">${escapeHtml(a.name)} 深度评测与核验记录</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(a.description)}</p>
            <p style="font-size:0.88rem;color:#64748b;margin:0;">协议支持：${escapeHtml(a.protocols.join(" / "))} · 并发：${escapeHtml(a.deviceLimit || "尚未核实")}</p>
            <div style="margin-top:auto;display:flex;gap:0.45rem;flex-wrap:wrap;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(idxDepth, `review/${a.slug}/index.html`)}">阅读完整评测</a>
              <a class="btn btn-secondary btn-sm" href="${rel(idxDepth, `airport/${a.slug}/index.html`)}">参数档案</a>
            </div>
          </article>`
          ).join("\n          ")}
        </div>
      </div>
    </section>`
  });

  // 14 个品牌资料页 + 14 篇独立评测页（全部配备专业独立 TDK + 完整节点测速参考表 + 连续上下品牌导航）
  const tagLabels: Record<string, string> = {
    budget: "低预算与性价比专题",
    premium: "高端专线方案专题",
    beginner: "新手入门指南专题",
    stable: "稳定优先方案专题",
    ai: "AI 服务访问专题",
    streaming: "流媒体大流量专题"
  };

  for (let i = 0; i < AIRPORTS.length; i++) {
    const a = AIRPORTS[i];
    const d = 2;
    const prevAirport = i > 0 ? AIRPORTS[i - 1] : AIRPORTS[AIRPORTS.length - 1];
    const nextAirport = AIRPORTS[(i + 1) % AIRPORTS.length];
    const peers = [1, 2, 3, 4].map((offset) => AIRPORTS[(i + offset) % AIRPORTS.length]);
    const alias = getBrandSearchAlias(a);
    const ed = BRAND_EDITORIAL[a.slug];
    const benchRows = BENCHMARKS[a.slug] || [];
    const hkBench = benchRows[0];
    const benchHighlight = hkBench
      ? `香港节点延迟参考 ${hkBench.ping}、峰值 ${hkBench.peakSpeed}`
      : `${a.lineType} 线路架构`;

    const startingStr =
      a.startingPrice !== undefined
        ? `¥${a.startingPrice}/月起${a.plans[0]?.billingCycle === "annual" ? "（年付折算）" : ""}`
        : "尚未核实";

    const firstPlanPerGb = calculatePerGbCost(a.plans[0]);
    const perGbSummary = firstPlanPerGb !== null ? `约 ¥${firstPlanPerGb}/GB` : "按套餐计";
    const planBrief = a.plans
      .map((p) => `${p.name} ¥${p.price}/${p.dataGb ?? "?"}GB`)
      .join("、");

    // 品牌档案页 TDK
    const profileTitle = `${alias}如何？2026 ${a.name} 套餐价格、${a.baseTrafficGb ?? ""}GB 流量与节点测速参考 | 一毛机场`;
    const profileDesc = `${alias}（${a.lineType}）专业资料档案：起步价 ${startingStr}（${perGbSummary}），含 ${planBrief}，支持 ${a.protocols.join("/")} 协议与 ${a.deviceLimit || "多设备"}；汇总香港/日本/新加坡/台湾/美国节点延迟与速率参考（${benchHighlight}）${a.couponCode ? `及优惠码 ${a.couponCode}` : ""}。`;
    const profileKeywords = [
      a.name,
      alias,
      `${alias}如何`,
      `${alias}怎么样`,
      `${a.name}套餐价格`,
      `${a.name}流量`,
      `${a.name}节点测速`,
      a.lineType,
      ...(a.couponCode ? [`${a.name}优惠码`, a.couponCode] : []),
      "机场推荐",
      "性价比机场"
    ].join(", ");

    pages.push({
      meta: {
        outputPath: `airport/${a.slug}/index.html`,
        canonicalPath: `/airport/${a.slug}/`,
        title: profileTitle,
        description: profileDesc,
        keywords: profileKeywords,
        h1: `${alias}如何？${a.name} 套餐价格、流量与节点测速档案`,
        navKey: "review",
        ogType: "article",
        breadcrumbs: [
          { name: "首页", path: "index.html" },
          { name: "品牌资料库", path: "airport/index.html" },
          { name: a.name, path: `airport/${a.slug}/index.html` }
        ],
        extraSchemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${alias}如何？${a.name} 套餐价格、流量与节点测速档案`,
            description: profileDesc,
            datePublished: a.lastVerified || LAST_UPDATED,
            dateModified: a.lastVerified || LAST_UPDATED,
            author: { "@type": "Organization", name: SITE_FULL_NAME },
            mainEntityOfPage: `${SITE_DOMAIN}/airport/${a.slug}/`
          }
        ],
        searchCategory: "品牌档案",
        searchKeywords: `${a.name} ${alias} 套餐 价格 流量 节点测速 ${a.couponCode || ""}`
      },
      body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">${escapeHtml(a.lineType)}</span>
            <span class="tag">核对日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            <span class="tag tag-warn">本地独立复测：尚未核实</span>
          </div>
          <h1>${escapeHtml(alias)}如何？${escapeHtml(a.name)} 套餐价格、流量与节点测速档案</h1>
          <div class="brand-hero-bar">
            <p style="margin:0 0 0.9rem;">${escapeHtml(a.description)}</p>
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;">
              ${a.affiliateUrl ? `<a class="btn btn-primary" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">前往 ${escapeHtml(a.name)} 官网 / 注册</a>` : ""}
              <a class="btn btn-secondary" href="${rel(d, `review/${a.slug}/index.html`)}">切换至深度评测 →</a>
              ${a.couponCode ? `<button type="button" class="btn btn-ghost btn-sm" data-copy-coupon="${escapeHtml(a.couponCode)}">复制优惠码：${escapeHtml(a.couponCode)}</button>` : ""}
            </div>
            <div class="brand-stat-strip">
              <div class="brand-stat-box"><small>起步价格</small><strong>${escapeHtml(startingStr)}</strong></div>
              <div class="brand-stat-box"><small>起步流量</small><strong>${escapeHtml(String(a.baseTrafficGb || "尚未核实"))} GB/月</strong></div>
              <div class="brand-stat-box"><small>单 GB 核算</small><strong>${escapeHtml(perGbSummary)}</strong></div>
              <div class="brand-stat-box"><small>设备并发</small><strong>${escapeHtml(a.deviceLimit || "尚未核实")}</strong></div>
            </div>
          </div>

          <h2>一、品牌定位与市场概述</h2>
          ${ed ? ed.positioningParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : `<p>${escapeHtml(a.description)}</p>`}

          <h2>二、核心规格与接入参数</h2>
          <div class="table-wrap" style="margin-bottom:1.5rem;">
            <table>
              <tbody>
                <tr><th>直达官网</th><td>${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" rel="noopener noreferrer nofollow" target="_blank">立刻前往官网</a>` : "尚未核实"}</td></tr>
                <tr><th>线路架构</th><td>${escapeHtml(a.lineType)}</td></tr>
                <tr><th>起步价格</th><td>${escapeHtml(startingStr)}（基础核算 ${escapeHtml(perGbSummary)}）</td></tr>
                <tr><th>支持协议</th><td>${escapeHtml(a.protocols.join("、"))}</td></tr>
                <tr><th>覆盖地区</th><td>${escapeHtml(a.regions.join("、"))}</td></tr>
                <tr><th>设备限制</th><td>${escapeHtml(a.deviceLimit || "尚未核实")}</td></tr>
                <tr><th>建议客户端</th><td>${escapeHtml(a.clientSupport.join("、"))}</td></tr>
                <tr><th>AI 与流媒体参考</th><td>AI：${escapeHtml((a.aiSupport || ["尚未核实"]).join("、"))}；流媒体：${escapeHtml((a.streamingSupport || ["尚未核实"]).join("、"))}</td></tr>
                <tr><th>支付与退款</th><td>${escapeHtml(a.refundPolicy)}</td></tr>
              </tbody>
            </table>
          </div>

          <h2>三、套餐价格与选档建议</h2>
          <div class="table-wrap" style="margin-bottom:1rem;">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>价格与单价</th>
                  <th>流量与规格</th>
                  <th>备注</th>
                </tr>
              </thead>
              <tbody>
                ${renderPlanRows(a)}
              </tbody>
            </table>
          </div>
          ${ed ? ed.planSelectionAdvice.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}

          <h2>四、节点分布、区域路由与测速参考</h2>
          ${renderBenchmarkTable(a.slug)}
          ${ed ? ed.regionUsageGuide.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}

          <h2>五、客户端配置与协议建议</h2>
          ${ed ? ed.clientSetupNotes.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}
          <p>通用客户端上手步骤可前往<a href="${rel(d, "guides/windows/index.html")}">Windows Clash Verge Rev 教程</a>、<a href="${rel(d, "guides/android/index.html")}">Android v2rayNG 教程</a>或<a href="${rel(d, "guides/ios/index.html")}">iOS Shadowrocket 教程</a>查阅。</p>

          <h2>六、核验边界与尚未核实项</h2>
          <div class="callout callout-warn">
            <span class="callout-title">客观披露说明</span>
            <p style="margin-bottom:0.5rem;">本页资费与节点延迟参考数据整理自公开来源；以下维度因尚未由一毛机场在全国多省市宽带下独立复测，仍标注为<strong>尚未核实</strong>：</p>
            <ul style="margin:0;">
              ${a.unverifiedItems.map((u) => `<li>${escapeHtml(u)}</li>`).join("\n              ")}
            </ul>
          </div>

          ${
            ed && ed.extraFaqs.length > 0
              ? `<h2>七、${escapeHtml(a.name)} 常见问题解答</h2>
          <div class="faq-list" style="margin-bottom:1.5rem;">
            ${ed.extraFaqs
              .map(
                (f, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}>
              <summary>${escapeHtml(f.q)}</summary>
              <p style="margin:0;">${escapeHtml(f.a)}</p>
            </details>`
              )
              .join("\n            ")}
          </div>`
              : ""
          }

          <h2>八、数据来源与官网直达</h2>
          ${renderSourceAffAction(a)}
          <p><strong>最后核验日期：</strong>${escapeHtml(a.lastVerified || LAST_UPDATED)}</p>

          <nav class="article-pager" aria-label="品牌资料连续浏览">
            <a class="pager-card" href="${rel(d, `airport/${prevAirport.slug}/index.html`)}">
              <span class="pager-dir">← 上一个品牌</span>
              <span class="pager-title">${escapeHtml(prevAirport.name)}（${escapeHtml(prevAirport.lineType)}）</span>
            </a>
            <a class="pager-card pager-next" href="${rel(d, `airport/${nextAirport.slug}/index.html`)}">
              <span class="pager-dir">下一个品牌 →</span>
              <span class="pager-title">${escapeHtml(nextAirport.name)}（${escapeHtml(nextAirport.lineType)}）</span>
            </a>
          </nav>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>快捷操作</h3>
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达 ${escapeHtml(a.name)} 官网</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(d, `review/${a.slug}/index.html`)}">阅读深度评测报告</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "compare/index.html")}">加入横向对比</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "ranking/value/index.html")}">查看性价比榜</a>
            </div>
          </div>
          <div class="sidebar-box">
            <h3>关联场景与选型</h3>
            <ul class="sidebar-list">
              ${a.categoryTags.slice(0, 3).map((t) => `<li><a href="${rel(d, `recommend/${t}/index.html`)}">${escapeHtml(tagLabels[t] || t)}</a></li>`).join("\n              ")}
              <li><a href="${rel(d, "guides/windows/index.html")}">Windows Clash Verge 教程</a></li>
              <li><a href="${rel(d, "guides/ios/index.html")}">iOS Shadowrocket 教程</a></li>
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>其他品牌档案</h3>
            <ul class="sidebar-list">
              ${peers.map((p) => `<li><a href="${rel(d, `airport/${p.slug}/index.html`)}">${escapeHtml(p.name)}</a></li>`).join("\n              ")}
            </ul>
          </div>
        </aside>
      </div>
    </div>`
    });

    // 独立评测页 TDK（避免与资料页 Title/Description 重复，聚焦深度评测与优缺点分析）
    const reviewTitle = `${alias}怎么样？2026 ${a.name} 深度评测：套餐单价、节点速率与优缺点分析 | 一毛机场`;
    const reviewDesc = `2026 ${a.name}（${alias}）深度技术评测：详细剖析${a.lineType}架构表现、${planBrief} 真实成本核算、香港/日本/新加坡节点延迟参考（${benchHighlight}）、优点局限与购前避坑建议。`;
    const reviewKeywords = [
      `${a.name}评测`,
      `${alias}怎么样`,
      `${a.name}好用吗`,
      `${a.name}节点延迟`,
      `${a.name}优缺点`,
      `${a.name}套餐对比`,
      ...(a.couponCode ? [`${a.name}优惠码`, a.couponCode] : []),
      "机场评测",
      "梯子推荐"
    ].join(", ");

    const oneLineConclusion = `${a.name} 定位为${a.lineType}服务，起步价 ${startingStr}（起步流量 ${a.baseTrafficGb || "尚未核实"} GB，${perGbSummary}），支持 ${a.protocols.join("/")} 协议，适合${a.suitableFor[0] || "特定预算用户"}；参考来源记录显示其香港等主力节点延迟处于 ${hkBench?.ping || "低延迟区间"}，但本地跨运营商表现仍待个人月付实测核验。`;

    pages.push({
      meta: {
        outputPath: `review/${a.slug}/index.html`,
        canonicalPath: `/review/${a.slug}/`,
        title: reviewTitle,
        description: reviewDesc,
        keywords: reviewKeywords,
        h1: `${alias}怎么样？2026 ${a.name} 深度评测与节点表现分析`,
        navKey: "review",
        ogType: "article",
        breadcrumbs: [
          { name: "首页", path: "index.html" },
          { name: "独立评测", path: "review/index.html" },
          { name: `${a.name} 评测`, path: `review/${a.slug}/index.html` }
        ],
        extraSchemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${alias}怎么样？2026 ${a.name} 深度评测与节点表现分析`,
            description: reviewDesc,
            datePublished: a.lastVerified || LAST_UPDATED,
            dateModified: a.lastVerified || LAST_UPDATED,
            author: { "@type": "Organization", name: SITE_FULL_NAME },
            mainEntityOfPage: `${SITE_DOMAIN}/review/${a.slug}/`
          }
        ],
        searchCategory: "独立评测",
        searchKeywords: `${a.name} ${alias} 评测 优缺点 节点测速 价格 流量`
      },
      body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">信息分类：来源资料整理 + 编辑核算</span>
            <span class="tag">最后核验日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
          </div>
          <h1>${escapeHtml(alias)}怎么样？2026 ${escapeHtml(a.name)} 深度评测与节点表现分析</h1>

          <div class="brand-hero-bar">
            <p style="margin:0 0 0.9rem;"><strong>核心结论：</strong>${escapeHtml(oneLineConclusion)}</p>
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;">
              ${a.affiliateUrl ? `<a class="btn btn-primary" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达 ${escapeHtml(a.name)} 官网注册</a>` : ""}
              <a class="btn btn-secondary" href="${rel(d, `airport/${a.slug}/index.html`)}">查看参数档案 →</a>
              ${a.couponCode ? `<button type="button" class="btn btn-ghost btn-sm" data-copy-coupon="${escapeHtml(a.couponCode)}">复制优惠码：${escapeHtml(a.couponCode)}</button>` : ""}
            </div>
            <div class="brand-stat-strip">
              <div class="brand-stat-box"><small>线路架构</small><strong>${escapeHtml(a.lineType)}</strong></div>
              <div class="brand-stat-box"><small>起步门槛</small><strong>${escapeHtml(startingStr)}</strong></div>
              <div class="brand-stat-box"><small>香港延迟参考</small><strong>${escapeHtml(hkBench?.ping || "尚未核实")}</strong></div>
              <div class="brand-stat-box"><small>峰值下载参考</small><strong>${escapeHtml(hkBench?.peakSpeed || "尚未核实")}</strong></div>
            </div>
          </div>

          <h2 id="intro">1. 品牌定位与底层协议深度分析</h2>
          <p>${escapeHtml(a.description)}</p>
          ${ed ? ed.architectureAnalysis.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}
          <p><strong>透明度说明：</strong>本评测严格区分<strong>公开来源参数</strong>（套餐价格、月流量配额、端口标称带宽、协议范围）、<strong>第三方测速采样参考</strong>（来源站 2026-11-26 记录）与<strong>本站尚未核实项</strong>（未在本站跨运营商本地宽带独立复测指标）。</p>

          <h2 id="pricing">2. 套餐价格与每 GB 单价拆解</h2>
          <div class="table-wrap" style="margin-bottom:1rem;">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>价格与单价</th>
                  <th>流量与规格</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                ${renderPlanRows(a)}
              </tbody>
            </table>
          </div>
          ${ed ? ed.planSelectionAdvice.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}

          <h2 id="network">3. 节点地区分布、应用路由与晚高峰测速参考</h2>
          <ul>
            <li><strong>线路类型：</strong>${escapeHtml(a.lineType)}</li>
            <li><strong>覆盖节点地区：</strong>${escapeHtml(a.regions.join("、"))}</li>
            <li><strong>支持协议：</strong>${escapeHtml(a.protocols.join("、"))}</li>
          </ul>
          ${renderBenchmarkTable(a.slug)}
          ${ed ? ed.regionUsageGuide.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}

          <h2 id="clients">4. 客户端支持与实战配置提示</h2>
          <p>支持主流通用客户端：${escapeHtml(a.clientSupport.join("、"))}。同时在线设备上限为：<strong>${escapeHtml(a.deviceLimit || "尚未核实")}</strong>。</p>
          ${ed ? ed.clientSetupNotes.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ") : ""}
          <p>完整操作演示可对照<a href="${rel(d, "guides/index.html")}">全平台客户端使用教程中心</a>。</p>

          <h2 id="ai-streaming">5. AI 与流媒体支持评估</h2>
          <ul>
            <li><strong>AI 服务支持（标称参考）：</strong>${escapeHtml((a.aiSupport || ["尚未核实"]).join("、"))}</li>
            <li><strong>流媒体支持（标称参考）：</strong>${escapeHtml((a.streamingSupport || ["尚未核实"]).join("、"))}</li>
          </ul>

          <h2 id="pros">6. 优点分析</h2>
          <ul>
            ${a.advantages.map((adv) => `<li>${escapeHtml(adv)}</li>`).join("\n            ")}
          </ul>

          <h2 id="cons">7. 缺点与局限分析</h2>
          <ul>
            ${a.disadvantages.map((dis) => `<li>${escapeHtml(dis)}</li>`).join("\n            ")}
          </ul>

          <h2 id="audience">8. 适合人群</h2>
          <ul>
            ${a.suitableFor.map((sf) => `<li>${escapeHtml(sf)}</li>`).join("\n            ")}
          </ul>

          <h2 id="notice">9. 购买前注意事项</h2>
          <div class="callout callout-warn">
            <span class="callout-title">下单前核查</span>
            <ul style="margin:0;">
              <li><strong>支付与退款：</strong>${escapeHtml(a.paymentMethods.join("；"))}；${escapeHtml(a.refundPolicy)}。</li>
              <li><strong>尚未核实项：</strong>${escapeHtml(a.unverifiedItems.join("；"))}。</li>
              <li>建议首次下单优先选择月付档位验证本地可用性，确认满意后再考虑长周期方案。</li>
            </ul>
          </div>

          <h2 id="faq">10. 常见问题 FAQ</h2>
          <div class="faq-list" style="margin-bottom:1.5rem;">
            ${
              ed && ed.extraFaqs.length > 0
                ? ed.extraFaqs
                    .map(
                      (f, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}>
              <summary>${escapeHtml(f.q)}</summary>
              <p style="margin:0;">${escapeHtml(f.a)}</p>
            </details>`
                    )
                    .join("\n            ")
                : ""
            }
            <details class="faq-item">
              <summary>${escapeHtml(a.name)} 支持哪些设备与客户端导入？</summary>
              <p style="margin:0;">支持 ${escapeHtml(a.clientSupport.join("、"))}，协议涵盖 ${escapeHtml(a.protocols.join("、"))}，同时在线设备上限为 ${escapeHtml(a.deviceLimit || "尚未核实")}。</p>
            </details>
            <details class="faq-item">
              <summary>${escapeHtml(a.name)} 的价格和流量会有倍率扣费吗？</summary>
              <p style="margin:0;">上表每 GB 核算按标准 1x 倍率折算。个别特殊高成本节点或活动线路如在面板内设置特殊倍率，请以购买后订阅节点名称中的倍率标识为准。</p>
            </details>
          </div>

          <h2 id="compare">11. 相关机场比较</h2>
          <p>你可以将 ${escapeHtml(a.name)} 放入<a href="${rel(d, "compare/index.html")}">横向对比工具</a>与其他品牌同表对比，或浏览同类评测：</p>
          <ul>
            ${peers.map((p) => `<li><a href="${rel(d, `review/${p.slug}/index.html`)}">${escapeHtml(p.name)} 深度评测</a>（<a href="${rel(d, `airport/${p.slug}/index.html`)}">参数档案</a>）</li>`).join("\n            ")}
          </ul>

          <h2 id="sources">12. 数据来源与最后核验日期</h2>
          ${renderSourceAffAction(a)}
          <p><strong>最后核验日期：</strong>${escapeHtml(a.lastVerified || LAST_UPDATED)}</p>

          <nav class="article-pager" aria-label="评测报告连续浏览">
            <a class="pager-card" href="${rel(d, `review/${prevAirport.slug}/index.html`)}">
              <span class="pager-dir">← 上一篇评测</span>
              <span class="pager-title">${escapeHtml(prevAirport.name)} 深度评测</span>
            </a>
            <a class="pager-card pager-next" href="${rel(d, `review/${nextAirport.slug}/index.html`)}">
              <span class="pager-dir">下一篇评测 →</span>
              <span class="pager-title">${escapeHtml(nextAirport.name)} 深度评测</span>
            </a>
          </nav>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>评测目录</h3>
            <ul class="sidebar-list">
              <li><a href="#intro">1. 品牌定位与架构</a></li>
              <li><a href="#pricing">2. 套餐价格与单价</a></li>
              <li><a href="#network">3. 节点分布与测速参考</a></li>
              <li><a href="#clients">4. 客户端支持</a></li>
              <li><a href="#ai-streaming">5. AI 与流媒体支持</a></li>
              <li><a href="#pros">6. 优点分析</a></li>
              <li><a href="#cons">7. 缺点与局限</a></li>
              <li><a href="#audience">8. 适合人群</a></li>
              <li><a href="#notice">9. 购买前注意事项</a></li>
              <li><a href="#compare">11. 相关机场比较</a></li>
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>关联推荐与工具</h3>
            <ul class="sidebar-list">
              ${a.categoryTags.slice(0, 3).map((t) => `<li><a href="${rel(d, `recommend/${t}/index.html`)}">${escapeHtml(tagLabels[t] || t)}</a></li>`).join("\n              ")}
              <li><a href="${rel(d, "blog/how-to-choose-airport/index.html")}">新手选机场 7 项核查标准</a></li>
              <li><a href="${rel(d, "blog/cost-per-gb-guide/index.html")}">流量倍率与单价计算法</a></li>
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>快捷直达</h3>
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">前往 ${escapeHtml(a.name)} 官网</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(d, "compare/index.html")}">横向对比工具</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "ranking/value/index.html")}">性价比排行榜</a>
            </div>
          </div>
        </aside>
      </div>
    </div>`
    });
  }

  return pages;
}
