import { AIRPORTS, Airport, calculatePerGbCost } from "../data/airports.js";
import { LAST_UPDATED, PageMeta, SITE_DOMAIN, SITE_FULL_NAME, escapeHtml, getDepth, rel } from "./layout.js";

export interface BuiltPage {
  meta: PageMeta;
  body: string;
}

function formatPriceLabel(a: Airport): string {
  if (a.startingPrice === 0) {
    const paid = a.plans.find((p) => p.price > 0);
    return paid ? `免费档 $0 起（付费 ${paid.currency} ${paid.price}/月）` : "免费起步";
  }
  return a.startingPrice !== undefined ? `${a.currency || ""} ${a.startingPrice}/月起` : "尚未核实";
}

function formatQuotaSummary(a: Airport): string {
  const first = a.plans[0];
  if (!first) return "尚未核实";
  if (first.dataGb === null) return "官方不限流量";
  if (first.dataGb === undefined) return "尚未核实";
  return `${first.dataGb} GB/月`;
}

function renderAirportCard(a: Airport, depth: number): string {
  return `<article class="card">
        <div class="card-meta">
          <span class="tag tag-blue">官方资料核验</span>
          <span class="tag">${escapeHtml(a.lastVerified || "尚未核实")}</span>
        </div>
        <h3 class="card-title"><a href="${rel(depth, `airport/${a.slug}/index.html`)}">${escapeHtml(a.name)}</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0.25rem;">${escapeHtml(a.description)}</p>
        <div class="kv-list">
          <div class="kv-row"><span class="kv-label">适合人群</span><span class="kv-val">${escapeHtml(a.suitableFor[0] || "尚未核实")}</span></div>
          <div class="kv-row"><span class="kv-label">起步价格</span><span class="kv-val">${escapeHtml(formatPriceLabel(a))}</span></div>
          <div class="kv-row"><span class="kv-label">套餐流量</span><span class="kv-val">${escapeHtml(formatQuotaSummary(a))}</span></div>
          <div class="kv-row"><span class="kv-label">支持协议</span><span class="kv-val">${escapeHtml(a.protocols.slice(0, 2).join(" / "))}</span></div>
        </div>
        <p style="font-size:0.88rem;margin:0;"><strong>主要优点：</strong>${escapeHtml(a.advantages[0])}</p>
        <p style="font-size:0.88rem;margin:0;color:#b45309;"><strong>注意事项：</strong>${escapeHtml(a.disadvantages[0])}</p>
        <div style="margin-top:auto;padding-top:0.5rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="${rel(depth, `airport/${a.slug}/index.html`)}">查看详情</a>
          <a class="btn btn-secondary btn-sm" href="${rel(depth, `review/${a.slug}/index.html`)}">独立评测</a>
        </div>
      </article>`;
}

