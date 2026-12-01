import { LAST_UPDATED, SITE_DOMAIN, SITE_FULL_NAME, escapeHtml, rel } from "./layout.js";
import { BuiltPage } from "./pages-core.js";

interface ArticleDef {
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

function renderArticlePage(
  sectionKey: "guides" | "blog" | "glossary",
  sectionLabel: string,
  navKey: "guides" | "blog" | "glossary",
  schemaType: "Article" | "BlogPosting",
  art: ArticleDef
): BuiltPage {
  const d = 2;
  const outputPath = `${sectionKey}/${art.slug}/index.html`;
  const canonicalPath = `/${sectionKey}/${art.slug}/`;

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
            <span class="tag">发布日期：${LAST_UPDATED}</span>
            <span class="tag">最后更新：${LAST_UPDATED}</span>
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
            <strong>延伸阅读与关联内容：</strong>
            <ul style="margin:0.5rem 0 0;">
              ${art.relatedLinks.map((l) => `<li><a href="${rel(d, l.path)}">${escapeHtml(l.label)}</a></li>`).join("\n              ")}
            </ul>
          </div>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>本文目录</h3>
            <ul class="sidebar-list">
              ${art.sections.map((sec, idx) => `<li><a href="#sec-${idx + 1}">${escapeHtml(sec.heading)}</a></li>`).join("\n              ")}
            </ul>
          </div>
          <div class="sidebar-box">
            <h3>相关推荐入口</h3>
            <ul class="sidebar-list">
              <li><a href="${rel(d, "recommend/index.html")}">按需求查看推荐专题</a></li>
              <li><a href="${rel(d, "ranking/value/index.html")}">性价比排行榜</a></li>
              <li><a href="${rel(d, "compare/index.html")}">机场与 VPN 横向对比</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>`
  };
}

export function buildArticlePages(): BuiltPage[] {
  const pages: BuiltPage[] = [];

  // 1. 教程中心 (5 篇高质量教程)
  const guides: ArticleDef[] = [
    {
      slug: "windows",
      title: "Windows 客户端教程 - Clash Verge Rev 安装、导入订阅与分流设置 | 一猫机场",
      desc: "Windows 平台使用 Clash Verge Rev 配置机场订阅链接、开启系统代理或 TUN 模式以及排查端口冲突的详细步骤。",
      h1: "Windows 教程：Clash Verge Rev 安装与配置指南",
      kw: "Windows 机场教程 Clash Verge Rev 订阅设置",
      summary:
        "在 Windows 上配置机场节点订阅，核心步骤为：从官方 GitHub 仓库下载 Clash Verge Rev -> 导入订阅链接 -> 选择规则分流模式（Rule）-> 开启系统代理。",
      sections: [
        {
          heading: "一、获取正版开源客户端",
          paragraphs: [
            "Clash Verge Rev 是目前 Windows 桌面端维护活跃的 Mihomo（Clash Meta）图形界面客户端，代码在 GitHub 以 GPL-3.0 协议开源且完全免费。",
            "务必仅从官方 GitHub Releases 页面下载对应系统架构（通常为 x64 / arm64）的安装包，避免通过搜索引擎广告进入第三方打包站，防止植入恶意程序。"
          ],
          bullets: [
            "系统要求：Windows 10 / Windows 11 64 位版本。",
            "常见安装包格式：.exe 安装程序或便携压缩包。"
          ]
        },
        {
          heading: "二、导入机场订阅与更新配置",
          paragraphs: [
            "打开 Clash Verge Rev 后，进入左侧“订阅（Profiles）”页面，将服务商后台提供的 Clash/Mihomo 订阅 URL 粘贴到顶部输入框并点击“导入”。",
            "导入成功后，点击选中刚添加的配置文件使其处于激活状态，并在“代理（Proxies）”页面确认上方模式为“规则（Rule）”，然后展开节点分组，挑选延迟较低且倍率合理的地区节点。"
          ]
        },
        {
          heading: "三、开启系统代理与 TUN 模式选择",
          paragraphs: [
            "在“设置（Settings）”中开启“系统代理（System Proxy）”即可让 Chrome、Edge 等浏览器按规则分流访问。如果遇到命令行工具、游戏客户端或 UWP 应用不走系统代理，可启用“虚拟网卡模式（TUN Mode）”。",
            "使用 TUN 模式前通常需要先安装一次服务模式（Service Mode），并建议关闭其他冲突的加速器或 VPN 客户端。"
          ]
        }
      ],
      relatedLinks: [
        { label: "知识百科：订阅链接与 Clash 规则分流原理解析", path: "glossary/clash-subscription/index.html" },
        { label: "知识百科：TUN 模式与 DNS 泄露防护说明", path: "glossary/tun-mode-dns-leak/index.html" },
        { label: "新手机场与梯子入门专题", path: "recommend/beginner/index.html" }
      ],
      sources: [
        "Clash Verge Rev 官方开源仓库说明（github.com/clash-verge-rev/clash-verge-rev）",
        "Mihomo 内核配置规范文档"
      ]
    },
    {
      slug: "android",
      title: "Android 手机教程 - v2rayNG 与代理客户端导入节点步骤 | 一猫机场",
      desc: "Android 安卓手机使用 v2rayNG 导入机场订阅、切换分流路由以及关闭省电限制的完整操作教程。",
      h1: "Android 教程：v2rayNG 导入订阅与系统代理设置",
      kw: "Android 机场教程 v2rayNG 安卓梯子",
      summary:
        "Android 端最轻量稳妥的选择是开源免费的 v2rayNG（支持 VLESS、Trojan、Shadowsocks 等主流协议）或基于 Mihomo 的客户端，配置重点在于订阅更新与绕过局域网及大陆地址分流。",
      sections: [
        {
          heading: "一、安装官方发布版 APK",
          paragraphs: [
            "v2rayNG（2dust/v2rayNG）是遵循 GPL-3.0 开源协议的免费 Android 客户端。请核对发布来源及设备 CPU 架构（主流现代手机一般为 arm64-v8a），下载 universal 或对应架构 APK 安装。"
          ]
        },
        {
          heading: "二、添加订阅分组与更新节点",
          paragraphs: [
            "打开应用左上角菜单进入“订阅分组设置”，点击右上角加号新建分组，填入备注名称与服务商提供的通用/V2Ray 订阅地址后保存，回到主界面点击右上角“更新订阅”拉取节点列表。",
            "如果订阅内容为 Clash YAML 格式，v2rayNG 可能无法直接解析，此时需使用服务商提供的 V2Ray/Base64 订阅地址或改用兼容 Clash 配置的安卓客户端。"
          ]
        },
        {
          heading: "三、设置分流路由与后台保活",
          paragraphs: [
            "在“设置 -> 路由模式”中选择“绕过局域网及中国大陆地址”，否则访问国内常用应用也会经过境外节点，不仅拖慢速度还会浪费流量。",
            "安卓系统默认可能对后台网络进程进行省电冻结，建议在手机系统的应用电池设置中将客户端设为“无限制”，避免锁屏后断连。"
          ]
        }
      ],
      relatedLinks: [
        { label: "知识百科：VLESS、Trojan 与 Hysteria2 协议区别", path: "glossary/vless-trojan-hysteria2/index.html" },
        { label: "知识百科：节点倍率与流量计算规则", path: "glossary/traffic-multiplier/index.html" },
        { label: "选购指南：购买机场或 VPN 前必查清单", path: "blog/before-buying-checklist/index.html" }
      ],
      sources: [
        "v2rayNG 开源项目文档（github.com/2dust/v2rayNG）"
      ]
    },
    {
      slug: "ios",
      title: "iOS 教程 - Shadowrocket（小火箭）下载注意与节点订阅配置 | 一猫机场",
      desc: "iPhone 与 iPad 使用 Shadowrocket（小火箭）的 App Store 区域注意、订阅导入及配置分流策略的实用教程。",
      h1: "iOS 教程：Shadowrocket 订阅配置与分流说明",
      kw: "iOS 小火箭教程 Shadowrocket 苹果机场教程",
      summary:
        "Shadowrocket 是 iOS 平台最常用的多协议付费客户端（App Store 约 $2.99 一次性买断，非免费开源软件）。配置的关键在于使用正规自有海外 Apple ID 购买，并在全局路由中选择“配置（Config）”模式。",
      sections: [
        {
          heading: "一、App Store 下载与账号安全提醒",
          paragraphs: [
            "Shadowrocket 属于付费应用（不同区服商店定价约为 $2.99 USD），未在中国大陆区 App Store 上架。请使用自己注册并可控的海外地区 Apple ID 购买下载。",
            "切勿在陌生网站直接登录他人分享的公共 Apple ID 到“iCloud 设置”中，以免触发远程锁机风险；若仅登录 App Store 也应在使用后立即退出。"
          ]
        },
        {
          heading: "二、导入节点订阅与设置自动更新",
          paragraphs: [
            "复制机场后台的订阅链接后，打开 Shadowrocket 点击右上角“+”，类型选择“Subscribe”，在 URL 栏粘贴链接并填写备注保存。",
            "进入“设置 -> 订阅”，可开启“打开时更新”和“后台自动更新”，方便在节点端口或 IP 调整后及时同步。"
          ]
        },
        {
          heading: "三、全局路由模式选择",
          paragraphs: [
            "首页“全局路由”常见选项有配置（Config）、代理（Proxy）、直连（Direct）和场景（Scene）。日常使用推荐选“配置（Config）”，这样可按照规则文件自动判断国内直连与海外代理。"
          ]
        }
      ],
      relatedLinks: [
        { label: "知识百科：订阅链接与 Clash 规则分流原理解析", path: "glossary/clash-subscription/index.html" },
        { label: "知识百科：TUN 模式与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" },
        { label: "推荐专题：AI 服务访问方案参考", path: "recommend/ai/index.html" }
      ],
      sources: [
        "Apple App Store Shadowrocket 官方商店公开信息"
      ]
    },
    {
      slug: "macos",
      title: "macOS 教程 - Clash Verge Rev / Mihomo 桌面端代理与 TUN 模式配置 | 一猫机场",
      desc: "macOS（Apple Silicon M 系列与 Intel）配置代理客户端、授信系统扩展、开启 TUN 模式及终端命令行代理的方法。",
      h1: "macOS 教程：客户端配置与系统网络权限说明",
      kw: "macOS 机场教程 Mac 梯子设置",
      summary:
        "macOS 端使用 Clash Verge Rev 时需按处理器选择 Apple Silicon（arm64）或 Intel（x64）安装包，开启系统代理即可覆盖浏览器，而终端、Git 或 Docker 命令行则需开启 TUN 模式或导出终端代理变量。",
      sections: [
        {
          heading: "一、架构匹配与首次打开权限",
          paragraphs: [
            "搭载 M1/M2/M3/M4 芯片的 Mac 请下载 aarch64 / arm64 安装包；旧款 Intel Mac 下载 x64 安装包。首次运行若遇到系统安全提示，可在“系统设置 -> 隐私与安全性”中确认放行。"
          ]
        },
        {
          heading: "二、导入配置与开启系统代理",
          paragraphs: [
            "导入订阅并启用配置文件后，开启“系统代理”即可在 macOS 网络设置中自动写入本地代理端口。Safari、Chrome 及多数桌面应用会立刻生效。"
          ]
        },
        {
          heading: "三、终端开发工具代理处理",
          paragraphs: [
            "macOS 终端（Terminal / iTerm2）默认并不总是读取系统 HTTP 代理。开发者除了开启客户端的 TUN 增强模式外，也可以在客户端界面使用“复制终端代理命令”功能，临时设置 http_proxy / https_proxy 环境变量。"
          ]
        }
      ],
      relatedLinks: [
        { label: "知识百科：TUN 模式与 DNS 泄露防护说明", path: "glossary/tun-mode-dns-leak/index.html" },
        { label: "Windows 教程：Clash Verge Rev 安装与配置", path: "guides/windows/index.html" },
        { label: "工具：机场与 VPN 横向对比", path: "compare/index.html" }
      ],
      sources: [
        "Clash Verge Rev macOS 发行版官方说明"
      ]
    },
    {
      slug: "sing-box",
      title: "sing-box 通用内核教程 - 多协议兼容与配置文件结构入门 | 一猫机场",
      desc: "了解开源通用代理平台 sing-box 的特点、支持协议范围（VLESS/Hysteria2/WireGuard 等）与基础配置模块结构。",
      h1: "sing-box 多平台基础配置教程",
      kw: "sing-box 教程 多协议客户端 Hysteria2",
      summary:
        "sing-box（SagerNet/sing-box）是遵循 GPL-2.0 协议的开源通用代理内核，支持 Windows、macOS、Linux、Android 与 iOS，原生兼容 WireGuard、VLESS、Trojan、Hysteria2 等现代协议。",
      sections: [
        {
          heading: "一、为什么越来越多服务支持 sing-box",
          paragraphs: [
            "相比早期功能单一的内核，sing-box 统一了多种现代传输协议与规则集（rule-set）格式，性能开销低且对 Hysteria2、VLESS Reality 与 WireGuard 均有良好支持。"
          ]
        },
        {
          heading: "二、JSON 配置文件的核心四大块",
          paragraphs: [
            "一份标准的 sing-box 客户端配置通常包含四大模块：dns（域名解析策略）、inbounds（本地入站如 TUN 或混合代理端口）、outbounds（远程代理节点与直连出口）以及 route（分流路由规则）。"
          ],
          bullets: [
            "初学者无需手写复杂 JSON，大多数支持 sing-box 的服务商后台会直接提供一键导入配置链接。",
            "修改配置前建议保留原始配置备份，避免因 JSON 逗号或括号格式错误导致无法启动。"
          ]
        }
      ],
      relatedLinks: [
        { label: "知识百科：VLESS、Trojan 与 Hysteria2 协议对比", path: "glossary/vless-trojan-hysteria2/index.html" },
        { label: "Android 教程：v2rayNG 基础配置", path: "guides/android/index.html" },
        { label: "综合排行榜（公开资料核验）", path: "ranking/overall/index.html" }
      ],
      sources: [
        "SagerNet/sing-box 官方文档（sing-box.sagernet.org）"
      ]
    }
  ];

  const guideIdxDepth = 1;
  pages.push({
    meta: {
      outputPath: "guides/index.html",
      canonicalPath: "/guides/",
      title: "全平台客户端使用教程中心 - Windows、Android、iOS、macOS 与 sing-box | 一猫机场",
      description: "汇总 Windows、Android、iOS、macOS 与 sing-box 主流免费开源及正规客户端的下载来源核验、订阅导入与分流配置教程。",
      h1: "全平台客户端使用教程中心",
      navKey: "guides",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "使用教程", path: "guides/index.html" }
      ],
      searchCategory: "使用教程",
      searchKeywords: "客户端教程 Clash Verge v2rayNG Shadowrocket sing-box"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>全平台客户端使用教程中心</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">无论你选用传统商业 VPN 还是支持通用订阅的机场服务，正确选择并配置客户端都是稳定使用的第一步。以下教程均面向零基础用户编写。</p>
        <div class="grid grid-3">
          ${guides
            .map(
              (g) => `<article class="card">
            <span class="tag tag-blue">操作教程</span>
            <h2 style="font-size:1.15rem;"><a href="${rel(guideIdxDepth, `guides/${g.slug}/index.html`)}">${escapeHtml(g.h1)}</a></h2>
            <p style="font-size:0.9rem;">${escapeHtml(g.summary)}</p>
            <a class="btn btn-secondary btn-sm" href="${rel(guideIdxDepth, `guides/${g.slug}/index.html`)}" style="margin-top:auto;">查看步骤 →</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`
  });

  for (const g of guides) {
    pages.push(renderArticlePage("guides", "使用教程", "guides", "Article", g));
  }

  // 2. 博客文章 / 5 篇选择指南
  const blogs: ArticleDef[] = [
    {
      slug: "how-to-choose-airport",
      title: "机场怎么选不踩坑：新手选购梯子与机场的 7 项核查标准 | 一猫机场",
      desc: "系统讲解新手挑选机场推荐与 VPN 推荐方案时必看的 7 个客观标准，避开跑路、限速与虚假宣传陷阱。",
      h1: "机场怎么选：新手选购机场与梯子的 7 个核查标准",
      kw: "机场怎么选 机场推荐 梯子推荐 避坑",
      summary:
        "选机场和选任何长期在线服务一样，最关键的不是广告写得多漂亮，而是核查计费周期风险、协议栈现代程度、设备限制、线路透明度以及是否存在无法核实的夸张承诺。",
      sections: [
        {
          heading: "1. 先看计费周期，新手一律先月付",
          paragraphs: [
            "低价年付或“终身不限流量”往往是风险高发区。无论商家宣传多有诱惑力，第一次接触某个品牌时只建议选择月付、周付或免费试用档，单次试错成本控制在自己完全能接受的范围内。"
          ]
        },
        {
          heading: "2. 核对协议与客户端生态",
          paragraphs: [
            "传统 VPN 多采用 WireGuard / OpenVPN 自研客户端，优点是开箱即用、隐私审计透明度高；而代理机场多采用 Shadowsocks、Trojan、VLESS 或 Hysteria2，配合 Clash Verge Rev / Shadowrocket / sing-box 实现精细分流。"
          ]
        },
        {
          heading: "3–7. 设备上限、倍率规则、退款政策与风控边界",
          paragraphs: [
            "购买前务必确认同时在线设备数（或 IP 数）限制、是否存在高倍率节点、退款条件是否白纸黑字写明，以及是否有公开的可验证官方网站与说明文档。"
          ],
          bullets: [
            "核实同时在线设备数（常见为 3–10 台或无限制）。",
            "核实流量重置周期与未用完流量是否结转。",
            "对任何保证“100% 永不失联”或“全网最稳”的口号保持理性怀疑。"
          ]
        }
      ],
      relatedLinks: [
        { label: "推荐专题：新手入门选型路径", path: "recommend/beginner/index.html" },
        { label: "排行榜：综合推荐排行榜", path: "ranking/overall/index.html" },
        { label: "横向对比：并排对照 2–4 个品牌", path: "compare/index.html" }
      ],
      sources: [
        "一猫机场编辑部方法论整理",
        "Mullvad / Proton VPN / IVPN 官方公开条款结构参考"
      ]
    },
    {
      slug: "vpn-vs-airport",
      title: "VPN 与机场节点的本质区别：协议、路线与选型对比 | 一猫机场",
      desc: "从底层协议、流量计费方式、分流能力、客户端生态和隐私主体五个角度，全面对比传统 VPN 与中文语境下的机场节点。",
      h1: "VPN 与机场节点的本质区别：协议、路线与选型对比",
      kw: "vpn机场 vpn推荐 机场节点 区别",
      summary:
        "很多人把“机场”和“VPN”混为一谈，实际上两者在网络协议、分流机制、计费模式与服务主体上有明显差异。弄清区别才能避免买到不合用场景的产品。",
      sections: [
        {
          heading: "一、协议与路由机制差异",
          paragraphs: [
            "传统商业 VPN（如 Mullvad、Proton VPN、IVPN）以系统级加密隧道为主（WireGuard / OpenVPN），默认接管整机流量，强项在于设备到 VPN 网关的端到端加密与隐私审计。",
            "代理机场则多围绕应用层代理与规则分流构建，常用 VLESS、Trojan、Shadowsocks、Hysteria2 协议，搭配客户端规则实现“国内直连、海外走节点”。"
          ]
        },
        {
          heading: "二、计费模式与价格结构",
          paragraphs: [
            "商业 VPN 普遍不限流量、按订阅时长（月付/年付）收费，月均价格多在 $3–$10 之间；代理机场通常按月分配固定流量配额（例如 100GB–500GB），并通过节点倍率区分线路成本。"
          ]
        },
        {
          heading: "三、该如何根据需求抉择",
          paragraphs: [
            "如果你更看重公司主体公开透明、独立第三方安全审计、匿名注册和开箱即用客户端，商业 VPN 更契合；如果你需要极其细粒度的分流规则或针对特定跨境路由优化，则需进一步评估具备透明架构的代理方案。"
          ]
        }
      ],
      relatedLinks: [
        { label: "推荐专题：按场景筛选合适方案", path: "recommend/index.html" },
        { label: "知识百科：TUN 模式与 VPN 隧道区别", path: "glossary/tun-mode-dns-leak/index.html" },
        { label: "品牌资料：Mullvad VPN 官方参数", path: "airport/mullvad-vpn/index.html" }
      ],
      sources: [
        "WireGuard / OpenVPN 官方技术白皮书",
        "Clash / sing-box 规则代理架构文档"
      ]
    },
    {
      slug: "cost-per-gb-guide",
      title: "性价比机场怎么算：流量倍率、月付与年付避坑指南 | 一猫机场",
      desc: "教你用公式准确计算性价比机场的真实每 GB 成本，揭开节点倍率、不限时流量包与年付折算中的常见计算误区。",
      h1: "性价比机场怎么算：流量倍率与真实单价核算",
      kw: "性价比机场 流量倍率 每GB单价",
      summary:
        "判断一份套餐是不是真正的高性价比，不能只看标称总价，必须把“节点倍率”、“月付还是年付”以及“有效可用流量”放进同一个公式里算清楚。",
      sections: [
        {
          heading: "一、每 GB 成本标准核算公式",
          paragraphs: [
            "合理的计算式为：每 GB 有效单价 = 套餐周期总价 ÷ (套餐标称流量 ÷ 常用节点倍率)。",
            "例如某套餐月付 20 元含 200GB，如果常用线路为 2x 倍率，实际只能传输 100GB 原始数据，真实单价就从 0.1 元/GB 翻倍成了 0.2 元/GB。"
          ]
        },
        {
          heading: "二、月付、年付和不限时包的对比禁忌",
          paragraphs: [
            "在比较不同方案时，绝不能把“年付折合月均价”直接拿来和“无绑定的标准月付价”相比，因为年付需要提前一次性锁定 12 个月资金并承担服务变动风险。",
            "同样地，“不限时按量流量包”没有固定月消耗期限，适用于极低频备用场景，不应直接套入月均单价排行榜。"
          ]
        }
      ],
      relatedLinks: [
        { label: "排行榜：性价比排行榜（含公式说明）", path: "ranking/value/index.html" },
        { label: "知识百科：节点倍率与流量计算", path: "glossary/traffic-multiplier/index.html" },
        { label: "推荐专题：低预算方案选购指南", path: "recommend/budget/index.html" }
      ],
      sources: [
        "一猫机场性价比排行榜公开核算规范"
      ]
    },
    {
      slug: "iepl-iplc-vs-direct",
      title: "机场节点线路解析：直连、BGP 中转与 IEPL/IPLC 专线差异 | 一猫机场",
      desc: "用通俗易懂的方式说明直连节点、国内 BGP 中转节点以及 IEPL/IPLC 跨境专线在路由路径、晚高峰表现与成本上的区别。",
      h1: "机场节点线路怎么看：直连、中转与专线区别解析",
      kw: "机场节点 vpn节点 IEPL IPLC BGP中转",
      summary:
        "节点名称后面常带有“直连”、“中转”、“BGP”或“IEPL/IPLC”标签，它们代表数据包从你的本地设备抵达海外目标服务器所走的不同网络路径与成本等级。",
      sections: [
        {
          heading: "一、普通直连节点（Direct）",
          paragraphs: [
            "用户设备直接连接海外落地机房。优点是硬件租用成本低、套餐往往便宜；缺点是完全暴露在国际公网出口拥堵与跨境波动之下，晚高峰丢包风险较高。"
          ]
        },
        {
          heading: "二、国内 BGP 中转节点",
          paragraphs: [
            "流量先连入国内多线 BGP 入口服务器，再由中转机转发到海外落地服务器。通过优化境内一段路由接入质量，通常能改善跨运营商连接稳定性。"
          ]
        },
        {
          heading: "三、IEPL / IPLC 跨境内网专线",
          paragraphs: [
            "IPLC（国际专线）与 IEPL（国际以太网专线）走运营商专有跨境传输通道，不经过常规公网拥堵节点，链路成本显著高于直连与普通中转。不过需要注意的是，市场上也存在将普通线路虚标为“专线”的营销乱象，单纯看节点名称无法 100% 证明底层链路。"
          ]
        }
      ],
      relatedLinks: [
        { label: "知识百科：IEPL 与 IPLC 专线技术细节", path: "glossary/iepl-iplc/index.html" },
        { label: "推荐专题：高端专线方案评估", path: "recommend/premium/index.html" },
        { label: "推荐专题：稳定优先方案", path: "recommend/stable/index.html" }
      ],
      sources: [
        "电信运营商国际政企专线公开架构说明"
      ]
    },
    {
      slug: "before-buying-checklist",
      title: "购买机场或 VPN 前必查清单：协议、退款、设备数与审计状态 | 一猫机场",
      desc: "下单任何机场或 VPN 套餐前的 8 项安全与消费核查清单，帮助你降低财产损失与隐私风险。",
      h1: "购买机场或 VPN 前必须检查的 8 项清单",
      kw: "买机场前检查什么 VPN选购清单",
      summary:
        "花 2 分钟核对这 8 项客观条件，可以过滤掉绝大多数信息不透明、退款无门或客户端不兼容的方案。",
      sections: [
        {
          heading: "一、技术与兼容性核查（1–4 项）",
          paragraphs: [
            "在支付之前，先核实服务是否真正支持你当前拥有的主力设备与操作系统。"
          ],
          bullets: [
            "1. 客户端支持：是否有正式官方应用或标准的 Clash / sing-box / WireGuard 配置导出。",
            "2. 协议栈是否现代：优先考虑支持 WireGuard、VLESS、Trojan 或 Hysteria2 的方案。",
            "3. 同时在线设备限制：确保手机、电脑和平板能同时在线而不被踢下线。",
            "4. 规则与 DNS 处理：确认不会强行篡改本地正常国内网站访问。"
          ]
        },
        {
          heading: "二、消费安全与条款核查（5–8 项）",
          paragraphs: [
            "所有资金投入都应以可核验的官方条款为准。"
          ],
          bullets: [
            "5. 计费周期：首次使用优先短周期，拒绝超长周期诱导。",
            "6. 退款规则：明确是否支持 3 天、14 天或 30 天退款及已用流量限制。",
            "7. 隐私与日志声明：优先考虑公开无日志政策与独立安全审计报告的服务。",
            "8. 真实核验状态：对未经过实测的测速截图保持警惕，先亲自短周期体验。"
          ]
        }
      ],
      relatedLinks: [
        { label: "横向对比工具：核对已收录品牌全部字段", path: "compare/index.html" },
        { label: "编辑政策：了解本站核验标准", path: "editorial-policy/index.html" },
        { label: "使用教程：全平台客户端配置", path: "guides/index.html" }
      ],
      sources: [
        "一猫机场购前风险控制核查标准"
      ]
    }
  ];

  const blogIdxDepth = 1;
  pages.push({
    meta: {
      outputPath: "blog/index.html",
      canonicalPath: "/blog/",
      title: "博客文章与选购指南 - 机场节点、性价比核算与避坑攻略 | 一猫机场",
      description: "收录实用原创的机场与 VPN 选购指南文章，涵盖机场怎么选、VPN 与机场区别、流量倍率核算与购前检查清单。",
      h1: "博客文章与深度选购指南",
      navKey: "blog",
      breadcrumbs: [
        { name: "首页", path: "index.html" },
        { name: "博客文章", path: "blog/index.html" }
      ],
      searchCategory: "博客文章",
      searchKeywords: "机场选购指南 避坑文章 性价比核算"
    },
    body: `
    <section class="section">
      <div class="container">
        <h1>博客文章与深度选购指南</h1>
        <p class="section-desc" style="margin-bottom:1.5rem;">每篇文章针对一个明确的选型问题展开，不堆砌同义词、不虚构跑分，帮助你建立独立判断能力。</p>
        <div class="grid grid-2">
          ${blogs
            .map(
              (b) => `<article class="card">
            <span class="tag">选购指南 · ${LAST_UPDATED}</span>
            <h2 style="font-size:1.18rem;"><a href="${rel(blogIdxDepth, `blog/${b.slug}/index.html`)}">${escapeHtml(b.h1)}</a></h2>
            <p style="font-size:0.92rem;">${escapeHtml(b.summary)}</p>
            <a class="btn btn-secondary btn-sm" href="${rel(blogIdxDepth, `blog/${b.slug}/index.html`)}" style="margin-top:auto;">阅读全文 →</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`
  });

  for (const b of blogs) {
    pages.push(renderArticlePage("blog", "博客文章", "blog", "BlogPosting", b));
  }

  // 3. 知识百科 / 5 篇术语条目
  const glossaries: ArticleDef[] = [
    {
      slug: "iepl-iplc",
      title: "IEPL 与 IPLC 专线及 VPN 节点基础概念解析 | 一猫机场",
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
      sources: [
        "通信行业 IPLC / IEPL 标准业务定义"
      ]
    },
    {
      slug: "traffic-multiplier",
      title: "机场节点倍率是什么意思 - 0.5x、1x 与 3x 倍率计费规则说明 | 一猫机场",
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
      sources: [
        "主流代理面板通用流量计费倍率规范"
      ]
    },
    {
      slug: "vless-trojan-hysteria2",
      title: "VLESS、Trojan 与 Hysteria2 协议区别及各自适用环境 | 一猫机场",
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
      sources: [
        "Xray-core / Mihomo / Hysteria 官方技术文档"
      ]
    },
    {
      slug: "clash-subscription",
      title: "Clash 订阅链接与规则分流原理解析 - 绕过大陆与直连规则 | 一猫机场",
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
      sources: [
        "Mihomo / Clash 配置规范文档"
      ]
    },
    {
      slug: "tun-mode-dns-leak",
      title: "VPN 加密隧道、TUN 模式与 DNS 泄露防护原理解析 | 一猫机场",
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
      sources: [
        "DNS over HTTPS (RFC 8484) 与虚拟网卡路由基础文档"
      ]
    }
  ];

  const gloIdxDepth = 1;
  pages.push({
    meta: {
      outputPath: "glossary/index.html",
      canonicalPath: "/glossary/",
      title: "知识百科 - 机场节点、VPN 协议、倍率与分流术语解析 | 一猫机场",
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

  for (const gl of glossaries) {
    pages.push(renderArticlePage("glossary", "知识百科", "glossary", "Article", gl));
  }

  return pages;
}
