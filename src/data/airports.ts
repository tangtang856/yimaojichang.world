export interface Plan {
  id: string;
  name: string;
  billingCycle: "monthly" | "annual" | "custom" | "free" | "one-time";
  price: number;
  currency: string;
  /** 套餐标称可用流量（GB），null 表示官方标称不限流量，undefined 表示尚未核实 */
  dataGb: number | null | undefined;
  /** 节点默认倍率（默认 1） */
  multiplier?: number;
  /** 不限时流量包标记（不得当作月付直接横向比较） */
  isUnlimitedTime?: boolean;
  /** 是否已完成官方套餐页面核实 */
  verified: boolean;
  notes?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";

  /** 公开透明的核验边界说明，明确区分官方资料与未测试项 */
  unverifiedItems: string[];
  categoryTags: ("budget" | "premium" | "beginner" | "stable" | "ai" | "streaming")[];
  clientSupport: string[];
  paymentMethods: string[];
  refundPolicy: string;
}

/**
 * 计算单 GB 价格（仅用于已核实且非不限时、非无限流量的定量套餐）。
 * 规则：
 * 1. 未核实套餐（verified === false）不参与自动排序。
 * 2. 不限时流量包（isUnlimitedTime === true）不得直接当作月付套餐折算。
 * 3. 年付套餐仅在明确标注为 annual 时按 12 个月总流量核算，并与月付明确区分。
 */
export function calculatePerGbCost(plan: Plan): number | null {
  if (!plan.verified || plan.isUnlimitedTime) return null;
  if (plan.dataGb === null || plan.dataGb === undefined || plan.dataGb <= 0) return null;
  const multiplier = plan.multiplier && plan.multiplier > 0 ? plan.multiplier : 1;
  const effectiveGb = plan.dataGb / multiplier;
  if (effectiveGb <= 0) return null;
  const months = plan.billingCycle === "annual" ? 12 : 1;
  return Number((plan.price / (effectiveGb * months)).toFixed(4));
}

