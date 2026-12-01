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
          ? "年付"
          : p.billingCycle === "free"
          ? "免费档"
          : p.billingCycle === "custom"
          ? "自定义月付"
          : "一次性";
      const quotaLabel =
        p.dataGb === null ? "官方不限流量" : p.dataGb === undefined ? "尚未核实" : `${p.dataGb} GB`;
      const perGb = calculatePerGbCost(p);
      const perGbLabel =
        perGb !== null
          ? `${p.currency} ${perGb}/GB`
          : p.dataGb === null
          ? "按时间不限流量"
          : "尚未核实";

      return `<tr>
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td>${cycleLabel}</td>
        <td>${escapeHtml(p.currency)} ${p.price}</td>
        <td>${escapeHtml(quotaLabel)}</td>
        <td>${p.multiplier || 1}x</td>
        <td>${escapeHtml(perGbLabel)}</td>
        <td>${escapeHtml(p.notes || "以官网说明为准")}</td>
      </tr>`;
    })
    .join("\n      ");
}

export function buildBrandPages(): BuiltPage[] {
  const pages: BuiltPage[] = [];

  // 品牌资料总览页 /airport/
  const idxDepth = 1;
  pages.push({
    meta: {
      outputPath: "airport/index.html",
      canonicalPath: "/airport/",
      title: "机场与 VPN 品牌资料库 - 官方套餐、协议与设备参数档案 | 一猫机场",
      description: "集中收录经过核对的 VPN 与隧道服务品牌资料，包含官方套餐价格、支持协议、设备上限、退款条款与未核实边界。",
      h1: "品牌资料库（官方参数档案）",
      navKey: "review",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "品牌资料库", path: "airport/index.html" }
      ],
      searchCategory: "品牌档案",
      searchKeywords: "品牌资料 机场参数 VPN套餐"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>品牌资料库（官方参数档案）</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">以下档案均从统一数据源 <code>src/data/airports.ts</code> 读取，方便快速核对官方定价、协议类型与局限性。</p>
        <div class="grid grid-3">
          ${AIRPORTS.map(
            (a) => `<article class="card">
            <span class="tag tag-blue">核验日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            <h2 style="font-size:1.2rem;"><a href="${rel(idxDepth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(a.description)}</p>
            <div style="margin-top:auto;display:flex;gap:0.5rem;flex-wrap:wrap;">
              <a class="btn btn-primary btn-sm" href="${rel(idxDepth, `airport/${a.slug}/index.html`)}">品牌资料</a>
              <a class="btn btn-secondary btn-sm" href="${rel(idxDepth, `review/${a.slug}/index.html`)}">独立评测</a>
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
      title: "机场与 VPN 独立深度评测汇总 - 客观优缺点与未核实项披露 | 一猫机场",
      description: "汇总一猫机场资讯发布的独立深度评测报告，每篇评测均明确区分官方公开资料、编辑整理信息与尚未核实项。",
      h1: "独立深度评测报告汇总",
      navKey: "review",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "独立评测", path: "review/index.html" }
      ],
      searchCategory: "独立评测",
      searchKeywords: "机场评测 VPN评测 优缺点分析"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>独立深度评测报告汇总</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">每篇独立评测均采用统一 17 项核查结构，包含一句话结论、套餐表、协议与客户端支持、优缺点及购前注意事项，并可直达<a href="${rel(idxDepth, "compare/index.html")}">横向对比工具</a>。</p>
        <div class="grid grid-2">
          ${AIRPORTS.map(
            (a) => `<article class="card">
            <span class="tag">独立评测 · ${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            <h2 style="font-size:1.2rem;"><a href="${rel(idxDepth, `review/${a.slug}/index.html`)}">${escapeHtml(a.name)} 深度评测与核验记录</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(a.description)}</p>
            <p style="font-size:0.88rem;color:#b45309;margin:0;">尚未核实：${escapeHtml(a.unverifiedItems[0] || "本地测速尚未核实")}</p>
            <div style="margin-top:auto;display:flex;gap:0.5rem;flex-wrap:wrap;">
              <a class="btn btn-primary btn-sm" href="${rel(idxDepth, `review/${a.slug}/index.html`)}">阅读完整评测</a>
              <a class="btn btn-secondary btn-sm" href="${rel(idxDepth, `airport/${a.slug}/index.html`)}">参数档案</a>
            </div>
          </article>`
          ).join("\n          ")}
        </div>
      </div>
    </section>`
  });

  // 5 个品牌资料页 + 5 篇独立评测页
  for (const a of AIRPORTS) {
    const d = 2;
    const peers = AIRPORTS.filter((p) => p.id !== a.id).slice(0, 3);

    // Brand Profile: /airport/[slug]/
    pages.push({
      meta: {
        outputPath: `airport/${a.slug}/index.html`,
        canonicalPath: `/airport/${a.slug}/`,
        title: `${a.name} 资料页 - 套餐价格、协议与公开参数核验 | 一猫机场`,
        description: `${a.name} 官方公开资料整理：包含起步价格、套餐流量、支持协议、设备上限、支付方式与尚未核实项说明。`,
        h1: `${a.name} 官方资料与核心参数`,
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
            headline: `${a.name} 官方资料与核心参数`,
            datePublished: a.lastVerified || LAST_UPDATED,
            dateModified: a.lastVerified || LAST_UPDATED,
            author: { "@type": "Organization", name: SITE_FULL_NAME },
            mainEntityOfPage: `${SITE_DOMAIN}/airport/${a.slug}/`
          }
        ],
        searchCategory: "品牌档案",
        searchKeywords: `${a.name} 资料 套餐 价格 协议`
      },
      body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">官方资料已核对</span>
            <span class="tag">最后核验：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            <span class="tag tag-warn">本地实测：尚未核实</span>
          </div>
          <h1>${escapeHtml(a.name)} 官方资料与核心参数</h1>
          <p>${escapeHtml(a.description)}</p>

          <h2>核心规格摘要</h2>
          <div class="table-wrap" style="margin-bottom:1.5rem;">
            <table>
              <tbody>
                <tr><th>官方网站</th><td>${a.officialUrl ? `<a href="${escapeHtml(a.officialUrl)}" rel="noopener noreferrer nofollow" target="_blank">${escapeHtml(a.officialUrl)}</a>` : "尚未核实"}</td></tr>
                <tr><th>支持协议</th><td>${escapeHtml(a.protocols.join("、"))}</td></tr>
                <tr><th>覆盖地区</th><td>${escapeHtml(a.regions.join("、"))}</td></tr>
                <tr><th>设备限制</th><td>${escapeHtml(a.deviceLimit || "尚未核实")}</td></tr>
                <tr><th>支持客户端</th><td>${escapeHtml(a.clientSupport.join("、"))}</td></tr>
                <tr><th>支付方式</th><td>${escapeHtml(a.paymentMethods.join("、"))}</td></tr>
                <tr><th>退款政策</th><td>${escapeHtml(a.refundPolicy)}</td></tr>
              </tbody>
            </table>
          </div>

          <h2>官方套餐价格表</h2>
          <div class="table-wrap" style="margin-bottom:1.5rem;">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>价格</th>
                  <th>标称流量</th>
                  <th>倍率</th>
                  <th>每 GB 核算</th>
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
            <p style="margin-bottom:0.5rem;">本页套餐、协议与设备数来自官方公开文档；以下项目因未进行标准化实地抽测，当前标记为<strong>尚未核实</strong>：</p>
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
              <a class="btn btn-primary btn-sm" href="${rel(d, `review/${a.slug}/index.html`)}">阅读 ${escapeHtml(a.name)} 深度评测</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "compare/index.html")}">加入横向对比</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, "ranking/overall/index.html")}">查看综合排行榜</a>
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

    // Independent Review: /review/[slug]/ (Strict 17-item template)
    const oneLineConclusion = `${a.name} 的官方定价与协议文档透明度较高（${a.startingPrice === 0 ? "含免费入门档" : `${a.currency} ${a.startingPrice}/月起`}），适合${a.suitableFor[0] || "特定需求用户"}；但它在国内宽带环境下的实测速度、流媒体解锁与 AI 风控状态目前均属“尚未核实”，选购前务必先做短周期验证。`;

    pages.push({
      meta: {
        outputPath: `review/${a.slug}/index.html`,
        canonicalPath: `/review/${a.slug}/`,
        title: `${a.name} 深度评测 - 套餐透明度、优缺点分析与未核实项说明 | 一猫机场`,
        description: `${a.name} 独立评测：包含一句话结论、套餐价格表、节点协议、客户端支持、优缺点、适合人群、购前注意事项及数据来源。`,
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
        searchKeywords: `${a.name} 评测 优缺点 值不值得买`
      },
      body: `
    <div class="container">
      <div class="article-layout">
        <article class="article-body">
          <div class="card-meta" style="margin-bottom:0.75rem;">
            <span class="tag tag-blue">信息分类：官方公开资料 + 编辑整理</span>
            <span class="tag">最后核验日期：${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
          </div>
          <h1>${escapeHtml(a.name)} 深度评测与核验记录</h1>

          <!-- 4. 一句话结论 -->
          <div class="callout">
            <span class="callout-title">一句话结论</span>
            <p style="margin:0;">${escapeHtml(oneLineConclusion)}</p>
          </div>

          <!-- 5. 基本介绍 -->
          <h2 id="intro">1. 服务基本介绍</h2>
          <p>${escapeHtml(a.description)}</p>
          <p><strong>数据透明度声明：</strong>本评测严格区分<strong>官方公开资料</strong>（套餐、协议、设备限制、退款规则）、<strong>编辑整理资料</strong>（费用折算与适用人群对比）以及<strong>尚未核实资料</strong>（未在本地多运营商网络环境下完成的测速与实时解锁抽检）。本站不将任何官方宣传当作实际测试结果。</p>

          <!-- 6. 套餐价格表 -->
          <h2 id="pricing">2. 套餐价格表（官方公开数据）</h2>
          <div class="table-wrap" style="margin-bottom:1.25rem;">
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>价格</th>
                  <th>标称流量</th>
                  <th>倍率</th>
                  <th>每 GB 成本</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                ${renderPlanRows(a)}
              </tbody>
            </table>
          </div>

          <!-- 7. 节点与线路资料 -->
          <h2 id="network">3. 节点地区与协议线路资料</h2>
          <ul>
            <li><strong>官方公开地区范围：</strong>${escapeHtml(a.regions.join("、"))}</li>
            <li><strong>核心传输协议：</strong>${escapeHtml(a.protocols.join("、"))}</li>
            <li><strong>实际速度与丢包率：</strong><span class="tag tag-warn">尚未核实</span>（未进行跨运营商晚高峰实测，不虚构带宽数值）</li>
          </ul>

          <!-- 8. 客户端支持 -->
          <h2 id="clients">4. 客户端与平台支持</h2>
          <p>支持平台：${escapeHtml(a.clientSupport.join("、"))}。同时在线设备上限：<strong>${escapeHtml(a.deviceLimit || "尚未核实")}</strong>。</p>
          <p>如果你习惯使用 Clash Verge Rev、v2rayNG 或 Shadowrocket 等第三方代理客户端，请注意确认该服务是否提供标准订阅转换，或者需使用官方客户端 / 导出 WireGuard 配置文件（具体操作可参照<a href="${rel(d, "guides/index.html")}">客户端教程中心</a>）。</p>

          <!-- 9. AI 与流媒体支持 -->
          <h2 id="ai-streaming">5. AI 服务与流媒体支持情况</h2>
          <ul>
            <li><strong>AI 服务访问：</strong>${escapeHtml((a.aiSupport || ["尚未核实"]).join("；"))}</li>
            <li><strong>流媒体解锁：</strong>${escapeHtml((a.streamingSupport || ["尚未核实"]).join("；"))}</li>
          </ul>

          <!-- 10. 优点分析 -->
          <h2 id="pros">6. 优点分析</h2>
          <ul>
            ${a.advantages.map((adv) => `<li>${escapeHtml(adv)}</li>`).join("\n            ")}
          </ul>

          <!-- 11. 缺点与局限 -->
          <h2 id="cons">7. 缺点与局限分析</h2>
          <ul>
            ${a.disadvantages.map((dis) => `<li>${escapeHtml(dis)}</li>`).join("\n            ")}
          </ul>

          <!-- 12. 适合人群 -->
          <h2 id="audience">8. 适合人群</h2>
          <ul>
            ${a.suitableFor.map((sf) => `<li>${escapeHtml(sf)}</li>`).join("\n            ")}
          </ul>

          <!-- 13. 购买前注意事项 -->
          <h2 id="notice">9. 购买前注意事项</h2>
          <div class="callout callout-warn">
            <span class="callout-title">下单前核查</span>
            <ul style="margin:0;">
              <li><strong>支付与退款：</strong>支持 ${escapeHtml(a.paymentMethods.join("、"))}；退款政策为“${escapeHtml(a.refundPolicy)}”。</li>
              <li><strong>实测空缺项：</strong>${escapeHtml(a.unverifiedItems.join("；"))}。</li>
              <li>建议先选择免费档或最短计费周期确认本地网络可用性，再决定是否长期使用。</li>
            </ul>
          </div>

          <!-- 14. FAQ -->
          <h2 id="faq">10. 常见问题 FAQ</h2>
          <div class="faq-list" style="margin-bottom:1.5rem;">
            <details class="faq-item" open>
              <summary>${escapeHtml(a.name)} 可以直接导入 Clash 或 Shadowrocket 使用吗？</summary>
              <p style="margin:0;">商业 VPN 通常优先提供官方客户端；部分服务支持导出 WireGuard / OpenVPN 配置或使用 SOCKS5，但不同于提供订阅链接的传统机场，购买前请核对其官网配置指南。</p>
            </details>
            <details class="faq-item">
              <summary>${escapeHtml(a.name)} 在本站有测速结果吗？</summary>
              <p style="margin:0;">目前没有标准化本地实测数据，相关延迟与吞吐指标一律标注为“尚未核实”。</p>
            </details>
          </div>

          <!-- 15. 相关机场比较 -->
          <h2 id="compare">11. 相关品牌对比入口</h2>
          <p>你可以将 ${escapeHtml(a.name)} 与其他品牌放进<a href="${rel(d, "compare/index.html")}">横向对比工具</a>逐项核对，或直接查看同类独立评测：</p>
          <ul>
            ${peers.map((p) => `<li><a href="${rel(d, `review/${p.slug}/index.html`)}">${escapeHtml(p.name)} 深度评测</a>（<a href="${rel(d, `airport/${p.slug}/index.html`)}">查看参数档案</a>）</li>`).join("\n            ")}
          </ul>

          <!-- 16 & 17. 数据来源与最后核验日期 -->
          <h2 id="sources">12. 数据来源与核验日期</h2>
          <ul>
            ${a.sources.map((s) => `<li><a href="${escapeHtml(s)}" rel="noopener noreferrer nofollow" target="_blank">${escapeHtml(s)}</a></li>`).join("\n            ")}
          </ul>
          <p><strong>最后核验日期：</strong>${escapeHtml(a.lastVerified || LAST_UPDATED)}</p>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>评测目录</h3>
            <ul class="sidebar-list">
              <li><a href="#intro">1. 服务基本介绍</a></li>
              <li><a href="#pricing">2. 套餐价格表</a></li>
              <li><a href="#network">3. 节点与协议资料</a></li>
              <li><a href="#clients">4. 客户端支持</a></li>
              <li><a href="#ai-streaming">5. AI 与流媒体支持</a></li>
              <li><a href="#pros">6. 优点分析</a></li>
              <li><a href="#cons">7. 缺点分析</a></li>
              <li><a href="#audience">8. 适合人群</a></li>
              <li><a href="#notice">9. 购买前注意事项</a></li>
              <li><a href="#compare">11. 相关品牌比较</a></li>
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>延伸工具</h3>
            <ul class="sidebar-list">
              <li><a href="${rel(d, "compare/index.html")}">打开横向对比工具</a></li>
              <li><a href="${rel(d, "ranking/overall/index.html")}">返回综合排行榜</a></li>
              <li><a href="${rel(d, "blog/before-buying-checklist/index.html")}">购前 8 项核查清单</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>`
    });
  }

  return pages;
}