export function buildCorePages(): BuiltPage[] {
  const pages: BuiltPage[] = [];

  // 1. 首页 (index.html) - 严格包含 13 个 Section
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
          text: "传统商业 VPN 多基于 WireGuard/OpenVPN 官方客户端且常设不限流量按月计费；中文语境中的“机场”多指提供 Shadowsocks、VLESS、Trojan 或 Hysteria2 节点订阅的服务，需搭配 Clash Verge Rev、Shadowrocket 等第三方客户端并按月流量计费。"
        }
      },
      {
        "@type": "Question",
        name: "性价比机场怎么判断才不容易踩坑？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "先核算每 GB 真实单价（套餐价格 ÷ 有效可用流量，注意乘以节点倍率），再核查设备在线限制、月付还是年付捆绑，以及退款政策是否公开。"
        }
      },
      {
        "@type": "Question",
        name: "为什么本站不直接给出“百兆测速跑分”排名？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "跨境网络速度受本地宽带运营商、时段和路由策略影响极强。对于未经过统一实地测速验证的线路表现、流媒体解锁与 AI 风控状态，本站严格标注为“尚未核实”，仅基于可查证的官方定价与协议数据进行排名。"
        }
      },
      {
        "@type": "Question",
        name: "新手第一次选梯子或 VPN 建议按什么顺序操作？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "建议优先明确使用设备与预算，先试免费档或支持短周期月付/周付的方案，避免上来购买长期年付套餐，随后按照 Windows、Android、iOS 或 macOS 教程完成客户端与分流配置。"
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
      title: "一猫机场推荐与梯子 VPN 节点评估指南 - 客观资料与性价比参考 | 一猫机场",
      description:
        "提供机场推荐、机场节点解析、性价比机场核算方法、梯子推荐与 VPN 对比工具。所有品牌价格、协议与设备数均核对官方公开资料，未测速项如实标注尚未核实。",
      h1: "2026 机场推荐与梯子 VPN 节点实用评估指南",
      navKey: "home",
      extraSchemas: [homeOrgSchema, homeWebSiteSchema, homeFaqSchema],
      searchCategory: "首页总览",
      searchKeywords: "机场推荐 机场节点 性价比机场 梯子推荐 vpn vpn机场 vpn节点 vpn推荐"
    },
    body: `
    <!-- Section 2: Hero -->
    <section class="hero">
      <div class="container">
        <span class="hero-badge">公开资料核验 · 拒绝对未测数据虚构评分</span>
        <h1>2026 机场推荐与梯子 VPN 节点实用评估指南</h1>
        <p class="hero-lead">
          搜索<strong>机场推荐</strong>、<strong>性价比机场</strong>或 <strong>VPN 推荐</strong>时，最容易遇到的问题是参数不透明、倍率陷阱与虚假跑分。本站汇总经过核对的官方套餐资料，结合机场节点线路科普、横向对比工具与全平台客户端教程，帮助你按预算和真实场景做理性选择。
        </p>
        <div class="hero-links">
          <a class="btn btn-primary" href="${rel(homeDepth, "recommend/index.html")}">按需求看推荐专题</a>
          <a class="btn btn-secondary" href="${rel(homeDepth, "ranking/overall/index.html")}">查看综合排行榜</a>
          <a class="btn btn-secondary" href="${rel(homeDepth, "compare/index.html")}">打开横向对比工具</a>
          <a class="btn btn-secondary" href="${rel(homeDepth, "guides/index.html")}">新手客户端教程</a>
        </div>
        <p class="hero-note">透明声明：当前收录品牌的定价、协议与设备上限均以官方公开页面为准；本地测速、流媒体解锁与 AI 风控表现暂未实测，页面中统一标注“尚未核实”。</p>
      </div>
    </section>

    <!-- Section 3: 快速答案 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>快速答案：选机场与 VPN 的 4 个核心结论</h2>
            <p class="section-desc">不用翻几十篇长文，先掌握下面 4 条可落地的判断标准。</p>
          </div>
          <a href="${rel(homeDepth, "blog/how-to-choose-airport/index.html")}">阅读完整选购标准 →</a>
        </div>
        <div class="grid grid-2">
          <div class="card">
            <h3>1. 新手应该如何选择？</h3>
            <p>优先确认常用设备（Windows / macOS / iOS / Android）和日常用途（网页检索、AI 工具或影音），首次购买建议只选<strong>月付或免费试用档</strong>，切勿为了低单价一次性绑定 1–2 年长周期。</p>
          </div>
          <div class="card">
            <h3>2. 哪些因素最值得关注？</h3>
            <p>重点核查四项硬指标：<strong>协议兼容性</strong>（WireGuard / VLESS / Trojan / Hysteria2）、<strong>同时在线设备数</strong>、<strong>线路架构透明度</strong>（直连、中转或专线），以及清晰的<strong>退款与隐私条款</strong>。</p>
          </div>
          <div class="card">
            <h3>3. 如何判断套餐是否划算？</h3>
            <p>看懂真实单 GB 成本：<code>实际单价 = 套餐价格 ÷ (标称流量 ÷ 节点倍率)</code>。注意区分月付、年付折算与“不限时流量包”，高倍率节点会让标称 200GB 的实际可用流量大幅缩水。</p>
          </div>
          <div class="card">
            <h3>4. 购买前应该检查什么？</h3>
            <p>确认是否提供适用你设备的客户端或标准订阅链接、是否限制共享或单设备登录、是否支持可信支付与短期退款窗口，并提前查看<a href="${rel(homeDepth, "blog/before-buying-checklist/index.html")}">购前 8 项必查清单</a>。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>精选服务档案（官方公开资料核验）</h2>
            <p class="section-desc">数据统一读取自结构化数据库，不虚构跑分，优点与局限并列展示。</p>
          </div>
          <a href="${rel(homeDepth, "airport/index.html")}">查看全部品牌档案 →</a>
        </div>
        <div class="grid grid-3">
          ${AIRPORTS.map((a) => renderAirportCard(a, homeDepth)).join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>综合排行榜（公开可核验维度）</h2>
            <p class="section-desc">依据价格透明度、协议成熟度、设备额度与安全审计公开度排序，不掺杂虚构测速分。</p>
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a href="${rel(homeDepth, "ranking/overall/index.html")}">综合榜</a>
            <a href="${rel(homeDepth, "ranking/value/index.html")}">性价比榜</a>
            <a href="${rel(homeDepth, "ranking/budget/index.html")}">低预算榜</a>
            <a href="${rel(homeDepth, "ranking/stable/index.html")}">稳定性榜</a>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排序</th>
                <th>品牌名称</th>
                <th>官方套餐价格</th>
                <th>标称流量</th>
                <th>核心协议与路线特性</th>
                <th>适合人群</th>
                <th>本地测速</th>
                <th>详情入口</th>
              </tr>
            </thead>
            <tbody>
              ${AIRPORTS.map(
                (a, idx) => `<tr>
                <td><strong>#${idx + 1}</strong></td>
                <td><strong>${escapeHtml(a.name)}</strong></td>
                <td>${escapeHtml(formatPriceLabel(a))}</td>
                <td>${escapeHtml(formatQuotaSummary(a))}</td>
                <td>${escapeHtml(a.protocols.slice(0, 2).join("、"))}</td>
                <td>${escapeHtml(a.suitableFor[0] || "尚未核实")}</td>
                <td><span class="tag tag-warn">尚未核实</span></td>
                <td><a href="${rel(homeDepth, `airport/${a.slug}/index.html`)}">资料</a> / <a href="${rel(homeDepth, `review/${a.slug}/index.html`)}">评测</a></td>
              </tr>`
              ).join("\n              ")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选择 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>按使用需求选择专题</h2>
            <p class="section-desc">不同场景对线路、价格和出口 IP 的要求差异很大，对号入座可避免买错套餐。</p>
          </div>
        </div>
        <div class="grid grid-3">
          <a class="card" href="${rel(homeDepth, "recommend/budget/index.html")}">
            <span class="tag tag-blue">低预算</span>
            <h3 class="card-title">性价比与低预算方案</h3>
            <p style="font-size:0.9rem;margin:0;">控制每月花费，重点对比免费起步档、按需自定义套餐与每 GB 成本核算方式。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "recommend/premium/index.html")}">
            <span class="tag tag-blue">高端专线</span>
            <h3 class="card-title">高规格与专线方案评估</h3>
            <p style="font-size:0.9rem;margin:0;">解析 Multi-hop 多跳、IEPL/IPLC 专线成本构成与高预算用户的核查重点。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "recommend/beginner/index.html")}">
            <span class="tag tag-blue">新手入门</span>
            <h3 class="card-title">新手零基础入门路径</h3>
            <p style="font-size:0.9rem;margin:0;">从概念区分、短期试用到客户端导入，帮助第一次接触梯子与 VPN 的用户快速上手。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "recommend/stable/index.html")}">
            <span class="tag tag-blue">稳定优先</span>
            <h3 class="card-title">稳定性与抗干扰优先</h3>
            <p style="font-size:0.9rem;margin:0;">梳理 Stealth / WStunnel 混淆、备用协议与多节点冗余等稳定性保障机制。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "recommend/ai/index.html")}">
            <span class="tag tag-blue">AI 服务</span>
            <h3 class="card-title">AI 工具访问合规与风控</h3>
            <p style="font-size:0.9rem;margin:0;">说明使用海外 AI 平台时的地区限制、共享 IP 风控问题与核验要点。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "recommend/streaming/index.html")}">
            <span class="tag tag-blue">流媒体</span>
            <h3 class="card-title">流媒体解锁评估说明</h3>
            <p style="font-size:0.9rem;margin:0;">解释原生 IP、DNS 解锁与共享节点的局限性，避免轻信夸大的“全解锁”宣传。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 7: 机场比较 -->
    <section class="section">
      <div class="container">
        <div class="card" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1.25rem;background:var(--bg-accent-soft);border-color:var(--brand-light);">
          <div style="max-width:720px;">
            <span class="tag tag-blue" style="margin-bottom:0.5rem;">交互工具</span>
            <h2 style="margin-bottom:0.4rem;">机场与 VPN 横向对比工具</h2>
            <p style="margin:0;">同时挑选 2–4 个品牌，在同一表格内对照官方价格、套餐流量、每 GB 成本、支持协议、设备数量上限与已知缺点。</p>
          </div>
          <a class="btn btn-primary" href="${rel(homeDepth, "compare/index.html")}">立即开始横向对比</a>
        </div>
      </div>
    </section>

    <!-- Section 8: 最新深度评测 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>最新深度评测</h2>
            <p class="section-desc">每篇评测严格区分官方公开信息与未测试指标，提供可追溯的参考来源。</p>
          </div>
          <a href="${rel(homeDepth, "review/index.html")}">全部评测 →</a>
        </div>
        <div class="grid grid-3">
          ${AIRPORTS.slice(0, 3)
            .map(
              (a) => `<article class="card">
            <span class="tag">独立评测 · ${escapeHtml(a.lastVerified || LAST_UPDATED)}</span>
            <h3 class="card-title"><a href="${rel(homeDepth, `review/${a.slug}/index.html`)}">${escapeHtml(a.name)} 深度评测</a></h3>
            <p style="font-size:0.9rem;margin:0;">包含套餐定价核验、协议架构、客户端覆盖、优缺点分析及尚未核实项说明。</p>
            <a href="${rel(homeDepth, `review/${a.slug}/index.html`)}">阅读评测报告 →</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 9: 教程中心 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>全平台客户端使用教程中心</h2>
            <p class="section-desc">覆盖 Windows、Android、iOS、macOS 与 sing-box 通用内核的基础配置步骤。</p>
          </div>
          <a href="${rel(homeDepth, "guides/index.html")}">查看全部教程 →</a>
        </div>
        <div class="grid grid-4">
          <a class="card" href="${rel(homeDepth, "guides/windows/index.html")}">
            <span class="tag tag-blue">Windows</span>
            <h3 class="card-title">Clash Verge Rev 教程</h3>
            <p style="font-size:0.88rem;margin:0;">安装验证、导入订阅链接、规则分流与系统代理切换。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "guides/android/index.html")}">
            <span class="tag tag-blue">Android</span>
            <h3 class="card-title">v2rayNG 配置指南</h3>
            <p style="font-size:0.88rem;margin:0;">订阅更新、路由模式设置与电池后台保活说明。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "guides/ios/index.html")}">
            <span class="tag tag-blue">iOS</span>
            <h3 class="card-title">Shadowrocket 小火箭教程</h3>
            <p style="font-size:0.88rem;margin:0;">App Store 购买注意、导入订阅与按规则分流设置。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "guides/macos/index.html")}">
            <span class="tag tag-blue">macOS</span>
            <h3 class="card-title">macOS 客户端设置</h3>
            <p style="font-size:0.88rem;margin:0;">系统代理、TUN 虚拟网卡权限与终端环境变量配置。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 10: 知识百科 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>知识百科：看懂机场与 VPN 常见术语</h2>
            <p class="section-desc">理解底层协议、专线架构与计费倍率，再也不会被营销术语绕晕。</p>
          </div>
          <a href="${rel(homeDepth, "glossary/index.html")}">进入知识百科 →</a>
        </div>
        <div class="grid grid-3">
          <a class="card" href="${rel(homeDepth, "glossary/iepl-iplc/index.html")}">
            <h3 class="card-title">IEPL 与 IPLC 专线解析</h3>
            <p style="font-size:0.88rem;margin:0;">弄清跨境内网专线、BGP 中转与普通直连在路由路径上的差异。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "glossary/traffic-multiplier/index.html")}">
            <h3 class="card-title">节点倍率与流量计算</h3>
            <p style="font-size:0.88rem;margin:0;">0.5x、1x 与 3x 倍率如何影响套餐的实际可用流量。</p>
          </a>
          <a class="card" href="${rel(homeDepth, "glossary/vless-trojan-hysteria2/index.html")}">
            <h3 class="card-title">VLESS、Trojan 与 Hysteria2</h3>
            <p style="font-size:0.88rem;margin:0;">主流代理传输协议的特点、抗干扰能力与客户端支持对比。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 11: 最新文章 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>最新选购指南与深度文章</h2>
            <p class="section-desc">聚焦新手选型、成本核算与常见风险规避。</p>
          </div>
          <a href="${rel(homeDepth, "blog/index.html")}">浏览全部文章 →</a>
        </div>
        <div class="grid grid-2">
          <article class="card">
            <span class="tag">选型指南 · ${LAST_UPDATED}</span>
            <h3 class="card-title"><a href="${rel(homeDepth, "blog/how-to-choose-airport/index.html")}">机场怎么选：新手选购机场与梯子的 7 个核查标准</a></h3>
            <p style="font-size:0.9rem;margin:0;">从协议栈、套餐周期、设备限制到透明度，系统建立个人筛选清单。</p>
          </article>
          <article class="card">
            <span class="tag">架构对比 · ${LAST_UPDATED}</span>
            <h3 class="card-title"><a href="${rel(homeDepth, "blog/vpn-vs-airport/index.html")}">VPN 与机场节点的本质区别：协议、路线与选型对比</a></h3>
            <p style="font-size:0.9rem;margin:0;">分析传统商业 VPN（如 Mullvad/Proton）与订阅制代理机场在适用场景上的差异。</p>
          </article>
          <article class="card">
            <span class="tag">成本核算 · ${LAST_UPDATED}</span>
            <h3 class="card-title"><a href="${rel(homeDepth, "blog/cost-per-gb-guide/index.html")}">性价比机场怎么算：流量倍率、月付与年付避坑指南</a></h3>
            <p style="font-size:0.9rem;margin:0;">拆解常见价格误区，教你计算真实单 GB 支出并避开超长周期绑定风险。</p>
          </article>
          <article class="card">
            <span class="tag">线路基础 · ${LAST_UPDATED}</span>
            <h3 class="card-title"><a href="${rel(homeDepth, "blog/iepl-iplc-vs-direct/index.html")}">机场节点线路解析：直连、BGP 中转与 IEPL/IPLC 专线差异</a></h3>
            <p style="font-size:0.9rem;margin:0;">通俗说明不同线路形态的稳定性特征与合理成本区间。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>常见问题 FAQ</h2>
            <p class="section-desc">针对机场推荐、VPN 节点与套餐选择的常见疑问解答。</p>
          </div>
        </div>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>机场推荐和传统 VPN 推荐有什么本质区别？</summary>
            <p style="margin:0;">传统商业 VPN 多通过自研客户端连接（以 WireGuard / OpenVPN 为主），通常按时间不限流量计费且公开公司主体；而代理机场主要下发 Shadowsocks、VLESS、Trojan 或 Hysteria2 节点订阅，需要用户配合 Clash Verge Rev、v2rayNG 或 Shadowrocket 使用，一般按月流量计费。</p>
          </details>
          <details class="faq-item">
            <summary>性价比机场怎么判断才不容易踩坑？</summary>
            <p style="margin:0;">不能只看首屏宣传月价。应当检查单月流量是否满足需求、高峰期高倍率节点是否会放大消耗、设备在线上限以及是否必须年付才能拿到宣传单价。</p>
          </details>
          <details class="faq-item">
            <summary>为什么本站排行榜不展示“9.8 分”或虚构测速数字？</summary>
            <p style="margin:0;">不同地区、不同宽带运营商在不同时段的跨境路由质量差异极大。遵循本站<a href="${rel(homeDepth, "editorial-policy/index.html")}">编辑政策</a>，未经标准化实测的速率、解锁与稳定性一律标明“尚未核实”，仅采用可核查的官方公开参数进行客观整理。</p>
          </details>
          <details class="faq-item">
            <summary>新手第一次选梯子或 VPN 建议按什么顺序操作？</summary>
            <p style="margin:0;">先确定自己使用的系统平台，再通过<a href="${rel(homeDepth, "compare/index.html")}">对比工具</a>核对价格与设备数，优先选择免费档或月付/周付方案试错，最后参照<a href="${rel(homeDepth, "guides/index.html")}">教程中心</a>完成软件配置。</p>
          </details>
        </div>
      </div>
    </section>`
  });

  // 2. 推荐专题 Pillar Page (/recommend/) & 6 个子专题
  const recTopics = [
    {
      slug: "budget",
      title: "性价比机场与低预算方案选购指南 - 每 GB 成本与避坑要点 | 一猫机场",
      desc: "系统整理低预算与性价比机场选购思路，对比免费入门档、自定义地区套餐与每 GB 流量折算逻辑。",
      h1: "性价比机场与低预算方案怎么选",
      kw: "性价比机场 低预算梯子 便宜vpn",
      intro: "预算有限时，核心目标是在可控月支出内拿到够用的流量与基本连接可用性，同时避开“廉价年付跑路”或“隐藏高倍率扣费”陷阱。",
      filterTag: "budget" as const,
      checklist: [
        "核对低价档是否仅限“年付折合”，真实月付价格是否翻倍。",
        "如果使用按流量计费的机场，查看常用地区节点倍率是否为 1x。",
        "善用官方免费档（如 Proton Free、Windscribe 10GB/月、Cloudflare WARP）做轻度或应急用途。"
      ]
    },
    {
      slug: "premium",
      title: "高端专线与高稳定性跨境网络方案挑选标准 | 一猫机场",
      desc: "介绍高端专线方案的架构特征、多跳路由（Multi-hop）、成本构成与核查清单，帮助高要求用户避坑。",
      h1: "高端专线方案如何评估：延迟、冗余与透明度参考",
      kw: "高端机场 专线机场 IPLC IEPL",
      intro: "高单价并不自动等于高品质。真正值得为高价付费的特性，应当体现在清晰的多线冗余架构、独立安全审计或真实的跨网低延迟传输能力上。",
      filterTag: "premium" as const,
      checklist: [
        "区分商业 VPN 的 Multi-hop 多跳隐私架构与代理机场的 IEPL/IPLC 专线传输。",
        "优先支持周付或短期试用，先验证本地运营商晚高峰可用性再考虑长期订阅。",
        "确认多设备同时在线上限是否覆盖日常电脑、手机与备用终端。"
      ]
    },
    {
      slug: "beginner",
      title: "新手机场与梯子入门推荐 - 零基础选购与客户端配置路径 | 一猫机场",
      desc: "专为新手打造的梯子推荐与入门攻略，覆盖官方一键客户端与 Clash/v2rayNG 通用客户端的差异及操作顺序。",
      h1: "新手入门指南：第一次选机场与 VPN 应该怎么开始",
      kw: "新手机场推荐 梯子推荐 新手vpn",
      intro: "如果你之前从未配置过代理工具，最大障碍往往不是速度，而是分不清客户端、订阅链接与协议格式。建议从界面直观或生态文档清晰的方案入手。",
      filterTag: "beginner" as const,
      checklist: [
        "官方自研客户端（如 Mullvad、Proton VPN）安装即用，无需手动折腾分流规则。",
        "若选用支持订阅链接的代理机场，需提前在教程中心了解对应系统的客户端软件。",
        "切勿使用来路不明的破解版软件或来源可疑的第三方修改端。"
      ]
    },
    {
      slug: "stable",
      title: "稳定优先方案评估 - 协议混淆、多线容灾与排查思路 | 一猫机场",
      desc: "聚焦连接稳定性，分析 WireGuard 混淆、Stealth、WStunnel 与多协议备份对复杂网络环境的实际意义。",
      h1: "稳定优先方案怎么选：协议抗干扰与架构冗余分析",
      kw: "稳定机场推荐 稳定vpn 抗封锁协议",
      intro: "长期办公、远程开发或学术检索场景最怕频繁断流。稳定性不仅取决于服务器负载，也与传输协议的抗干扰能力和多入口容灾密切相关。",
      filterTag: "stable" as const,
      checklist: [
        "核查服务是否提供多种备选传输协议（如 WireGuard 之外同时具备 TCP/TLS 混淆或 Stealth）。",
        "避免把全部工作流压在单一节点或单一服务商上，保留一个免费应急方案。",
        "对于未经过本地宽带实测的品牌，先小额月付验证再主力切换。"
      ]
    },
    {
      slug: "ai",
      title: "AI 服务访问方案参考 - 地区支持与 IP 风控要点 | 一猫机场",
      desc: "梳理使用 ChatGPT、Claude 等 AI 服务时面临的地区限制与 IP 纯净度问题，说明如何排查与核验。",
      h1: "AI 服务访问方案：地区支持与 IP 风控注意事项",
      kw: "AI机场 ChatGPT vpn节点",
      intro: "绝大多数主流生成式 AI 服务对访问 IP 所属地区与数据中心风控非常敏感。共用出口过多或频繁跳变国家，容易触发验证码或账号封禁风险。",
      filterTag: "ai" as const,
      checklist: [
        "确认节点所在国家/地区位于目标 AI 服务的官方支持列表中。",
        "尽量固定使用单一支持地区节点，避免短时间内在多国之间高频切换登录。",
        "目前本站收录的商业 VPN 出口对各 AI 平台的实时通过率均标注为“尚未核实”，建议先按月试用。"
      ]
    },
    {
      slug: "streaming",
      title: "流媒体解锁评估指南 - 原生 IP、DNS 解锁与常见限制说明 | 一猫机场",
      desc: "客观说明流媒体平台对代理 IP 的检测机制、原生 IP 与 DNS 解锁差异，以及购买前的验证建议。",
      h1: "流媒体解锁能力怎么判断：常见机制与限制说明",
      kw: "流媒体机场 奈飞解锁 vpn推荐",
      intro: "流媒体平台的版权区服检测处于动态博弈状态，任何服务都无法保证永久 100% 解锁全部片库。购买前应了解技术原理并关注近期实测边界。",
      filterTag: "streaming" as const,
      checklist: [
        "注意部分免费档（如 Proton Free、Cloudflare WARP）官方明确不支持或无法指定区域解锁。",
        "流媒体消耗流量巨大，如使用按流量计费机场，务必核算清楚 4K 视频流量消耗与节点倍率。",
        "本站对未做实时解锁抽检的品牌统一标注“尚未核实”，不夸大宣传。"
      ]
    }
  ];

  const recDepth = 1;
  pages.push({
    meta: {
      outputPath: "recommend/index.html",
      canonicalPath: "/recommend/",
      title: "梯子推荐与跨境网络工具分类选购指南 - 按预算与场景筛选 | 一猫机场",
      description:
        "按低预算、高端专线、新手入门、稳定优先、AI 服务与流媒体六大场景分类整理梯子推荐与机场选购建议。",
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
        <p class="section-desc" style="margin-bottom:1.5rem;">不同用户对价格、设备数、协议兼容性与稳定性的权重不同。选择下方对应专题查看针对性核查清单，并可随时跳转至<a href="${rel(recDepth, "ranking/overall/index.html")}">综合排行榜</a>核对具体品牌。</p>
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
        <p style="max-width:780px;">${escapeHtml(topic.intro)}</p>

        <div class="callout" style="max-width:860px;">
          <span class="callout-title">本场景核查要点</span>
          <ul style="margin:0;">
            ${topic.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("\n            ")}
          </ul>
        </div>

        <h2 style="margin-top:2rem;">相关核验品牌参考</h2>
        <p class="section-desc" style="margin-bottom:1.25rem;">以下条目展示已核对的官方公开资料；本地实际测速与专项解锁状态统一标注为“尚未核实”。</p>
        <div class="grid grid-3">
          ${displayAirports.map((a) => renderAirportCard(a, d)).join("\n          ")}
        </div>

        <div class="card-muted" style="margin-top:2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>
            <strong>下一步建议：</strong>查看完整<a href="${rel(d, "ranking/overall/index.html")}">综合排行榜</a>或<a href="${rel(d, "ranking/value/index.html")}">性价比排行榜</a>，也可以使用<a href="${rel(d, "compare/index.html")}">横向对比工具</a>并排核对参数。
          </div>
          <a class="btn btn-primary btn-sm" href="${rel(d, "ranking/overall/index.html")}">前往排行榜</a>
        </div>
      </div>
    </section>`
    });
  }

  // 3. 排行榜系统 (/ranking/overall/, /ranking/value/, /ranking/budget/, /ranking/stable/)
  const rankIntroPageDepth = 1;
  pages.push({
    meta: {
      outputPath: "ranking/index.html",
      canonicalPath: "/ranking/",
      title: "机场与 VPN 排行榜汇总 - 综合、性价比、低预算与稳定性榜单 | 一猫机场",
      description: "汇总综合排行榜、性价比排行榜、低预算排行榜与稳定性评估排行榜，公开全部评分依据与未核实字段。",
      h1: "机场与 VPN 多维度排行榜汇总",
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
        <h1>机场与 VPN 多维度排行榜汇总</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">本站所有榜单严格遵循公开核查规则：无实测数据时不使用测速跑分参与排序，未核实套餐不参与自动价格排名。</p>
        <div class="grid grid-2">
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/overall/index.html")}">
            <h2 style="font-size:1.2rem;">综合排行榜</h2>
            <p style="margin:0;">综合评估价格透明度、协议成熟度、设备数与安全审计披露情况。</p>
          </a>
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/value/index.html")}">
            <h2 style="font-size:1.2rem;">性价比排行榜</h2>
            <p style="margin:0;">明确区分月付、年付、不限流量与定量套餐，公开每 GB 成本核算公式。</p>
          </a>
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/budget/index.html")}">
            <h2 style="font-size:1.2rem;">低预算排行榜</h2>
            <p style="margin:0;">按最低入手门槛排序，重点梳理永久免费档与低月付选项。</p>
          </a>
          <a class="card" href="${rel(rankIntroPageDepth, "ranking/stable/index.html")}">
            <h2 style="font-size:1.2rem;">稳定性评估排行榜</h2>
            <p style="margin:0;">基于公开协议栈、混淆支持与多线结构进行评估，不虚构连通率百分比。</p>
          </a>
        </div>
      </div>
    </section>`
  });

  const rankingDefs = [
    {
      slug: "overall",
      title: "2026 综合推荐排行榜 - 基于公开协议、价格与透明度整理 | 一猫机场",
      desc: "依据官方定价透明度、协议安全性、设备上限与独立审计记录整理的综合排行榜，未测速项明确标明尚未核实。",
      h1: "综合推荐排行榜（公开资料核验版）",
      quickConclusion:
        "如果重视定价透明与匿名注册，Mullvad VPN 结构最简单；如果需要零成本尝试或高达 10 台设备，Proton VPN 覆盖面更广；若看重不限设备数量与自选地区灵活性，Windscribe 具有明显优势。",
      basis: [
        "定价与计费周期透明度（是否公开标明月付/年付及续费条件）",
        "协议栈与安全审计状态（是否开源及公开第三方审计报告）",
        "同时在线设备限制与多平台客户端支持度",
        "明确声明：本站尚未开展全国多运营商实测跑分，因此测速结果不参与本榜评分。"
      ],
      items: AIRPORTS
    },
    {
      slug: "value",
      title: "性价比排行榜 - 每 GB 单价折算与公开套餐透明对比 | 一猫机场",
      desc: "展示性价比排行榜与每 GB 成本计算规则：严格区分月付、年付、不限时包与不限流量套餐，未核实套餐不参与自动排序。",
      h1: "性价比排行榜：按公开套餐与每 GB 成本核算",
      quickConclusion:
        "官方商业 VPN 多采用“按时间计费、不限流量”模式，而定量流量型免费/入门档（如 Windscribe 10GB 免费版）适合轻度使用。按月付对比时，需警惕“年付折合月均”带来的现金流绑定。",
      basis: [
        "定量套餐计算公式：每 GB 单价 = 套餐价格 ÷ (标称可用流量 ÷ 节点倍率)",
        "月付与年付在列表中严格区分，不将年付均价直接混作月付门槛",
        "不限时流量包不按月付折算排名；未核实套餐禁止参与自动排序",
        "官方标称不限流量的服务以“月付最低可用成本 + 设备上限”辅助对照"
      ],
      items: [...AIRPORTS].sort((a, b) => (a.startingPrice ?? 999) - (b.startingPrice ?? 999))
    },
    {
      slug: "budget",
      title: "低预算方案排行榜 - 入门月付门槛与流量限制对比 | 一猫机场",
      desc: "面向低预算用户的方案排行榜，对比 $0 免费起步档、$3 自定义地区套餐与标准月付门槛。",
      h1: "低预算方案排行榜：入门价格与可用额度整理",
      quickConclusion:
        "零预算可先从 Proton Free（不限流量、1 台设备）或 Windscribe 免费版（10GB/月、不限设备）开始；$3–€5 月预算档则可在 Windscribe Build-A-Plan 与 Mullvad 之间抉择。",
      basis: [
        "按官方最低可用门槛（含永久免费档与最低自定义月付档）升序整理",
        "同步列出免费档在地区选择、设备数或流量上限上的真实限制",
        "提醒：低价与免费通道往往伴随节点选择受限，不建议用于重度生产力或高带宽流媒体"
      ],
      items: [...AIRPORTS].sort((a, b) => (a.startingPrice ?? 999) - (b.startingPrice ?? 999))
    },
    {
      slug: "stable",
      title: "稳定性评估排行榜 - 协议抗干扰能力与多线结构说明 | 一猫机场",
      desc: "基于公开协议特性（WireGuard 混淆、Stealth、WStunnel、Multi-hop 多跳）整理的稳定性评估榜单，未做实测部分如实声明。",
      h1: "稳定性评估排行榜（基于公开架构与协议特性）",
      quickConclusion:
        "在无法提前做本地实测的前提下，具备多种备用混淆协议（如 Stealth / WStunnel / WireGuard over Shadowsocks）的服务在复杂网络环境下具备更好的容错潜力。",
      basis: [
        "是否同时具备标准高速协议（WireGuard）与混淆抗干扰协议（Stealth / Shadowsocks / WStunnel）",
        "是否支持多跳路由或灵活端口回退机制",
        "严格说明：实际断流率与晚高峰丢包率受本地网络影响极大，目前均标记为“尚未核实”。"
      ],
      items: [AIRPORTS[0], AIRPORTS[1], AIRPORTS[2], AIRPORTS[3], AIRPORTS[4]]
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
          <span class="tag">数据来源：各品牌官方定价与技术文档</span>
        </div>
        <h1>${escapeHtml(r.h1)}</h1>

        <div class="callout">
          <span class="callout-title">快速结论</span>
          <p style="margin:0;">${escapeHtml(r.quickConclusion)}</p>
        </div>

        <h2>排名依据与规则说明</h2>
        <ul>
          ${r.basis.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n          ")}
        </ul>

        <h2 style="margin-top:1.75rem;">比较表格</h2>
        <div class="table-wrap" style="margin-bottom:2rem;">
          <table>
            <thead>
              <tr>
                <th>排序</th>
                <th>品牌</th>
                <th>官方套餐与价格</th>
                <th>流量与每 GB 核算</th>
                <th>设备上限</th>
                <th>协议特性</th>
                <th>实测状态</th>
                <th>评测入口</th>
              </tr>
            </thead>
            <tbody>
              ${r.items
                .map((a, idx) => {
                  const perGbText = a.plans
                    .map((p) => {
                      const cost = calculatePerGbCost(p);
                      if (cost !== null) return `${p.name}: ${p.currency} ${cost}/GB`;
                      if (p.dataGb === null) return `${p.name}: 不限流量`;
                      return `${p.name}: 尚未核实`;
                    })
                    .join("；");
                  return `<tr>
                <td><strong>#${idx + 1}</strong></td>
                <td><a href="${rel(d, `airport/${a.slug}/index.html`)}"><strong>${escapeHtml(a.name)}</strong></a></td>
                <td>${escapeHtml(formatPriceLabel(a))}</td>
                <td>${escapeHtml(perGbText)}</td>
                <td>${escapeHtml(a.deviceLimit || "尚未核实")}</td>
                <td>${escapeHtml(a.protocols.slice(0, 2).join("、"))}</td>
                <td><span class="tag tag-warn">测速尚未核实</span></td>
                <td><a href="${rel(d, `review/${a.slug}/index.html`)}">深度评测</a></td>
              </tr>`;
                })
                .join("\n              ")}
            </tbody>
          </table>
        </div>

        <h2>各品牌简介与适合人群</h2>
        <div class="grid grid-2">
          ${r.items
            .map(
              (a, idx) => `<article class="card">
            <h3 class="card-title">#${idx + 1} ${escapeHtml(a.name)}</h3>
            <p style="font-size:0.92rem;margin:0;">${escapeHtml(a.description)}</p>
            <p style="font-size:0.9rem;margin:0;"><strong>适合人群：</strong>${escapeHtml(a.suitableFor.join("；"))}</p>
            <p style="font-size:0.86rem;color:#64748b;margin:0;"><strong>资料来源：</strong>${escapeHtml(a.sources.join(" , "))}</p>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:auto;">
              <a class="btn btn-primary btn-sm" href="${rel(d, `review/${a.slug}/index.html`)}">查看深度评测</a>
              <a class="btn btn-secondary btn-sm" href="${rel(d, `airport/${a.slug}/index.html`)}">官方资料页</a>
            </div>
          </article>`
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
      title: "机场与 VPN 横向对比工具 - 价格、协议、设备数与优缺点对照 | 一猫机场",
      description:
        "支持选择 2 至 4 家服务进行横向参数对比，涵盖价格、流量、每 GB 成本、节点地区、协议、设备限制及优缺点。",
      h1: "机场与 VPN 横向对比工具",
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
        <h1>机场与 VPN 横向对比工具</h1>
        <p class="section-desc" style="margin-bottom:1.25rem;">从下拉菜单选择 2–4 个已核验品牌并排对照全部关键参数。所有数据均同步自统一数据库（<code>src/data/airports.ts</code>），未核实项均直接注明。</p>

        <div id="compare-app">
          <div class="compare-controls">
            <label for="compare-select" style="font-weight:600;">添加候选品牌：</label>
            <select id="compare-select"></select>
            <button type="button" class="btn btn-primary btn-sm" id="compare-add-btn">添加到对比表</button>
            <div class="compare-chips" id="compare-chips" aria-live="polite"></div>
          </div>

          <div id="compare-table-area">
            <!-- 静态降级表格：确保无 JS 爬虫和首屏即可读取核心参数 -->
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
                  <tr><th>标称流量</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(formatQuotaSummary(a))}</td>`).join("")}</tr>
                  <tr><th>支持协议</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(a.protocols.slice(0, 2).join("、"))}</td>`).join("")}</tr>
                  <tr><th>设备限制</th>${AIRPORTS.slice(0, 3).map((a) => `<td>${escapeHtml(a.deviceLimit || "尚未核实")}</td>`).join("")}</tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p style="font-size:0.88rem;color:#64748b;margin-top:1rem;">提示：在移动端可左右滑动对比表格查看完整列内容。如需查看单项详尽优缺点，请访问对应的<a href="${rel(cmpDepth, "review/index.html")}">独立评测</a>。</p>
      </div>
    </section>`
  });

  // 5. 网站可信度页面 & 404
  const trustPages: { slug: string; title: string; desc: string; h1: string; html: string }[] = [
    {
      slug: "about",
      title: "关于我们 - 站点定位与资料整理方式 | 一猫机场",
      desc: "了解一猫机场资讯（yimaojichang.world）的建站初衷、内容覆盖范围与中立客观的资料整理原则。",
      h1: "关于一猫机场资讯",
      html: `
        <p><strong>一猫机场资讯（yimaojichang.world）</strong>是一个面向中文用户的跨境网络工具、机场节点概念与商业 VPN 资料整理站点。</p>
        <h2>我们解决什么问题</h2>
        <p>用户在搜索“机场推荐”、“性价比机场”或“VPN 推荐”时，经常遇到虚构测速排行、隐瞒高倍率计费与过度营销等问题。本站希望用结构化参数表和可核对的官方来源，降低信息不对称。</p>
        <h2>真实性原则</h2>
        <p>本站不会虚构测试团队履历、虚假用户评论或未实际执行的跑分数据。凡属于官方公开定价与技术文档的参数，均会注明核对日期与出处；凡受限于本地网络条件尚未验证的指标，一律明示“尚未核实”。</p>`
    },
    {
      slug: "contact",
      title: "联系方式与勘误反馈 | 一猫机场",
      desc: "如发现品牌价格变更、官方链接失效或术语表述偏差，欢迎通过指定渠道向一猫机场资讯提交勘误。",
      h1: "联系方式与资料勘误",
      html: `
        <p>如果你发现本站收录的服务价格发生变化、官方来源链接更新或教程步骤需要补充，欢迎提交勘误信息。</p>
        <h2>反馈渠道</h2>
        <ul>
          <li>GitHub 仓库 Issue：<a href="https://github.com/tangtang856/yimaojichang.world/issues" rel="noopener noreferrer">tangtang856/yimaojichang.world</a></li>
          <li>网站官方域名：<code>https://yimaojichang.world</code></li>
        </ul>
        <p>提交价格或功能勘误时，请尽量附带对应服务的官方公告或官网页面链接，以便编辑核对后更新核验日期。</p>`
    },
    {
      slug: "editorial-policy",
      title: "编辑政策、排行依据与更新机制 | 一猫机场",
      desc: "公开说明一猫机场资讯的内容来源、推荐标准、排行榜计算公式、更新机制与商业披露原则。",
      h1: "编辑政策与评分标准",
      html: `
        <h2>1. 内容来源分类</h2>
        <ul>
          <li><strong>官方公开资料</strong>：来自服务商官网定价页、支持中心、技术白皮书与公开安全审计报告。</li>
          <li><strong>编辑整理资料</strong>：基于官方文档进行的中文摘要、术语对比与每 GB 单位成本数学折算。</li>
          <li><strong>实际测试结果</strong>：仅在完成可复现测试后才会标注为实测数据；当前未经统一实测项一律标记为“尚未核实”。</li>
        </ul>
        <h2>2. 排行榜依据</h2>
        <p>综合榜、性价比榜、低预算榜与稳定性榜均公开展示评判维度，绝不使用未实测的速度数字参与评分。未核实套餐不得进入自动排序。</p>
        <h2>3. 商业合作与联盟推广披露</h2>
        <p>本站当前未投放横幅广告，资料排序不受付费推广影响。如未来部分条目引入官方联盟推广链接，将在对应页面明确披露，且不改变客观参数与缺点列示。</p>
        <h2>4. 更新机制</h2>
        <p>每篇档案与评测均标注最近核验日期（例如 ${LAST_UPDATED}），遇重大套餐调整或协议变更时同步更新内容与 Sitemap 修改时间。</p>`
    },
    {
      slug: "privacy-policy",
      title: "隐私政策 | 一猫机场",
      desc: "说明一猫机场资讯站（yimaojichang.world）对访问日志、本地存储与第三方服务的隐私处理规则。",
      h1: "隐私政策",
      html: `
        <p>一猫机场资讯重视访客隐私。本站作为纯静态资讯网站，不设立用户注册系统，也不主动收集个人身份信息。</p>
        <h2>信息处理说明</h2>
        <ul>
          <li><strong>本地交互功能</strong>：站内搜索与横向对比工具均在浏览器本地运行静态数据，不会将你的筛选记录上传至后台服务器。</li>
          <li><strong>托管与网络基础设施</strong>：网站部署于静态托管与 CDN 服务时，基础 HTTP 访问日志由托管平台按其标准安全策略处理，用于防攻击与基础流量统计。</li>
          <li><strong>外部链接</strong>：点击跳转至服务商官网或 GitHub 仓库后，适用对应第三方网站的隐私政策。</li>
        </ul>`
    },
    {
      slug: "disclaimer",
      title: "免责声明与合规使用提示 | 一猫机场",
      desc: "阅读一猫机场资讯的免责声明、价格变动提示以及网络工具合规使用说明。",
      h1: "免责声明",
      html: `
        <p>本站（yimaojichang.world）发布的所有文章、资料档案、价格对比与客户端配置教程，仅作网络技术学习与公开商业资讯参考。</p>
        <ul>
          <li><strong>价格与条款时效</strong>：商业服务的定价、地区可用性与退款规则可能随时调整，下单前请务必以各服务商官网实时结算页面为准。</li>
          <li><strong>使用合规性</strong>：请使用者严格遵守所在国家及地区的法律法规，合理合规使用加密通信与跨境网络工具。</li>
          <li><strong>风险提示</strong>：本站不对任何第三方服务商的持续运营能力、突发停服或网络波动承担连带责任，建议用户优先短周期付费并做好数据备份。</li>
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
      title: "页面未找到 (404) | 一猫机场",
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
