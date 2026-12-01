import { AIRPORTS, Airport, calculatePerGbCost } from "../data/airports.js";
import { LAST_UPDATED, SITE_DOMAIN, SITE_FULL_NAME, escapeHtml, rel } from "./layout.js";
import { BuiltPage } from "./pages-core.js";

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
        ? `¥${perGb}/GB`
        : "尚未核实";

      return `<tr>
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td>${cycleLabel}</td>
        <td>¥${p.price}</td>
        <td>${escapeHtml(quotaLabel)}</td>
        <td>${escapeHtml(p.bandwidth || "尚未核实")}</td>
        <td>${escapeHtml(p.devices || a.deviceLimit || "尚未核实")}</td>
        <td>${escapeHtml(perGbLabel)}</td>
        <td>${escapeHtml(p.notes || "以官网说明为准")}</td>
      </tr>`;
    })
    .join("\n      ");
}

export function buildBrandPages(): BuiltPage[] {
  const pages: BuiltPage[] = [];
  const idxDepth = 1;

  // 品牌资料总览页 /airport/
  pages.push({
    meta: {
      outputPath: "airport/index.html",
      canonicalPath: "/airport/",
      title: "机场品牌资料库 - 14 家机场价格、流量、协议与官网入口 | 一猫机场",
      description:
        "完整收录微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云共 14 家机场套餐资料。",
      h1: "品牌资料库（14 家机场参数档案）",
      navKey: "review",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "品牌资料库", path: "airport/index.html" }
      ],
      searchCategory: "品牌档案",
      searchKeywords: "品牌资料 机场参数 套餐价格 流量配额"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>品牌资料库（14 家机场参数档案）</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">以下 14 家机场资料全部从统一数据源 <code>src/data/airports.ts</code> 读取，点击“直达官网”可前往对应注册页面，点击“品牌资料”或“独立评测”查看完整套餐细节。</p>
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
      title: "机场独立深度评测汇总 - 14 家机场客观优缺点与未核实项披露 | 一猫机场",
      description:
        "汇总 14 家机场的独立深度评测报告，每篇均包含一句话结论、全套餐价格表、线路协议分析、优缺点及尚未核实项披露。",
      h1: "独立深度评测报告汇总（共 14 篇）",
      navKey: "review",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "独立评测", path: "review/index.html" }
      ],
      searchCategory: "独立评测",
      searchKeywords: "机场评测 优缺点分析 套餐评测"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>独立深度评测报告汇总（共 14 篇）</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">每篇评测严格区分公开整理资料与尚未实地测速项，并可直达<a href="${rel(idxDepth, "compare/index.html")}">横向对比工具</a>。</p>
        <div class="grid grid-2">
          ${AIRPORTS.map(
            (a) => `<article class="card">
            <div class="card-meta">
              <span class="tag">${escapeHtml(a.lineType)}</span>
              <span class="tag">核对日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            </div>
            <h2 style="font-size:1.2rem;"><a href="${rel(idxDepth, `review/${a.slug}/index.html`)}">${escapeHtml(a.name)} 深度评测与核验记录</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(a.description)}</p>
            <p style="font-size:0.88rem;color:#b45309;margin:0;">尚未核实：${escapeHtml(a.unverifiedItems[0] || "本地测速尚未核实")}</p>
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

  // 14 个品牌资料页 + 14 篇独立评测页
  for (const a of AIRPORTS) {
    const d = 2;
    const peers = AIRPORTS.filter((p) => p.id !== a.id).slice(0, 4);
    const startingStr =
      a.startingPrice !== undefined
        ? `¥${a.startingPrice}/月起${a.plans[0]?.billingCycle === "annual" ? "（年付折算）" : ""}`
        : "尚未核实";

    pages.push({
      meta: {
        outputPath: `airport/${a.slug}/index.html`,
        canonicalPath: `/airport/${a.slug}/`,
        title: `${a.name} 资料页 - 套餐价格、流量配额、协议与官网入口 | 一猫机场`,
        description: `${a.name} 资料整理：起步价 ${startingStr}，起步流量 ${a.baseTrafficGb || "尚未核实"} GB，${a.lineType} 架构，含协议、地区、优惠码与官网直达链接。`,
        h1: `${a.name} 套餐价格与核心参数`,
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
            headline: `${a.name} 套餐价格与核心参数`,
            datePublished: a.lastVerified || LAST_UPDATED,
            dateModified: a.lastVerified || LAST_UPDATED,
            author: { "@type": "Organization", name: SITE_FULL_NAME },
            mainEntityOfPage: `${SITE_DOMAIN}/airport/${a.slug}/`
          }
        ],
        searchCategory: "品牌档案",
        searchKeywords: `${a.name} 资料 套餐 价格 流量 优惠码`
      },
      body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">${escapeHtml(a.lineType)}</span>
            <span class="tag">核对日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            <span class="tag tag-warn">本地实测：尚未核实</span>
          </div>
          <h1>${escapeHtml(a.name)} 套餐价格与核心参数</h1>
          <p>${escapeHtml(a.description)}</p>

          ${
            a.affiliateUrl
              ? `<div style="margin-bottom:1.25rem;display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;">
            <a class="btn btn-primary" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">前往 ${escapeHtml(a.name)} 官网 / 注册</a>
            ${a.couponCode ? `<span class="tag tag-ok">参考优惠码：${escapeHtml(a.couponCode)}</span>` : ""}
          </div>`
              : ""
          }

          <h2>核心规格摘要</h2>
          <div class="table-wrap" style="margin-bottom:1.5rem;">
            <table>
              <tbody>
                <tr><th>直达官网</th><td>${a.affiliateUrl ? `<a href="${escapeHtml(a.affiliateUrl)}" rel="noopener noreferrer nofollow" target="_blank">${escapeHtml(a.affiliateUrl)}</a>` : "尚未核实"}</td></tr>
                <tr><th>线路类型</th><td>${escapeHtml(a.lineType)}</td></tr>
                <tr><th>支持协议</th><td>${escapeHtml(a.protocols.join("、"))}</td></tr>
                <tr><th>覆盖地区</th><td>${escapeHtml(a.regions.join("、"))}</td></tr>
                <tr><th>设备限制</th><td>${escapeHtml(a.deviceLimit || "尚未核实")}</td></tr>
                <tr><th>建议客户端</th><td>${escapeHtml(a.clientSupport.join("、"))}</td></tr>
                <tr><th>支付与退款</th><td>${escapeHtml(a.refundPolicy)}</td></tr>
              </tbody>
            </table>
          </div>

          <h2>套餐价格与流量表</h2>
          <div class="table-wrap" style="margin-bottom:1.5rem;">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>价格</th>
                  <th>可用流量</th>
                  <th>标称带宽</th>
                  <th>设备上限</th>
                  <th>每 GB 成本</th>
                  <th>备注</th>
                </tr>
              </thead>
              <tbody>
                ${renderPlanRows(a)}
              </tbody>
            </table>
          </div>

          <h2>核验边界与尚未核实项</h2>
          <div class="callout callout-warn">
            <span class="callout-title">资料区分声明</span>
            <p style="margin-bottom:0.5rem;">本页套餐价格、流量配额与协议整理自来源页面；以下指标因未在本站完成标准化本地抽测，统一标为<strong>尚未核实</strong>：</p>
            <ul style="margin:0;">
              ${a.unverifiedItems.map((u) => `<li>${escapeHtml(u)}</li>`).join("\n              ")}
            </ul>
          </div>

          <h2>数据来源</h2>
          <ul>
            ${a.sources.map((s) => `<li><a href="${escapeHtml(s)}" rel="noopener noreferrer nofollow" target="_blank">${escapeHtml(s)}</a></li>`).join("\n            ")}
          </ul>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>快捷操作</h3>
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              ${a.affiliateUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达 ${escapeHtml(a.name)} 官网</a>` : ""}
              <a class="btn btn-secondary btn-sm" href="${rel(d, `review/${a.slug}/index.html`)}">阅读深度评测</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "compare/index.html")}">加入横向对比</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "ranking/value/index.html")}">查看性价比榜</a>
            </div>
          </div>
          <div class="sidebar-box">
            <h3>其他品牌资料</h3>
            <ul class="sidebar-list">
              ${peers.map((p) => `<li><a href="${rel(d, `airport/${p.slug}/index.html`)}">${escapeHtml(p.name)}</a></li>`).join("\n              ")}
            </ul>
          </div>
        </aside>
      </div>
    </div>`
    });

    const oneLineConclusion = `${a.name} 定位为${a.lineType}服务，起步价 ${startingStr}（起步流量 ${a.baseTrafficGb || "尚未核实"} GB），支持 ${a.protocols.join("/")} 协议，适合${a.suitableFor[0] || "特定预算用户"}；本地宽带晚高峰真实速率与实时解锁命中率暂未在本站实测（标为“尚未核实”），建议首次优先短周期试用。`;

    pages.push({
      meta: {
        outputPath: `review/${a.slug}/index.html`,
        canonicalPath: `/review/${a.slug}/`,
        title: `${a.name} 深度评测 - 套餐单价核算、优缺点与购前注意 | 一猫机场`,
        description: `${a.name} 独立评测：含一句话结论、套餐价格流量表、协议支持、优缺点分析、适用人群、购前注意、相关比较与直达入口。`,
        h1: `${a.name} 深度评测与核验记录`,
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
            headline: `${a.name} 深度评测与核验记录`,
            datePublished: a.lastVerified || LAST_UPDATED,
            dateModified: a.lastVerified || LAST_UPDATED,
            author: { "@type": "Organization", name: SITE_FULL_NAME },
            mainEntityOfPage: `${SITE_DOMAIN}/review/${a.slug}/`
          }
        ],
        searchCategory: "独立评测",
        searchKeywords: `${a.name} 评测 优缺点 价格 流量`
      },
      body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">信息分类：来源资料整理 + 编辑核算</span>
            <span class="tag">最后核验日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
          </div>
          <h1>${escapeHtml(a.name)} 深度评测与核验记录</h1>

          <div class="callout">
            <span class="callout-title">一句话结论</span>
            <p style="margin:0;">${escapeHtml(oneLineConclusion)}</p>
          </div>

          ${
            a.affiliateUrl
              ? `<div style="margin-bottom:1.25rem;display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;">
            <a class="btn btn-primary" href="${escapeHtml(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达 ${escapeHtml(a.name)} 官网注册</a>
            ${a.couponCode ? `<span class="tag tag-ok">参考优惠码：${escapeHtml(a.couponCode)}</span>` : ""}
          </div>`
              : ""
          }

          <h2 id="intro">1. 机场基本介绍</h2>
          <p>${escapeHtml(a.description)}</p>
          <p><strong>数据透明度声明：</strong>本评测严格区分<strong>公开来源参数</strong>（套餐价格、月流量配额、端口标称带宽、协议范围）、<strong>编辑计算结果</strong>（每 GB 单价折算）与<strong>尚未核实资料</strong>（本地运营商实际测速、丢包率与实时解锁）。</p>

          <h2 id="pricing">2. 套餐价格与流量表</h2>
          <div class="table-wrap" style="margin-bottom:1.25rem;">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>价格</th>
                  <th>流量</th>
                  <th>标称带宽</th>
                  <th>设备上限</th>
                  <th>每 GB 成本</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                ${renderPlanRows(a)}
              </tbody>
            </table>
          </div>

          <h2 id="network">3. 节点地区与线路资料</h2>
          <ul>
            <li><strong>线路类型：</strong>${escapeHtml(a.lineType)}</li>
            <li><strong>覆盖节点地区：</strong>${escapeHtml(a.regions.join("、"))}</li>
            <li><strong>支持协议：</strong>${escapeHtml(a.protocols.join("、"))}</li>
            <li><strong>本地实测速率与丢包率：</strong><span class="tag tag-warn">尚未核实</span></li>
          </ul>

          <h2 id="clients">4. 客户端支持与并发上限</h2>
          <p>支持主流通用客户端：${escapeHtml(a.clientSupport.join("、"))}。设备并发上限为：<strong>${escapeHtml(a.deviceLimit || "尚未核实")}</strong>。配置方法可参照<a href="${rel(d, "guides/index.html")}">客户端使用教程中心</a>。</p>

          <h2 id="ai-streaming">5. AI 与流媒体支持情况</h2>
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
            <details class="faq-item" open>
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
          <ul>
            ${a.sources.map((s) => `<li><a href="${escapeHtml(s)}" rel="noopener noreferrer nofollow" target="_blank">${escapeHtml(s)}</a></li>`).join("\n            ")}
          </ul>
          <p><strong>最后核验日期：</strong>${escapeHtml(a.lastVerified || LAST_UPDATED)}</p>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>评测目录</h3>
            <ul class="sidebar-list">
              <li><a href="#intro">1. 机场基本介绍</a></li>
              <li><a href="#pricing">2. 套餐价格表</a></li>
              <li><a href="#network">3. 节点地区与线路</a></li>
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