export const AIRPORTS: Airport[] = [
  {
    id: "mullvad-vpn",
    name: "Mullvad VPN",
    slug: "mullvad-vpn",
    description:
      "以透明统一定价和隐私保护著称的瑞典 VPN 服务，不设长期捆绑折扣，月付统一 5 欧元，支持 WireGuard 与多种混淆隧道。",
    officialUrl: "https://mullvad.net",
    startingPrice: 5,
    currency: "EUR",
    plans: [
      {
        id: "mullvad-flat-monthly",
        name: "标准月付（支持一次性充值 1 至多月）",
        billingCycle: "monthly",
        price: 5,
        currency: "EUR",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "官方统一价格 €5/月，无自动续费陷阱，使用加密货币支付可享 10% 折扣。"
      }
    ],
    protocols: [
      "WireGuard",
      "WireGuard over Shadowsocks",
      "WireGuard over QUIC / TCP",
      "LWO 轻量混淆",
      "DAITA 抗流量分析"
    ],
    regions: ["欧洲（瑞典、德国、荷兰等）", "北美（美国、加拿大）", "亚太（日本、新加坡等）"],
    deviceLimit: "最多 5 台设备同时在线",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "价格高度透明，固定 €5/月，无首年低价次年涨价套路",
      "支持匿名账号编号注册，无需提交邮箱或手机号",
      "WireGuard 生态完善，内置多种混淆与量子安全隧道选项",
      "公开披露安全审计报告与基础设施信息"
    ],
    disadvantages: [
      "不支持常规按流量计费的低价入门包",
      "不支持 Shadowsocks / VLESS 机场通用订阅格式导入 Clash",
      "面向国内复杂网络环境的实际连通率与晚高峰速率尚未核实",
      "流媒体解锁与端口转发功能已收紧或未提供"
    ],
    suitableFor: [
      "重视匿名注册与隐私透明度的桌面/移动端用户",
      "需要固定月付成本、不希望绑定自动续费的个人用户",
      "偏好 WireGuard 原生客户端及开源透明架构的用户"
    ],
    sources: [
      "https://mullvad.net/en/pricing",
      "https://mullvad.net/en/help/wireguard-and-mullvad-vpn"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    unverifiedItems: [
      "中国大陆三大运营商晚高峰实际延迟与丢包率（尚未核实）",
      "Netflix / Disney+ 区域解锁成功率（尚未核实）",
      "ChatGPT / Claude 网页端 IP 风控通过率（尚未核实）"
    ],
    categoryTags: ["stable", "beginner"],
    clientSupport: ["Windows", "macOS", "Linux", "Android", "iOS", "路由器 WireGuard 配置"],
    paymentMethods: ["信用卡", "PayPal", "加密货币（减 10%）", "现金邮寄 / 礼品卡"],
    refundPolicy: "官方支持 14 天退款申请（受支付渠道限制，现金或部分加密货币方式除外）"
  },
  {
    id: "proton-vpn",
    name: "Proton VPN",
    slug: "proton-vpn",
    description:
      "由瑞士 Proton AG 运营的开源审计 VPN 服务，提供永久免费不限流量基础档与 Plus 高阶档，内置 Stealth 抗干扰协议。",
    officialUrl: "https://protonvpn.com",
    startingPrice: 0,
    currency: "USD",
    plans: [
      {
        id: "proton-free",
        name: "Proton Free 免费版",
        billingCycle: "free",
        price: 0,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "永久 $0/月、官方不限流量，但仅限 1 台设备且服务器地区不可自由指定，无流媒体加速。"
      },
      {
        id: "proton-plus-monthly",
        name: "Proton VPN Plus（按月计费标准价）",
        billingCycle: "monthly",
        price: 9.99,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "支持最多 10 台设备、全节点访问及 Stealth 协议；按年或多年预付折算月均价更低，以官网实时促销为准。"
      }
    ],
    protocols: ["WireGuard", "OpenVPN (UDP/TCP)", "Stealth (WireGuard over TLS)", "IKEv2 / IPsec"],
    regions: ["瑞士及欧洲多国", "北美", "亚太（日本、新加坡、澳大利亚等）"],
    deviceLimit: "Free 版限 1 台设备；Plus / Unlimited 版最多 10 台设备",
    aiSupport: ["尚未核实"],
    streamingSupport: ["官方标注 Plus 版支持主流流媒体优化节点，具体区服实时表现尚未核实"],
    advantages: [
      "提供真正无流量上限的永久免费档，适合零预算先体验基础加密隧道",
      "Plus 版支持高达 10 台设备同时在线，覆盖多设备家庭或个人工作流",
      "客户端全部开源并接受独立安全审计，总部位于瑞士隐私法管辖区",
      "内置 Stealth 混淆协议与 Smart Protocol 自动切换"
    ],
    disadvantages: [
      "按月单买 Plus 价格偏高（标准约 $9.99/月），需长期预付才划算",
      "免费版不支持手动自选全部国家节点，也不支持 P2P 与流媒体节点",
      "不支持 Clash / v2rayNG 通用订阅链接，需使用官方客户端或导出 WireGuard 配置",
      "国内跨境网络环境下的稳定连通性尚未经过本地实测"
    ],
    suitableFor: [
      "希望先用官方免费、无流量限制方案入门的新手用户",
      "已使用 Proton Mail / Proton Pass 等瑞士隐私生态的用户",
      "需要多达 10 台设备同时在线的家庭或跨平台办公人员"
    ],
    sources: [
      "https://protonvpn.com/pricing",
      "https://protonvpn.com/support/protonvpn-protocols"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    unverifiedItems: [
      "Stealth 协议在国内本地宽带下的实测吞吐与断流率（尚未核实）",
      "各地区节点对 Netflix / Hulu / Disney+ 的实时解锁状态（尚未核实）",
      "OpenAI / Anthropic 服务在共享出口 IP 下的风控情况（尚未核实）"
    ],
    categoryTags: ["budget", "beginner", "stable"],
    clientSupport: ["Windows", "macOS", "Linux", "Android", "iOS", "路由器 OpenVPN/WireGuard"],
    paymentMethods: ["信用卡", "PayPal", "比特币（部分条件）", "现金"],
    refundPolicy: "官方提供 30 天退款保障（按官网条款执行）"
  },
  {
    id: "ivpn",
    name: "IVPN",
    slug: "ivpn",
    description:
      "专注于安全架构与最小化数据留存的独立 VPN 服务，提供周付/月付/年付多档套餐，支持 Multi-hop 多跳与抗量子 WireGuard。",
    officialUrl: "https://www.ivpn.net",
    startingPrice: 6,
    currency: "USD",
    plans: [
      {
        id: "ivpn-standard-monthly",
        name: "IVPN Standard（月付）",
        billingCycle: "monthly",
        price: 6,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "官方月付 $6（年付 $60/年折合 $5/月），支持 5 台设备、Multi-hop 多跳与 AntiTracker。"
      },
      {
        id: "ivpn-plus-monthly",
        name: "IVPN Plus（月付）",
        billingCycle: "monthly",
        price: 8,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "官方月付 $8（年付 $80/年），在 Standard 基础上增加 modDNS 与 Mailx。"
      },
      {
        id: "ivpn-pro-suite-monthly",
        name: "IVPN Pro Suite（月付）",
        billingCycle: "monthly",
        price: 10,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "官方月付 $10（年付 $100/年），支持最多 10 台设备及 Portmaster Pro。"
      }
    ],
    protocols: ["WireGuard（支持抗量子密钥交换）", "OpenVPN + Obfsproxy 混淆", "SOCKS5"],
    regions: ["欧洲多国", "北美", "亚太（日本、新加坡、澳大利亚等）"],
    deviceLimit: "Standard / Plus 限 5 台设备；Pro Suite 限 10 台设备",
    aiSupport: ["尚未核实"],
    streamingSupport: ["官方定位偏向隐私保护而非流媒体解锁，解锁能力尚未核实"],
    advantages: [
      "提供周付试用门槛（Standard 起步 $2/周），降低试错成本",
      "全系支持 Multi-hop 多跳中继与自动密钥/IP 轮换",
      "支持门罗币（Monero）、比特币及匿名账户 ID 注册",
      "长期坚持第三方安全审计且公开透明度报告"
    ],
    disadvantages: [
      "基础月付 $6 起步，在纯价格维度上高于入门级中转机场",
      "不以流媒体平台解锁为卖点，影音专向优化较少",
      "面向国内特定运营商线路的穿透表现尚未核实"
    ],
    suitableFor: [
      "需要多跳路由（Multi-hop）与更高隐私审计标准的开发者与研究人士",
      "习惯先通过周付测试再决定是否长期使用的高级用户",
      "对数字货币匿名支付有明确需求的个人"
    ],
    sources: [
      "https://www.ivpn.net/pricing/",
      "https://www.ivpn.net/privacy-guides/"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    unverifiedItems: [
      "亚太节点（日本/新加坡）至中国内地本地延迟与带宽实测（尚未核实）",
      "流媒体平台及 AI 服务的风控拦截情况（尚未核实）"
    ],
    categoryTags: ["premium", "stable"],
    clientSupport: ["Windows", "macOS", "Linux", "Android", "iOS"],
    paymentMethods: ["信用卡", "PayPal", "Bitcoin / Monero", "现金"],
    refundPolicy: "官方提供 30 天退款保障"
  },
  {
    id: "windscribe",
    name: "Windscribe",
    slug: "windscribe",
    description:
      "灵活度极高的跨平台 VPN，亮点在于全平台不限同时在线设备数量，并提供免费额度及低至 $3/月的自定义地区 Build-A-Plan 套餐。",
    officialUrl: "https://windscribe.com",
    startingPrice: 0,
    currency: "USD",
    plans: [
      {
        id: "windscribe-free",
        name: "Windscribe 免费版",
        billingCycle: "free",
        price: 0,
        currency: "USD",
        dataGb: 10,
        multiplier: 1,
        verified: true,
        notes: "默认 2GB/月，验证邮箱后提升至 10GB/月，支持超过 10 个免费国家/地区节点。"
      },
      {
        id: "windscribe-build-a-plan",
        name: "Build-A-Plan 自定义套餐",
        billingCycle: "custom",
        price: 3,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "官网最低消费 $3/月起：每个自选地区 $1/月，加购无限流量与 R.O.B.E.R.T. 拦截功能另计 $1/月。"
      },
      {
        id: "windscribe-pro-monthly",
        name: "Windscribe Pro（月付 / 年付）",
        billingCycle: "monthly",
        price: 9,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "月付 $9/月，年付 $69/年（折合 $5.75/月），解锁全部地区节点与无限流量。"
      }
    ],
    protocols: ["WireGuard", "OpenVPN (UDP/TCP)", "IKEv2", "Stealth / WStunnel（WebSocket 混淆）"],
    regions: ["北美", "欧洲", "亚太（日本、新加坡、香港等官方列出地区，实时可用性尚未核实）"],
    deviceLimit: "不限同时连接设备数（Unlimited）",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "不限设备数量，适合设备极多或家庭多终端共用场景",
      "Build-A-Plan 按需自选地区最低 $3/月起，是少见可精细控费的官方方案",
      "支持验证邮箱后领取每月 10GB 免费额度用于轻量测试",
      "提供 WStunnel 与 Stealth 等多种混淆传输模式"
    ],
    disadvantages: [
      "免费版 10GB/月不适合高清视频或大文件下载",
      "官方总公司位于加拿大（五眼联盟成员国管辖权需自行评估）",
      "各地区出口在复杂网络下的具体速度与解锁能力尚未核实"
    ],
    suitableFor: [
      "拥有多台电脑、手机、平板且不想受设备上限约束的用户",
      "仅需 1-2 个特定国家节点、希望以 $3/月左右低成本试用的用户",
      "需要每月 10GB 免费额度做应急备用通道的用户"
    ],
    sources: [
      "https://windscribe.com/upgrade",
      "https://windscribe.com/features/use-for-free"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    unverifiedItems: [
      "WStunnel 混淆模式在本地宽带环境下的真实连接耗时与速率（尚未核实）",
      "Windflix / 常规节点的实时流媒体与 AI 访问可用性（尚未核实）"
    ],
    categoryTags: ["budget", "beginner"],
    clientSupport: ["Windows", "macOS", "Linux", "Android", "iOS", "浏览器扩展"],
    paymentMethods: ["信用卡", "PayPal", "加密货币", "Paymentwall 等"],
    refundPolicy: "购买后 3 天内且流量消耗低于 10GB 可申请退款（以官网条款为准）"
  },
  {
    id: "cloudflare-warp",
    name: "Cloudflare WARP / Zero Trust",
    slug: "cloudflare-warp",
    description:
      "由 Cloudflare 官方提供的免费加密隧道与 DNS 优化客户端，基于深度优化的 WireGuard 协议，定位为日常连接加密与企业 Zero Trust 接入。",
    officialUrl: "https://one.one.one.one",
    startingPrice: 0,
    currency: "USD",
    plans: [
      {
        id: "warp-consumer-free",
        name: "个人版 WARP（1.1.1.1 客户端）",
        billingCycle: "free",
        price: 0,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "官方永久免费，基于 WireGuard 就近接入 Cloudflare Anycast 边缘节点，不支持手动切换目标国家。"
      },
      {
        id: "warp-plus",
        name: "WARP+ Unlimited（应用内订阅参考）",
        billingCycle: "monthly",
        price: 4.99,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "通过 App Store / Google Play 按区域定价（常见约 $4.99/月），使用 Argo 骨干网优化路径。"
      },
      {
        id: "cloudflare-zero-trust-free",
        name: "Cloudflare Zero Trust（免费团队版）",
        billingCycle: "free",
        price: 0,
        currency: "USD",
        dataGb: null,
        multiplier: 1,
        verified: true,
        notes: "最多支持 50 名用户免费使用，适合自建内网穿透与团队安全接入。"
      }
    ],
    protocols: ["WireGuard（Cloudflare 优化实现）", "DoH (DNS over HTTPS)"],
    regions: ["Cloudflare 全球 Anycast 就近节点（无法自选出口国家）"],
    deviceLimit: "个人版按应用商店授权或密钥绑定；Zero Trust 免费版支持最多 50 名用户",
    aiSupport: ["不支持自主切换特定国家出口，特定地区 AI 服务的适用性尚未核实"],
    streamingSupport: ["不支持自选区域节点，通常不用于跨区流媒体解锁"],
    advantages: [
      "由 Cloudflare 基础设施背书，个人版完全免费且无明确流量封顶",
      "WireGuard 协议移动端省电且 Wi-Fi / 蜂窝网络切换平滑",
      "适合配合 DoH 做公共 Wi-Fi 防劫持与基础 DNS 加密"
    ],
    disadvantages: [
      "不能自由选择美国、日本、新加坡等特定出口国家，与传统机场或 VPN 用途不同",
      "在部分严格受限网络下，默认 UDP 端口 2408 可能无法直连",
      "不适用于需要固定原生 IP 或跨区流媒体解锁的场景"
    ],
    suitableFor: [
      "只需要公共网络加密与 1.1.1.1 DoH 解析的用户",
      "需要免费 Zero Trust 内网安全接入的个人开发者与小团队",
      "作为辅助加密工具而非跨区流媒体/特定国家出口替代品"
    ],
    sources: [
      "https://developers.cloudflare.com/warp-client/",
      "https://www.cloudflare.com/plans/zero-trust/"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    unverifiedItems: [
      "WARP+ Argo 路由在不同本地网络运营商下的实际加速幅度（尚未核实）",
      "各地区出口对第三方 AI 平台的风控状态（尚未核实）"
    ],
    categoryTags: ["budget"],
    clientSupport: ["Windows", "macOS", "Linux", "Android", "iOS"],
    paymentMethods: ["免费版无需付款；WARP+ 通过 App Store / Google Play 扣费"],
    refundPolicy: "遵循 Apple App Store / Google Play 订阅退款政策"
  }
];
