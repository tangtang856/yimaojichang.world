import { BlogEntry } from "./data-blog-1.js";

export const BLOG_DATA_2: BlogEntry[] = [
  // ==================== Cluster 4 (Part 2: 4 篇) ====================
  {
    slug: "perplexity-cursor-copilot-proxy",
    category: "AI 与办公",
    title: "Perplexity 与 Cursor / GitHub Copilot 开发者代理配置建议 | 一毛机场",
    desc: "解决 Cursor 代码补全卡顿、Copilot 插件报错或 Perplexity 搜索延迟高的问题，给出开发者专属节点与分流设置建议。",
    h1: "Cursor、Copilot 与 Perplexity 开发者网络代理配置建议",
    kw: "Cursor代理设置 Copilot连不上 Perplexity节点推荐",
    summary:
      "AI 编程工具不仅要求低延迟流式返回，还经常忽略编辑器之外的系统代理变量。开启 TUN 模式并挑选美国/日本/新加坡专线节点是最省心的组合。",
    sections: [
      {
        heading: "一、为什么浏览器通了 Cursor 依然报错",
        paragraphs: [
          "IDE 编辑器内置的 HTTP/2 或 gRPC 补全通道在部分系统环境下不会跟随浏览器规则走代理。Windows 与 Mac 开发者最稳妥的做法是开启客户端 TUN 虚拟网卡，并在软件内关闭 HTTP/2 阻断警告。"
        ]
      },
      {
        heading: "二、节点地区与协议匹配",
        paragraphs: [
          "优先选择微风网络、隐形人、浪网 WaveNet 或暮光网络等支持 VLESS/Trojan 协议的美国、新加坡或日本节点，避免频繁变更出口地区造成编程会话中断。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么 AI 桌面 App 必须开 TUN 模式", path: "blog/why-ai-apps-need-tun-mode/index.html" },
      { label: "教程：Windows 安装服务模式与 TUN 开启", path: "guides/windows-tun-service/index.html" }
    ],
    sources: ["AI 编程 IDE 代理网络排障参考"]
  },
  {
    slug: "academic-trade-email-stability",
    category: "AI 与办公",
    title: "科研与外贸邮件办公场景对机场稳定性的核心要求 | 一毛机场",
    desc: "针对外贸跟单、Gmail/Outlook 企业邮箱同步与国际学术数据库检索用户，说明断流、IP 频繁跳变可能带来的安全验证麻烦。",
    h1: "外贸与科研办公怎么选机场：稳定不跳 IP 远比跑分重要",
    kw: "外贸梯子推荐 科研用什么机场 Gmail防风控",
    summary:
      "外贸和学术用户每月的总流量往往不到 50GB，但极其依赖 Gmail、Google Scholar 与海外后台系统不出现异地登录警告。选择固定地区与专线架构是关键。",
    sections: [
      {
        heading: "一、为什么频繁切换国家容易触发邮箱二次验证",
        paragraphs: [
          "早上用香港 IP 收发邮件，中午变成美国，晚上又变日本，邮箱安全算法极易判定账号异常并强制弹出手机短信验证。外贸场景建议在策略组固定使用单个稳定国家节点。"
        ]
      },
      {
        heading: "二、合理预算档位参考",
        paragraphs: [
          "流量需求不大时，无忧（¥19/100GB IPLC）、灵动云（¥20/100GB）或暮光网络（¥20/120GB）配合 Fly/飞V 不限时备份包已非常从容。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：主备双机场容灾方案", path: "blog/primary-backup-dual-airport/index.html" },
      { label: "推荐专题：稳定优先方案评估", path: "recommend/stable/index.html" }
    ],
    sources: ["海外邮箱异常登录风控机制常规提示"]
  },
  {
    slug: "avoid-switching-country-for-accounts",
    category: "AI 与办公",
    title: "海外账号注册与养号期间切忌频繁切换节点国家的风控逻辑 | 一毛机场",
    desc: "解释注册 Google、Apple ID、X（Twitter）或 AI 账号时为什么不要开着“自动测速跳节点”，给出账号绑定与节点固定建议。",
    h1: "注册与日常登录海外账号：为什么切忌频繁切换节点国家",
    kw: "海外账号防风控 不要用自动选节点 养号节点固定",
    summary:
      "大型互联网平台普遍将“短时间跨国 IP 跳跃”列为高危盗号特征。使用任何海外核心账号时，都应从“自动选择”改为“手动指定固定地区”。",
    sections: [
      {
        heading: "一、客户端里的 Auto 分组隐患",
        paragraphs: [
          "很多订阅模板默认把 `Proxy` 组设成了每隔 300 秒自动测速切换的 `url-test`。只要香港某节点延迟高了 5 毫秒，你的出口可能瞬间跳转到新加坡或台湾，从而触发新注册账号的风控审核。"
        ]
      },
      {
        heading: "二、正确做法：常用平台固定国家",
        paragraphs: [
          "在代理策略组里新建或改用手动选定组（Select），主力使用哪一国服务就长期稳稳停在该地区节点上。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：用 ChatGPT 与 Claude 选机场要点", path: "blog/ai-chatgpt-claude-airport-tips/index.html" },
      { label: "文章：看懂机场落地原生 IP 与广播 IP", path: "blog/landing-ip-native-vs-broadcast/index.html" }
    ],
    sources: ["现代互联网反欺诈与会话地理一致性检测原理"]
  },
  {
    slug: "team-5-to-8-devices-isolation",
    category: "AI 与办公",
    title: "工作室与小团队 5–8 台设备共用机场方案的合规与隔离建议 | 一毛机场",
    desc: "针对个人多端或小型办公环境下 5–8 台设备同时在线需求，说明设备并发选型及订阅权限管理注意点。",
    h1: "5–8 台设备同时在线怎么管：合规并发与流量分配建议",
    kw: "团队机场推荐 8台设备同时在线 多设备共享注意",
    summary:
      "当需要同时连接多台电脑与移动终端时，切勿购买仅限 3–4 台设备的入门包强行超额连接。可直接选择明确支持 5–8 台设备的套餐，并严禁把订阅转发给外部人员。",
    sections: [
      {
        heading: "一、可选高并发档位参考",
        paragraphs: [
          "在本站收录的 14 个品牌中，隐形人主力版（¥48/350GB）与浪网 WaveNet 旗舰版（¥58/360GB）公开标称支持最多 8 台设备；微风网络进阶版、暮光进阶版、飞猫畅享版、无忧进阶版、灵猫旗舰版、闪跃进阶版、跨界旗舰版、梯子云海量版与全球云海量版均支持 6 台设备。"
        ]
      },
      {
        heading: "二、统一局域网出口减少并发占用",
        paragraphs: [
          "在同一办公室内，可以通过桌面端“允许局域网连接”或软路由 OpenClash 让多台终端共用同一个公网接入点，降低触发设备超限的概率。"
        ]
      }
    ],
    relatedLinks: [
      { label: "专题：5–8 台多设备同时在线选哪家", path: "blog/multi-device-5-to-8-airports/index.html" },
      { label: "教程：局域网共享让多设备共用节点", path: "guides/router-lan-sharing/index.html" }
    ],
    sources: ["14 家收录品牌高阶套餐设备数参数整理"]
  },

  // ==================== Cluster 5: 流媒体与内容消费 (10 篇) ====================
  {
    slug: "4k-youtube-netflix-traffic-consumption",
    category: "流媒体与影音",
    title: "看 YouTube 4K 和 Netflix 每小时大概要消耗多少机场流量 | 一毛机场",
    desc: "给出 720P、1080P、1080P 60fps 与 4K HDR 流媒体每小时实际流量消耗估算表，帮你反推每月需要购买 150GB 还是 500GB 套餐。",
    h1: "看 YouTube 和 Netflix 一小时消耗多少流量？各画质实算表",
    kw: "看4K视频消耗多少流量 YouTube流量消耗 Netflix流量",
    summary:
      "画质从 1080P 升到 4K 后流量消耗不是翻倍而是暴涨 3–5 倍。按每天看 1 小时 4K 视频算，一个月光视频就会吃掉 150GB–210GB 流量。",
    sections: [
      {
        heading: "一、不同清晰度每小时参考消耗",
        paragraphs: ["基于主流视频平台动态码率编码估算（按 1x 倍率节点计算）："],
        bullets: [
          "720P 高清：约 0.9 GB – 1.5 GB / 小时",
          "1080P 全高清：约 2.0 GB – 3.5 GB / 小时",
          "4K 超清（2160P）：约 5.5 GB – 8.0 GB / 小时"
        ]
      },
      {
        heading: "二、看视频党该如何选配流量档位",
        paragraphs: [
          "如果手机屏幕为主其实 1080P 已足够清晰，120GB–150GB 月付套餐完全应付；如果常在大屏显示器或电视盒子上看 4K，建议优先看微风网络入门/进阶（200GB/500GB）、飞猫畅享（350GB）、梯子云或闪跃进阶（360GB）。"
        ]
      }
    ],
    relatedLinks: [
      { label: "专题：300GB–500GB 大流量套餐横向对比", path: "blog/large-traffic-300gb-500gb-airports/index.html" },
      { label: "推荐专题：流媒体评估说明", path: "recommend/streaming/index.html" }
    ],
    sources: ["Netflix 与 YouTube 官方帮助中心带宽及流量估算说明"]
  },
  {
    slug: "netflix-originals-vs-full-unlock",
    category: "流媒体与影音",
    title: "什么是 Netflix 自制剧解锁与非自制剧解锁：为什么只能看一半 | 一毛机场",
    desc: "解析为什么连上机场后能打开 Netflix 首页、能看《怪奇物语》等自制剧，却搜不到第三方版权电影与日韩热播剧。",
    h1: "为什么 Netflix 只能看自制剧？全解锁与自制剧限制原理解析",
    kw: "Netflix自制剧解锁 奈飞搜不到非自制剧 流媒体解锁原理",
    summary:
      "当 Netflix 识别到访问 IP 来自已知的数据中心机房（IDC）或代理出口时，不会直接封死网页，而是隐藏掉所有第三方采购版权片库，仅保留 Netflix 自家投资出品的 Originals 内容。",
    sections: [
      {
        heading: "一、自制剧 IP 与全解锁 IP 的现象差异",
        paragraphs: [
          "自制剧模式下，你仍然能正常登录并看自制剧，但搜索《绝命毒师》或当地授权动漫时完全找不到结果；全解锁（非自制剧）状态下则能完整显示该国家片库。"
        ]
      },
      {
        heading: "二、为什么没有任何服务能担保 100% 永久全解",
        paragraphs: [
          "流媒体厂商的风控 IP 库每周都在更新，某台原本全解锁的落地机可能下周就被标记。建议挑选多地区备选丰富的品牌，并结合月付亲自确认当前片库状态。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：DNS 解锁流媒体原理与局限", path: "blog/dns-unlock-streaming-explained/index.html" },
      { label: "文章：原生 IP、广播 IP 与双 ISP 区别", path: "blog/landing-ip-native-vs-broadcast/index.html" }
    ],
    sources: ["Netflix 代理检测机制与版权区服限制公开说明"]
  },
  {
    slug: "disney-hbo-spotify-region-requirements",
    category: "流媒体与影音",
    title: "Disney+、HBO Max 与 Spotify 对代理地区和 IP 纯净度的不同要求 | 一毛机场",
    desc: "对比三大海外音视频平台在地区开放清单、IP 检测严格度以及跨区账号漫游限制上的区别。",
    h1: "Disney+、HBO Max 与 Spotify 对节点地区的要求差异",
    kw: "Disney+节点地区 HBO Max解锁 Spotify代理限制",
    summary:
      "与全球广覆盖的 YouTube 不同，Disney+ 和 HBO Max 仅在特定授权国家上线，且 HBO Max（Max）与 Disney+ 对数据中心 IP 的拦截往往比 Netflix 更敏感。",
    sections: [
      {
        heading: "一、三家平台各自注意点",
        paragraphs: ["使用前请先核对目标平台官方开放国家："],
        bullets: [
          "Disney+：香港、台湾、日本、新加坡、美国等地区均已上线，不同区服字幕与片源略有区别。",
          "HBO Max（Max）：重点覆盖美国、部分拉美与欧洲国家，使用亚洲常规节点通常无法直接播放。",
          "Spotify：免费版用户若连续超过 14 天在非账号归属国 IP 下登录会强制要求改区；付费家庭组或个人版则对节点地区限制宽松很多。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么美国节点依然提示地区不可用", path: "blog/us-node-region-unavailable-fix/index.html" },
      { label: "推荐专题：流媒体大流量方案", path: "recommend/streaming/index.html" }
    ],
    sources: ["Disney+ / Max / Spotify 公开区域可用性文档"]
  },
  {
    slug: "bilibili-hk-tw-anime-routing",
    category: "流媒体与影音",
    title: "Bilibili 港澳台与动画疯怎么通过规则分流自动匹配香港/台湾节点 | 一毛机场",
    desc: "讲解如何配置规则策略组，让 B 站国内版直连不耗流量，而 B 站港澳台番剧与巴哈姆特动画疯自动走香港或台湾节点。",
    h1: "B 站港澳台与巴哈姆特动画疯自动分流设置思路",
    kw: "B站港澳台节点分流 动画疯台湾节点 Clash策略组",
    summary:
      "不必为了看港台限定番剧而把整个系统切到香港节点。利用 Clash 策略组中的 `Bahamut` 与 `Bilibili` 分组，可实现国内日常秒开、限定内容自动走港台节点。",
    sections: [
      {
        heading: "一、常见策略组对应关系",
        paragraphs: [
          "在包含主流规则集的订阅中，展开代理面板找到 `Bilibili` 策略组可单独选“香港节点”或“国内直连”；找到 `Bahamut` 策略组则必须指派“台湾节点”。"
        ]
      },
      {
        heading: "二、未见独立分组怎么补充",
        paragraphs: [
          "如果当前订阅里没有单独拆分出来，可通过 Clash Verge Rev 全局覆写把 `gamer.com.tw` 等动画疯域名单独指向台湾策略组。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：Clash 全局覆写自定义分流规则", path: "guides/clash-mixin-override/index.html" },
      { label: "文章：飞V 等低价方案如何看港台基础影音", path: "blog/feiv-and-feimaoyun-entry-compare/index.html" }
    ],
    sources: ["常见开源分流规则集策略组命名规范"]
  },
  {
    slug: "tiktok-viewing-vs-operation-nodes",
    category: "流媒体与影音",
    title: "TikTok 日常刷视频与账号运营对节点出口及客户端设置的差异 | 一毛机场",
    desc: "区分普通看海外短视频与正式运营 TikTok 账号（尤其是直播或带货）在 SIM 卡检测、IP 纯净度与分流规则上的完全不同要求。",
    h1: "TikTok 看视频 vs 运营起号：节点需求与常见误区对比",
    kw: "TikTok用什么机场节点 TikTok零播放原因 刷TikTok分流",
    summary:
      "仅仅是日常刷 TikTok 视频，只需关闭手机定位/拔卡或使用匹配规则的日本/美国/新加坡节点即可；但如果是做商业运营起号，公共多人共享机场 IP 往往难以避免限流风险。",
    sections: [
      {
        heading: "一、日常娱乐观看常见打不开的原因",
        paragraphs: [
          "TikTok 不仅看 IP，还会读取手机 SIM 卡运营商信息（MCC/MNC）与系统语言时区，并且部分分流规则把 `tiktokv.com` 等 API 域名漏在了直连里，导致打开无限黑屏加载。"
        ]
      },
      {
        heading: "二、商业运营与带货边界提醒",
        paragraphs: [
          "商业起号、直播或 TikTok Shop 对环境隔离与独享原生 IP 要求极高，不建议使用常规共享机场替代专业商业网络环境。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：跨境电商与社媒运营环境风控提示", path: "blog/cross-border-ecommerce-ip-warning/index.html" },
      { label: "品牌资料：微风网络 Breezenet 覆盖地区", path: "airport/breezenet/index.html" }
    ],
    sources: ["TikTok 区域客户端检测机制公开分析"]
  },
  {
    slug: "us-node-region-unavailable-fix",
    category: "流媒体与影音",
    title: "为什么明明连上了美国节点却依然提示“所在地区不可用” | 一毛机场",
    desc: "剖析五大常见故障：DNS 泄露、WebRTC 暴露、浏览器的定位缓存以及广播 IP 误判，提供一步步对照排查法。",
    h1: "连了海外节点还提示“当前地区不可用”？五大原因排查",
    kw: "连了VPN还是地区不可用 IP位置不对 广播IP识别错误",
    summary:
      "连上节点却仍被网站识别成国内或别的国家，通常是分流漏网（规则把检测域名放进了直连）、浏览器残留缓存，或者该落地 IP 属于跨区广播 IP。",
    sections: [
      {
        heading: "一、自查四步骤",
        paragraphs: ["按顺序核对一般能很快找出原因："],
        bullets: [
          "1. 访问 IP 查询站确认当前网页显示的真实出口国家是不是你选中的节点。",
          "2. 检查是不是只有某个 App 报错：桌面 App 常因未开 TUN 模式直接走了本地直连。",
          "3. 尝试浏览器无痕模式，排除此前直连状态写入的地区 Cookie 缓存。",
          "4. 若 IP 查询归属地与节点名不符（比如名字写美国但 IP 数据库标成其他区域），切换同机场其他同国节点测试。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：原生 IP、广播 IP 与双 ISP 区别", path: "blog/landing-ip-native-vs-broadcast/index.html" },
      { label: "文章：什么是 WebRTC 泄露", path: "blog/webrtc-ip-leak-explained/index.html" }
    ],
    sources: ["GeoIP 数据库更新滞后与浏览器位置缓存排查经验"]
  },
  {
    slug: "tv-box-streaming-proxy-guide",
    category: "流媒体与影音",
    title: "电视盒子（Apple TV / Android TV）使用机场节点看流媒体的接入方式 | 一毛机场",
    desc: "对比让电视端接入代理的三种现实方案：软路由透明代理、Apple TV 原生客户端（Stash/Shadowrocket）以及电脑局域网共享。",
    h1: "Apple TV 与安卓电视盒子怎么连接机场看 4K 视频",
    kw: "Apple TV梯子设置 安卓电视装Clash 电视盒子代理",
    summary:
      "大屏电视接入代理最省心的体验排行是：OpenWrt 软路由全屋自动分流 > Apple TV 安装 Stash/Shadowrocket > 临时通过电脑开启“允许局域网连接”。",
    sections: [
      {
        heading: "一、三种方式各自成本与优缺点",
        paragraphs: ["根据自己家里现有硬件挑选最经济的方式："],
        bullets: [
          "Apple TV tvOS 17+：已原生支持安装 Stash、Shadowrocket 或 Surge，直接扫码导入机场订阅即可。",
          "Android TV 盒子：可安装兼容遥控器界面的 Clash Meta / FlClash Android 版，但操作不如触屏方便。",
          "软路由 / 电脑局域网共享：电视端完全不装任何软件，只管看视频，适合长辈同住家庭。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：电脑开启局域网连接给电视盒子用", path: "guides/router-lan-sharing/index.html" },
      { label: "教程：OpenWrt OpenClash 基础部署", path: "guides/openwrt-openclash/index.html" }
    ],
    sources: ["Apple tvOS VPNExtension 与软路由透明代理实践"]
  },
  {
    slug: "dns-unlock-streaming-explained",
    category: "流媒体与影音",
    title: "DNS 解锁流媒体的原理是什么：为什么有时会出现缓冲卡顿 | 一毛机场",
    desc: "解释为什么便宜机场也能宣传解锁多地区流媒体——通过上游 DNS 劫持转发技术实现，以及这种方式带来的跨区延迟代价。",
    h1: "揭秘“DNS 解锁流媒体”：低成本解锁背后的传输代价",
    kw: "DNS解锁流媒体原理 流媒体卡顿原因 解锁机中转",
    summary:
      "为了节省购买昂贵原生住宅 IP 的成本，不少节点会把你的海外流媒体请求通过特定 DNS 转发至另一台专门负责解锁的远端服务器，多跳绕行有时会带来起播缓冲。",
    sections: [
      {
        heading: "一、DNS 解锁怎么工作",
        paragraphs: [
          "当你访问视频域名时，落地机上的定制 DNS 把域名解析到另一台拥有干净 IP 的“解锁机”，通过 SNI Proxy 把你的视频流接力转出去。这样做能让香港节点看起来像在美国或新加坡观看当地片源。"
        ]
      },
      {
        heading: "二、为什么有时会遇到慢或突然失效",
        paragraphs: [
          "数据包多跑了一段从落地机到解锁机的距离，且所有节点用户挤在少数解锁机上，高峰期就可能缓冲，而且解锁机一旦被平台封禁，同一批节点会集体回落成自制剧。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：什么是 Netflix 自制剧与非自制剧解锁", path: "blog/netflix-originals-vs-full-unlock/index.html" },
      { label: "推荐专题：流媒体评估与局限说明", path: "recommend/streaming/index.html" }
    ],
    sources: ["SNI Proxy 与流媒体分流 DNS 常见实现方式"]
  },
  {
    slug: "mobile-streaming-rule-leak-check",
    category: "流媒体与影音",
    title: "手机看海外视频开了规则模式却还在走错节点或漏流量怎么查 | 一毛机场",
    desc: "教你在移动端查看代理客户端“请求连接记录（Connections / Logs）”，一眼看清到底命中了哪条分流规则、消耗了哪组流量。",
    h1: "手机看视频怎么确认没跑偏节点：学会看客户端连接日志",
    kw: "Clash连接日志查看 手机梯子分流检查 流量偷跑排查",
    summary:
      "不要凭感觉猜分流生没生效。打开 Clash Meta、Stash 或 Shadowrocket 的“连接/日志”页面，就能实时看到每一个域名究竟走了 DIRECT（直连）还是香港/美国节点。",
    sections: [
      {
        heading: "一、三步验证规则分流健康度",
        paragraphs: [
          "1. 打开国内视频 App 刷几秒，去代理软件连接记录里看域名后面是不是标着 `DIRECT`；2. 打开 YouTube 或海外网页，看后面是不是指向你的节点分组；3. 如果发现国内大流量软件走了 `MATCH / Proxy`，说明你的规则集太旧需要更新或切换更完善的绕过规则。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么国内网站绝对不能走代理节点", path: "blog/why-domestic-sites-need-direct/index.html" },
      { label: "文章：GeoIP 与 GeoSite 数据库更新重要性", path: "blog/geoip-geosite-rules-explained/index.html" }
    ],
    sources: ["Mihomo / Shadowrocket 实时连接日志排查说明"]
  },
  {
    slug: "large-traffic-300gb-500gb-airports",
    category: "流媒体与影音",
    title: "重度影音用户 300GB–500GB 大流量机场套餐横向对比 | 一毛机场",
    desc: "汇总微风网络进阶版、飞猫云畅享版、梯子云海量版、闪跃进阶版、隐形人主力版与浪网旗舰版等 300GB 以上大流量套餐价格与带宽对照。",
    h1: "300GB–500GB 大流量机场套餐对比：影音下载重度用户参考",
    kw: "大流量机场推荐 500GB机场套餐 300GB以上机场",
    summary:
      "如果每月稳定需要 300GB 到 500GB 流量，切忌买基础小包频繁加购重置，直接对比高阶大流量档位往往每 GB 成本反而更低。",
    sections: [
      {
        heading: "一、收录品牌大流量高阶档位汇总",
        paragraphs: ["按公开参数整理的 300GB 及以上月付套餐对比："],
        bullets: [
          "微风网络进阶版：¥18/月 · 500 GB（约 ¥0.036/GB，1000 Mbps，6 台设备）",
          "飞猫云畅享月付版：¥16/月 · 350 GB（约 ¥0.046/GB，800 Mbps，6 台设备）",
          "全球云中转海量版：¥38/月 · 300 GB（约 ¥0.127/GB，800 Mbps，6 台设备）",
          "暮光网络海量进阶月付：¥38/月 · 300 GB（约 ¥0.127/GB，800 Mbps，6 台设备）",
          "跨界全专线旗舰版：¥42/月 · 320 GB（约 ¥0.131/GB，1000 Mbps，6 台设备）",
          "闪跃进阶版：¥46/月 · 360 GB（约 ¥0.128/GB，1000 Mbps，6 台设备）",
          "隐形人主力版 / 灵猫旗舰版 / 梯子云海量版：¥48/月 · 350 GB（约 ¥0.137/GB，1000 Mbps）"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：性价比每 GB 单价排行榜", path: "ranking/value/index.html" },
      { label: "工具：打开横向对比工具并排对照", path: "compare/index.html" }
    ],
    sources: ["14 家收录品牌进阶与旗舰档位公开价格统计"]
  },

  // ==================== Cluster 6: 14 家收录品牌场景化选型专题 (16 篇) ====================
  {
    slug: "breezenet-plans-breakdown",
    category: "品牌专题对比",
    title: "微风网络 Breezenet 套餐拆解：¥8/200GB 与 ¥18/500GB 分别适合谁 | 一毛机场",
    desc: "深入对比微风网络两档套餐的每 GB 成本、标称端口带宽（500M vs 1000M）、设备并发与优惠码 weifeng90 使用思路。",
    h1: "微风网络 Breezenet 套餐拆解：入门版与进阶版怎么选",
    kw: "微风网络评测 Breezenet套餐 微风机场价格",
    summary:
      "微风网络两档均为标准月付且单 GB 成本极低：入门版 ¥8/200GB（¥0.040/GB）适合个人日常主力；进阶版 ¥18/500GB（¥0.036/GB）则把设备数提升至 6 台且开放千兆端口。",
    sections: [
      {
        heading: "一、两档规格对照",
        paragraphs: [
          "入门版提供 200GB 流量、4 台设备并发和 500 Mbps 标称端口；进阶版在每月仅多花 10 元的前提下流量翻 2.5 倍达到 500GB、支持 6 台设备并支持 1000 Mbps 端口。",
          "两档均支持 VLESS、Shadowsocks 与 Trojan 协议，覆盖港、台、日、新、美、英 6 大常用地区，结账可尝试参考优惠码 `weifeng90`。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：微风网络 Breezenet 完整资料", path: "airport/breezenet/index.html" },
      { label: "独立评测：微风网络深度评测", path: "review/breezenet/index.html" }
    ],
    sources: ["微风网络 Breezenet 公开套餐信息"]
  },
  {
    slug: "feiv-and-feimaoyun-entry-compare",
    category: "品牌专题对比",
    title: "飞V 与飞猫云入门低价方案对比：标准月付、年付折算与不限时包怎么选 | 一毛机场",
    desc: "对比两款主打低门槛入门的代表品牌：飞V（¥4.9/月起及 ¥29 不限时包）与飞猫云（年付折算 ¥7/月起及 ¥16/350GB 月付）。",
    h1: "飞V vs 飞猫云低价方案对比：谁更适合做你的第一家机场",
    kw: "飞V对比飞猫云 便宜入门机场 不限时流量包",
    summary:
      "若不想一次性付年费、只想花不到 5 元试水或买永久不限时备用包，选飞V；若每月需要 150GB–350GB 大流量且偏爱 IEPL/IPLC 混合中转架构，选飞猫云更合适。",
    sections: [
      {
        heading: "一、价格与流量结构差异",
        paragraphs: [
          "飞V 的轻量入门版真正做到标准月付 ¥4.9/100GB，并且有市面上少见的 ¥29/200GB 不限时流量包；飞猫云虽然标注“约 ¥7/月起”，但该价格是年付折算（¥84/年），单买月付则需 ¥16/月起（直接给到 350GB 超大配额，支持优惠码 `flycat888`）。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：飞V 详情与直达", path: "airport/feiv/index.html" },
      { label: "品牌档案：飞猫云详情与直达", path: "airport/feimaoyun/index.html" }
    ],
    sources: ["飞V 与飞猫云公开档位对照"]
  },
  {
    slug: "firefly-vs-lingdongcloud-light-use",
    category: "品牌专题对比",
    title: "萤火虫（Firefly）与灵动云轻量套餐对比：60GB–160GB 日常办公评估 | 一毛机场",
    desc: "比较萤火虫（Firefly）与灵动云在轻量级、中等月付预算下的协议差异（VLESS vs Trojan）、设备数与流量单价。",
    h1: "萤火虫（Firefly）与灵动云对比：轻量办公用户怎么选",
    kw: "萤火虫Firefly评测 灵动云机场对比 轻量梯子",
    summary:
      "萤火虫支持 VLESS/Trojan 且标准月付 ¥16 给 160GB（年付折算约 ¥8/60GB，优惠码 `firefly`）；灵动云则是简单直观的 ¥20/100GB（Trojan/SS），适合不爱折腾促销规则的用户。",
    sections: [
      {
        heading: "一、标准月付性价比核算",
        paragraphs: [
          "如果都按无绑定单月付费来看，萤火虫标准月付 ¥16/160GB 折合 ¥0.100/GB 且支持 5 台设备；灵动云基础版 ¥20/100GB 折合 ¥0.200/GB（4 台设备），其畅享月付版则为 ¥36/260GB。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：萤火虫（Firefly）", path: "airport/firefly/index.html" },
      { label: "品牌档案：灵动云", path: "airport/lingdongcloud/index.html" }
    ],
    sources: ["萤火虫与灵动云公开套餐参数"]
  },
  {
    slug: "wuyou-vs-muguang-20-cny-tier",
    category: "品牌专题对比",
    title: "无忧与暮光网络 20 元档对比：IPLC 专线与 VLESS 专线节点差异在哪 | 一毛机场",
    desc: "针对月预算 20 元左右的主力档位，横向拆解无忧（¥19/100GB IPLC）与暮光网络（¥20/120GB VLESS 专线）的核心参数。",
    h1: "20 元档专线入门：无忧（¥19）与暮光网络（¥20）对比分析",
    kw: "无忧机场评测 暮光网络评测 20元专线机场",
    summary:
      "两者定价几乎一致：无忧主打 IPLC 专线与优惠码 `wuyou666`（¥19/100GB）；暮光网络主打 VLESS 协议与多出 20GB 的流量及德国欧洲节点（¥20/120GB）。",
    sections: [
      {
        heading: "一、按协议与地区需求二选一",
        paragraphs: [
          "如果你习惯使用 Shadowsocks / V2Ray 协议、重点追求 IPLC 门槛且看重优惠码，可先试无忧基础版；如果需要 VLESS 现代协议或者要用到德国节点，暮光网络更对口。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：无忧", path: "airport/wuyou/index.html" },
      { label: "品牌档案：暮光网络", path: "airport/muguang/index.html" }
    ],
    sources: ["无忧与暮光网络公开参数整理"]
  },
  {
    slug: "yinxingren-flashleap-lingmao-iplc-compare",
    category: "品牌专题对比",
    title: "隐形人、闪跃 FlashLeap 与灵猫对比：24–25 元 IEPL/IPLC 纯专线怎么选 | 一毛机场",
    desc: "聚焦 24–25 元档三位纯专线主力选手：隐形人（¥24/144GB）、闪跃 FlashLeap（¥24/150GB）与灵猫（¥25/150GB），分析协议、设备数与地区差别。",
    h1: "三大纯专线品牌对比：隐形人 vs 闪跃 FlashLeap vs 灵猫",
    kw: "隐形人机场评测 闪跃FlashLeap 灵猫机场 IEPL对比",
    summary:
      "三款均定位在 ¥24–¥25/月纯专线区间且月流量均在 144GB–150GB：隐形人胜在支持 Hysteria2 协议且起步即给 5 台设备（优惠码 `yxr888`）；闪跃与灵猫则各自在 150GB 流量及英国地区上有特色。",
    sections: [
      {
        heading: "一、核心指标横评",
        paragraphs: ["三家每 GB 核算都在 ¥0.160–¥0.167/GB 之间，差异主要在细节配置："],
        bullets: [
          "隐形人（¥24/144GB）：唯一同时支持 Shadowsocks + Trojan + Hysteria2，设备支持 5–8 台，覆盖英、韩等 7 大地区。",
          "闪跃 FlashLeap（¥24/150GB）：IPLC 纯专线定位，单 GB ¥0.160/GB，支持优惠码 `shanyue`。",
          "灵猫（¥25/150GB）：IPLC 专线覆盖港台日新美英 6 地区，旗舰版 ¥48 给到 350GB。"
        ]
      }
    ],
    relatedLinks: [
      { label: "独立评测：隐形人深度评测", path: "review/yinxingren/index.html" },
      { label: "独立评测：闪跃 FlashLeap 深度评测", path: "review/flashleap/index.html" },
      { label: "独立评测：灵猫深度评测", path: "review/lingmao/index.html" }
    ],
    sources: ["隐形人、闪跃与灵猫公开套餐参数"]
  },
  {
    slug: "kuajiecloud-vs-quanqiuyun-compare",
    category: "品牌专题对比",
    title: "跨界与全球云对比：120GB/¥20 全专线与中转优化档位参数对照 | 一毛机场",
    desc: "同样是 ¥20/月起、120GB 月流量、4–6 台设备并发，拆解跨界（全专线架构 SS/Trojan）与全球云（中转优化 VLESS/Trojan）的区别。",
    h1: "同价同流量怎么选：跨界（¥20/120GB）vs 全球云（¥20/120GB）",
    kw: "跨界机场评测 全球云机场评测 20元120GB对比",
    summary:
      "两家基础版与高阶版几乎同价同量（基础 ¥20/120GB、高阶 ¥38–¥42/300–320GB）。跨界主打全专线架构且含英国节点；全球云则侧重 VLESS/Trojan 双协议且带优惠码 `tt88`。",
    sections: [
      {
        heading: "一、根据协议偏好与欧洲需求决策",
        paragraphs: [
          "偏好全专线定位、或者需要使用英国节点的，看跨界全专线版；更看重 VLESS 现代协议或想用优惠码 `tt88` 尝试的，可选全球云。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：跨界", path: "airport/kuajiecloud/index.html" },
      { label: "品牌档案：全球云", path: "airport/quanqiuyun/index.html" }
    ],
    sources: ["跨界与全球云公开参数对比"]
  },
  {
    slug: "laddercloud-vs-wavenet-high-tier",
    category: "品牌专题对比",
    title: "梯子云 LadderCloud 与浪网 WaveNet 高阶方案评估：大流量与多设备比较 | 一毛机场",
    desc: "分析 25–30 元以上定位的梯子云 LadderCloud 与浪网 WaveNet：一个偏重最高 500GB 弹性流量，一个偏重自研优化与 5–8 台设备及德国/英国节点。",
    h1: "进阶高阶对比：梯子云 LadderCloud vs 浪网 WaveNet",
    kw: "梯子云LadderCloud评测 浪网WaveNet评测 高端机场比较",
    summary:
      "两家均属于中高端价位段：梯子云起步 ¥25/125GB 且系列最高可达 500GB 弹性大流量；浪网 WaveNet 起步 ¥30/150GB，特色在于提供自研优化客户端、5–8 台设备支持及英德双欧洲地区。",
    sections: [
      {
        heading: "一、谁更适合你",
        paragraphs: [
          "如果你有长期大文件下载或超高流量消费，梯子云的 350GB–500GB 弹性档位空间更大；如果你是跨多台设备的专业办公人群或懒得折腾第三方客户端，浪网 WaveNet（5–8 台设备 + VLESS/Trojan）更契合。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：梯子云 LadderCloud", path: "airport/laddercloud/index.html" },
      { label: "品牌档案：浪网 WaveNet", path: "airport/wavenet/index.html" }
    ],
    sources: ["梯子云与浪网公开套餐信息"]
  },
  {
    slug: "under-10-cny-airports-roundup",
    category: "品牌专题对比",
    title: "10 元以下低预算机场盘点：微风网络、飞V、飞猫云与萤火虫横向对比 | 一毛机场",
    desc: "把收录名单中起步标注 10 元以下的四款品牌集中放在一起对比，拆穿“年付折算 vs 标准月付”并核算每 GB 真实单价。",
    h1: "10 元以内机场盘点：4 款低门槛方案真实单价与限制对比",
    kw: "10元以下机场 便宜梯子盘点 低价机场对比",
    summary:
      "真正按单月付低于 10 元的是飞V（¥4.9/100GB）与微风网络（¥8/200GB）；飞猫云（约 ¥7/月）与萤火虫（约 ¥8/月）的 10 元以下价格均属于年付折算档，单买月付皆为 ¥16 起。",
    sections: [
      {
        heading: "一、四款低价方案核心对比清单",
        paragraphs: ["按实际月支付门槛和流量整理："],
        bullets: [
          "微风网络 Breezenet：标准月付 ¥8/月 · 200GB（¥0.040/GB，IEPL/IPLC + VLESS，4 台设备）",
          "飞V：标准月付 ¥4.9/月 · 100GB（¥0.049/GB，Trojan/V2Ray，3 台设备）",
          "飞猫云：年付折算约 ¥7/月（¥84/年 · 150GB/月）；标准月付 ¥16/月 · 350GB",
          "萤火虫（Firefly）：年付折算约 ¥8/月（¥96/年 · 60GB/月）；标准月付 ¥16/月 · 160GB"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：低预算方案排行榜", path: "ranking/budget/index.html" },
      { label: "推荐专题：性价比与低预算选购", path: "recommend/budget/index.html" }
    ],
    sources: ["4 家 10 元以下档位公开价格汇总"]
  },
  {
    slug: "20-cny-tier-airports-roundup",
    category: "品牌专题对比",
    title: "20 元主力价位机场盘点：暮光、跨界、灵动云、全球云与无忧参数对比 | 一毛机场",
    desc: "对比中国机场消费最密集的 ¥19–¥20 档位五款品牌，看清谁给专线、谁支持 VLESS 以及谁带优惠码。",
    h1: "20 元主力档机场横评：5 大热门品牌逐项对比",
    kw: "20元机场推荐 主力机场对比 无忧 暮光 跨界 全球云 灵动云",
    summary:
      "在 ¥19–¥20 这个均衡价格带，5 款机场呈现出清晰的差异化：无忧主打 IPLC（¥19/100GB），跨界主打全专线（¥20/120GB），暮光与全球云均提供 VLESS（¥20/120GB），灵动云则主推 Trojan（¥20/100GB）。",
    sections: [
      {
        heading: "一、横向参数对比结论",
        paragraphs: [
          "5 家在基础版均支持 4 台设备并发（高阶版升至 6 台）：其中暮光网络额外支持德国节点，跨界覆盖英国节点，无忧带优惠码 `wuyou666`，全球云带优惠码 `tt88`。建议用横向对比工具把你最看重的 2–3 家拉到同屏细看。"
        ]
      }
    ],
    relatedLinks: [
      { label: "工具：打开横向对比工具对比这 5 家", path: "compare/index.html" },
      { label: "排行榜：综合推荐排行榜", path: "ranking/overall/index.html" }
    ],
    sources: ["5 家 19–20 元价位品牌参数对照"]
  },
  {
    slug: "24-to-30-cny-premium-tier-roundup",
    category: "品牌专题对比",
    title: "24–30 元专线价位盘点：隐形人、闪跃、灵猫、梯子云与浪网对比 | 一毛机场",
    desc: "对比 5 家定位在 ¥24–¥30/月的高规格专线与进阶品牌，比较设备并发、协议现代性与欧洲节点覆盖。",
    h1: "24–30 元进阶专线档对比：5 款高规格机场怎么挑",
    kw: "25元以上专线机场 隐形人 闪跃 灵猫 梯子云 浪网",
    summary:
      "预算放宽到每月 ¥24–¥30 后，流量普遍在 125GB–150GB 起步且多为纯专线架构。隐形人（支持 Hysteria2 及 5–8 台设备）与浪网（5–8 台设备 + 自研优化 + 英德节点）在多端与生态上最突出。",
    sections: [
      {
        heading: "一、按需求快速锁定目标",
        paragraphs: ["根据不同偏重筛选最省心："],
        bullets: [
          "想要 Hysteria2 协议 + 5–8 台设备：选隐形人（¥24/144GB，优惠码 `yxr888`）。",
          "偏好纯 IPLC 专线 + 150GB 标配：选闪跃 FlashLeap（¥24/150GB，`shanyue`）或灵猫（¥25/150GB）。",
          "后续需要扩容至 500GB 超大流量：看梯子云 LadderCloud（¥25/125GB 起）。",
          "需要英德双欧洲节点与自研客户端支持：看浪网 WaveNet（¥30/150GB）。"
        ]
      }
    ],
    relatedLinks: [
      { label: "推荐专题：高端专线方案评估", path: "recommend/premium/index.html" },
      { label: "排行榜：稳定性评估排行榜", path: "ranking/stable/index.html" }
    ],
    sources: ["5 家 24–30 元档机场公开参数对比"]
  },
  {
    slug: "multi-device-5-to-8-airports",
    category: "品牌专题对比",
    title: "5–8 台多设备同时在线选哪家：隐形人主力版与浪网 WaveNet 解析 | 一毛机场",
    desc: "面向拥有多部手机、两台以上电脑与平板的多终端个人或小型家庭，对比全站设备并发上限最高的两款品牌及多款 6 设备进阶方案。",
    h1: "多设备同时在线选哪家机场？5–8 台并发方案对比",
    kw: "多设备机场推荐 8台设备同时在线 家庭共用机场",
    summary:
      "大多数入门套餐只给 3–4 台设备名额，一旦手机+平板+公司电脑+家里电脑同时在线就会互踢。在 14 家机场中，隐形人与浪网 WaveNet 是少见明确标称支持 5–8 台设备的品牌。",
    sections: [
      {
        heading: "一、支持 5–8 台并发的公开配置",
        paragraphs: [
          "隐形人纯专线入门版（¥24/144GB）起步即支持 5 台设备，主力版（¥48/350GB）支持 8 台；浪网 WaveNet 自研优化版（¥30/150GB）起步同样支持 5 台，旗舰版（¥58/360GB）提升至 8 台。",
          "此外，微风进阶、暮光进阶、飞猫畅享、无忧进阶、灵猫旗舰、闪跃进阶、跨界旗舰、梯子云海量、灵动畅享与全球云海量版均可支持到 6 台设备。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：设备数限制与在线 IP 限制的区别", path: "blog/device-limit-vs-ip-limit/index.html" },
      { label: "品牌档案：浪网 WaveNet", path: "airport/wavenet/index.html" }
    ],
    sources: ["14 家机场设备并发参数统计"]
  },
  {
    slug: "unlimited-time-plan-worth-buying",
    category: "品牌专题对比",
    title: "不限时流量包值不值得买：以飞V ¥29/200GB 为例分析适用人群 | 一毛机场",
    desc: "剖析“永久有效不清零的不限时按量流量包”适合哪些低频应急场景，以及为什么高频看视频用户买不限时包反而容易亏。",
    h1: "机场不限时流量包划算吗？以飞V ¥29/200GB 为例算一笔账",
    kw: "不限时流量包机场 飞V不限时套餐 备用机场怎么买",
    summary:
      "不限时流量包的核心价值是“不过期”，专门解决一个月只用几 GB、或者主力机场维护时临时顶替的需求；如果你每个月都要用掉上百 GB，买标准月付（如 ¥8/200GB）显然更划算。",
    sections: [
      {
        heading: "一、两笔账看清适合与不适合人群",
        paragraphs: [
          "假设你一年只在出国差旅、查几次关键资料时用掉 40GB，买 ¥19–¥25 的月付一年要花 ¥228–¥300；而买一份飞V 不限时海量版（¥29 含 200GB）可以用好几个季度，综合成本极低。",
          "相反，如果你每天刷 YouTube 一个月耗光 200GB，同样 200GB 买月付只要 ¥8，不限时反而贵了三倍多。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌档案：飞V（含 ¥29/200GB 详情）", path: "airport/feiv/index.html" },
      { label: "文章：主备双机场容灾方案", path: "blog/primary-backup-dual-airport/index.html" }
    ],
    sources: ["飞V 不限时海量版参数与消费周期测算"]
  },
  {
    slug: "vless-hysteria2-airports-list",
    category: "品牌专题对比",
    title: "支持 Hysteria2 或 VLESS 现代协议的机场有哪些：协议覆盖清单汇总 | 一毛机场",
    desc: "一次梳理 14 家收录品牌中明确支持 VLESS 或 Hysteria2 协议的名单，方便使用 Mihomo / sing-box 客户端的用户按协议挑选。",
    h1: "哪些机场支持 VLESS 或 Hysteria2？14 家品牌协议清单",
    kw: "VLESS机场推荐 Hysteria2机场名单 现代协议机场",
    summary:
      "在 14 家收录机场中，明确支持 VLESS 协议的有微风网络、暮光网络、萤火虫、浪网 WaveNet 与全球云（共 5 家）；明确支持 Hysteria2 协议的有隐形人；其余品牌主要以 Trojan、Shadowsocks 与 V2Ray 为主。",
    sections: [
      {
        heading: "一、按协议快速筛选",
        paragraphs: ["选购前先确认手头的客户端是否已升级到新版内核："],
        bullets: [
          "支持 VLESS：微风网络 Breezenet、暮光网络、萤火虫（Firefly）、浪网 WaveNet、全球云。",
          "支持 Hysteria2：隐形人（同时支持 Shadowsocks 与 Trojan）。",
          "支持 Trojan：微风网络、飞猫云、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云、全球云。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：VLESS 与 Reality 协议科普", path: "blog/vless-reality-protocol-guide/index.html" },
      { label: "文章：Hysteria2 优缺点全解析", path: "blog/hysteria2-protocol-guide/index.html" }
    ],
    sources: ["14 家机场支持协议参数表"]
  },
  {
    slug: "europe-uk-de-nodes-airports",
    category: "品牌专题对比",
    title: "覆盖英国与德国等欧洲节点的机场盘点 | 一毛机场",
    desc: "很多入门机场只有港台日新美五大区，本文盘点收录品牌中明确提供英国或德国欧洲节点的 7 家服务商。",
    h1: "需要英国或德国节点怎么选？7 家覆盖欧洲节点机场汇总",
    kw: "英国节点机场 德国节点机场 欧洲梯子推荐",
    summary:
      "在 14 家机场中，常规都包含香港、台湾、日本、新加坡与美国五大地区；如果工作、学术或流媒体需要英国或德国出口，可以从以下 7 家品牌中筛选。",
    sections: [
      {
        heading: "一、公开标注欧洲节点覆盖的品牌",
        paragraphs: ["按覆盖国家整理如下："],
        bullets: [
          "同时覆盖英国与德国：浪网 WaveNet（港台日新美英德 7 区）。",
          "覆盖英国节点：微风网络 Breezenet、灵猫、跨界、隐形人、梯子云 LadderCloud。",
          "覆盖德国节点：暮光网络（港台日新美德 6 区）。"
        ]
      }
    ],
    relatedLinks: [
      { label: "工具：机场横向对比工具", path: "compare/index.html" },
      { label: "品牌档案：浪网 WaveNet", path: "airport/wavenet/index.html" }
    ],
    sources: ["14 家机场覆盖地区清单整理"]
  },
  {
    slug: "airports-with-coupons-summary",
    category: "品牌专题对比",
    title: "支持优惠码减免的机场盘点与结账核验注意事项 | 一毛机场",
    desc: "集中整理公开资料附带优惠码的 7 家机场（weifeng90、flycat888、wuyou666、shanyue、firefly、yxr888、tt88）及填写提示。",
    h1: "附带参考优惠码的 7 家机场汇总及结账提示",
    kw: "机场优惠码汇总 weifeng90 flycat888 yxr888",
    summary:
      "下单前顺手核对是否可用优惠码能省下首单或周期预算。务必在官网结算页点击验证按钮看到金额扣减后再付款，切勿轻信失效旧码。",
    sections: [
      {
        heading: "一、7 家附带优惠码品牌一览",
        paragraphs: ["以下优惠码源自对应参考资料，具体折扣比例与有效期以官网结账页实时结算为准："],
        bullets: [
          "微风网络 Breezenet：`weifeng90`",
          "飞猫云：`flycat888`",
          "无忧：`wuyou666`",
          "闪跃 FlashLeap：`shanyue`",
          "萤火虫（Firefly）：`firefly`",
          "隐形人：`yxr888`",
          "全球云：`tt88`"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：优惠码首次下单与续费注意事项", path: "blog/coupon-code-usage-tips/index.html" },
      { label: "排行榜：低预算便宜机场排行", path: "ranking/budget/index.html" }
    ],
    sources: ["7 家机场参考优惠码信息汇总"]
  },
  {
    slug: "annual-vs-monthly-true-cost-14-brands",
    category: "品牌专题对比",
    title: "14 家机场公开套餐单 GB 成本全景对比与性价比结论 | 一毛机场",
    desc: "汇总 14 家机场基础与进阶档位的每 GB 单价计算结果，帮你直观区分低价大流量中转与常规成本专线。",
    h1: "14 家机场每 GB 单价全景对比：谁的流量最划算",
    kw: "14家机场每GB单价 性价比机场核算 机场价格排行",
    summary:
      "按标准 1x 倍率折算，入门每 GB 单价普遍分布在 ¥0.036/GB 到 ¥0.200/GB 之间：低价中转与混线集中在 ¥0.04–¥0.10/GB，纯 IPLC/IEPL 专线集中在 ¥0.16–¥0.20/GB。",
    sections: [
      {
        heading: "一、两大价格区间各自代表价值",
        paragraphs: [
          "¥0.04–¥0.10/GB 区间（如微风网络 ¥0.036–¥0.040/GB、飞猫云 ¥0.046/GB、飞V ¥0.049/GB、萤火虫月付 ¥0.100/GB）适合看视频、日常浏览与追求低成本大流量的用户。",
          "¥0.16–¥0.20/GB 区间（如闪跃 ¥0.160/GB、隐形人/灵猫/暮光/跨界/全球云 ¥0.167/GB、无忧 ¥0.190/GB、梯子云/浪网/灵动云 ¥0.200/GB）则主要对应专线传输或特定架构定位。"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：性价比每 GB 成本排行榜", path: "ranking/value/index.html" },
      { label: "工具：横向对比工具", path: "compare/index.html" }
    ],
    sources: ["src/data/airports.ts 统一核算计算结果"]
  },

  // ==================== Cluster 7: 分流规则、DNS 与安全隐私实务 (15 篇) ====================
  {
    slug: "fakeip-vs-redir-host",
    category: "分流与安全",
    title: "Fake-IP 模式和 Redir-Host 模式有什么区别：新手该选哪一种 | 一毛机场",
    desc: "对比 Clash / Mihomo 中两种核心 DNS 增强模式 Fake-IP 与 Redir-Host 的工作机制、响应速度与局域网兼容性差异。",
    h1: "Fake-IP vs Redir-Host：原理区别与日常选择建议",
    kw: "Fake-IP和Redir-Host区别 Clash DNS模式选择",
    summary:
      "Fake-IP 通过在本地直接下发保留段虚拟 IP（198.18.x.x）省去远程真实 DNS 解析等待，网页打开响应极快，是目前桌面与软路由主流默认值；遇到少数奇葩内网软件冲突时再换回 Redir-Host。",
    sections: [
      {
        heading: "一、为什么 Fake-IP 感觉更快",
        paragraphs: [
          "传统模式要等本地拿到真实海外 IP 再建连接；Fake-IP 先骗过浏览器立即给一个假 IP 让请求进来，真正连哪个节点由代理核心在远端直接拿域名去解析，彻底消除了本地 DNS 污染和一次往返延时。"
        ]
      },
      {
        heading: "二、什么时候考虑 Redir-Host",
        paragraphs: [
          "如果某些局域网软件、公司内网工具或特定测试需要看到真实的 DNS 返回结果，或者软路由开启 Fake-IP 后与局域网其他 DNS 缓存服务冲突，可以切换回 Redir-Host 观察。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：OpenWrt OpenClash Fake-IP 模式设置", path: "guides/openwrt-openclash/index.html" },
      { label: "知识百科：TUN 模式与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" }
    ],
    sources: ["Mihomo / Clash Fake-IP DNS 机制官方说明"]
  },
  {
    slug: "rule-global-direct-modes-explained",
    category: "分流与安全",
    title: "规则分流（Rule）、全局（Global）和直连（Direct）三种模式详解 | 一毛机场",
    desc: "一次讲透客户端顶部常见的 Rule、Global、Direct 三个按钮怎么用，避免误开全局导致国内软件卡死和流量偷跑。",
    h1: "Clash 与小火箭必懂：Rule、Global 和 Direct 三种模式区别",
    kw: "Rule和Global模式区别 Clash三种模式 全局代理什么时候开",
    summary:
      "日常 99% 的时间都应该停留在“规则（Rule）”模式。只有排查某小众冷门海外网页是不是被规则漏掉了，才临时切一下“全局（Global）”做测试。",
    sections: [
      {
        heading: "一、三种模式各自作用",
        paragraphs: ["理解清楚不会再误触流量陷阱："],
        bullets: [
          "规则（Rule）：按配置文件规则自动分流，国内直连、海外走节点，省钱又高速。",
          "全局（Global）：无论访问百度、淘宝还是微信统统发去海外节点再转回来，国内网站极慢且狂烧流量。",
          "直连（Direct）：全部请求不经节点直接上网，相当于暂时旁路代理但保留软件监听。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么国内网站不应该走代理节点", path: "blog/why-domestic-sites-need-direct/index.html" },
      { label: "教程：Windows Clash Verge Rev 基础配置", path: "guides/windows/index.html" }
    ],
    sources: ["代理客户端标准出站策略模式文档"]
  },
  {
    slug: "geoip-geosite-rules-explained",
    category: "分流与安全",
    title: "什么是 GeoIP 与 GeoSite 数据库：为什么定期更新分流规则库很重要 | 一毛机场",
    desc: "解释分流规则赖以运转的两个基础数据库 GeoIP 与 GeoSite，以及为什么长期不更新会导致新上线的海外平台走偏或国内站点走代理。",
    h1: "GeoIP 与 GeoSite 数据库是什么？多久更新一次合适",
    kw: "GeoIP GeoSite更新 Clash规则库过期 分流失效",
    summary:
      "GeoSite 收录按域名分类的网站清单（如中国大陆常见域名、AI 域名、流媒体域名），GeoIP 收录各国家/地区的 IP 网段。定期更新它们能保证新上线站点依然精准分流。",
    sections: [
      {
        heading: "一、两张表如何配合判断",
        paragraphs: [
          "当一个请求进来时，客户端先拿域名对照 GeoSite 列表；如果找不到，再解析 IP 对照 GeoIP 看是不是国内 CN 网段（`GEOIP,CN,DIRECT`）。"
        ]
      },
      {
        heading: "二、建议更新频率",
        paragraphs: [
          "在 Clash Verge Rev、OpenClash 或 v2rayNG 中，通常每隔 1–2 个月点击一次“更新 Geo 数据库”即可，无需每天高频拉取。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：绕过大陆地址与常用规则集对比", path: "blog/rulesets-acl4ssr-guide/index.html" },
      { label: "OpenWrt 教程：PassWall 规则管理", path: "guides/openwrt-passwall/index.html" }
    ],
    sources: ["Loyalsoldier / MetaCubeX GeoIP & GeoSite 开源项目文档"]
  },
  {
    slug: "rulesets-acl4ssr-guide",
    category: "分流与安全",
    title: "绕过大陆地址与常用规则集（ACL4SSR / Loyalsoldier）基本区别 | 一毛机场",
    desc: "介绍机场订阅最常引用的黑名单模式、白名单绕过大陆模式以及 ACL4SSR 与 Loyalsoldier 规则集的特点。",
    h1: "代理规则集怎么选：黑名单、白名单与常见规则库说明",
    kw: "ACL4SSR规则区别 Loyalsoldier规则 黑名单还是白名单分流",
    summary:
      "黑名单模式只把列表里的海外站点送走代理（其余默认直连），容易漏掉冷门小众外网；白名单绕过大陆模式则把已知国内站点直连，其余未知域名默认走代理，海外访问命中率更高。",
    sections: [
      {
        heading: "一、机场自带规则 vs 第三方规则集",
        paragraphs: [
          "目前微风网络、隐形人、暮光网络等机场下发的 Clash 订阅本身已经预置好成熟分流策略，普通用户无需自己额外套用第三方规则；只有折腾定制订阅转换时才会用到 ACL4SSR 等独立规则模板。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：订阅链接与 Clash 规则分流原理", path: "glossary/clash-subscription/index.html" },
      { label: "教程：订阅转换原理与安全使用注意", path: "guides/subconverter-local/index.html" }
    ],
    sources: ["ACL4SSR 与主流 rule-provider 规则架构说明"]
  },
  {
    slug: "https-privacy-with-public-airports",
    category: "分流与安全",
    title: "使用公共机场订阅时如何防范个人隐私与明文流量风险（HTTPS 加密原则） | 一毛机场",
    desc: "科普在使用任何代理或 VPN 节点时，端到端 TLS/HTTPS 加密与节点中转服务器能看到什么、看不到什么的安全边界。",
    h1: "用公共机场安全吗？看懂 HTTPS 端到端加密与隐私边界",
    kw: "公共机场安全吗 机场能看到密码吗 HTTPS端到端加密",
    summary:
      "现代正规网站全部采用 HTTPS（TLS）加密，你的账号密码、聊天正文和网页内容在浏览器发出前就已加密，中转或落地服务器能看到的是你访问的域名/目标 IP（SNI），无法直接解密你的 HTTPS 正文。",
    sections: [
      {
        heading: "一、切勿忽略浏览器的红色“不安全 / 证书警告”",
        paragraphs: [
          "只要地址栏有完整安全的 HTTPS 锁标且不安装任何来路不明的第三方根证书（Root CA），代理服务端就无法窃听你的加密通信内容；但若访问纯 HTTP 明文网站，依然存在沿途被窥探的风险。"
        ]
      },
      {
        heading: "二、良好的基础安全习惯",
        paragraphs: [
          "不要下载运行陌生软件附带的自定义系统证书，优先使用开源、代码透明的正规客户端软件。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：机场账号为什么会被封禁", path: "blog/why-airport-accounts-get-banned/index.html" },
      { label: "免责声明：合规使用与隐私提醒", path: "disclaimer/index.html" }
    ],
    sources: ["TLS 1.3 端到端传输安全与 PKI 根证书基础原则"]
  },
  {
    slug: "webrtc-ip-leak-explained",
    category: "分流与安全",
    title: "什么是 WebRTC 泄露：开启节点后浏览器还会暴露真实 IP 吗 | 一毛机场",
    desc: "解释浏览器内置实时音视频协议 WebRTC 绕过普通 HTTP 代理探测本地公网 IP 的现象，及简单检查与关闭方法。",
    h1: "开启代理后还会暴露真实 IP？认识浏览器 WebRTC 泄露",
    kw: "WebRTC泄露检查 浏览器暴露真实IP 关闭WebRTC",
    summary:
      "WebRTC 用于网页语音通话与 P2P 传输，部分情况下浏览器直接从 UDP 底层打洞，可能跳过仅拦截 TCP/HTTP 的浏览器插件代理，从而向检测网站报告真实网络出口。",
    sections: [
      {
        heading: "一、哪些环境下容易出现 WebRTC 泄露",
        paragraphs: [
          "仅使用普通浏览器 HTTP 插件代理时最容易发生；如果使用客户端开启了 TUN 虚拟网卡模式且配合安全插件屏蔽非代理 UDP 打洞，或者在浏览器安装防 WebRTC 泄露扩展设为“禁用非代理 UDP”，就能有效控制风险。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：TUN 模式与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" },
      { label: "文章：浏览器代理插件与系统代理对比", path: "blog/browser-proxy-extension-vs-system/index.html" }
    ],
    sources: ["W3C WebRTC ICE 候选地址收集与隐私规范"]
  },
  {
    slug: "why-domestic-sites-need-direct",
    category: "分流与安全",
    title: "为什么国内网站（淘宝、微信、网银）绝对不应该走机场代理节点 | 一毛机场",
    desc: "说明国内日常网站与应用走海外代理节点带来的三大负面后果：加载卡顿、网银异地风控锁卡以及月流量白白浪费。",
    h1: "为什么国内 App 和网站一定要走直连，切忌全局挂海外节点",
    kw: "国内网站走代理很慢 网银异地登录风控 规则直连重要性",
    summary:
      "把淘宝、微信、支付宝或国内视频流量绕道香港、美国再传回国内，不仅物理延迟暴涨十倍、瞬间烧干套餐流量，还极易触发金融类 App 的境外异地安全冻结。",
    sections: [
      {
        heading: "一、真实损失：速度慢 + 流量快耗尽 + 金融风控",
        paragraphs: [
          "国内网站服务器就在境内，直连延迟通常只有 10–30ms；走海外中转一圈变成 150–300ms。更严重的是，银行、支付和打车软件一旦监测到账号从境外数据中心 IP 登录，往往会弹出繁琐人脸识别甚至临时风控。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：Rule、Global 与 Direct 三种模式详解", path: "blog/rule-global-direct-modes-explained/index.html" },
      { label: "文章：微信图片打不开或国内 App 变慢排查", path: "blog/wechat-slow-or-images-not-loading/index.html" }
    ],
    sources: ["规则分流（Split Tunneling）最佳实践说明"]
  },
  {
    slug: "subscription-link-leaked-fix",
    category: "分流与安全",
    title: "机场订阅链接泄露了怎么办：如何第一时间在后台重置订阅 Token | 一毛机场",
    desc: "发现不小心把订阅 URL 截图发到网上或提交给了陌生网站后，按三步立即止损收回控制权。",
    h1: "订阅链接不小心泄露了怎么办？三步紧急重置保护账号",
    kw: "订阅链接泄露怎么办 重置订阅URL Token重置",
    summary:
      "订阅链接就等于你账号的访问钥匙。一旦怀疑泄露，立刻登录机场官网控制面板点击“重置订阅信息 / Reset UUID”，旧链接会当场作废，再将新链接重新导入自己的设备即可。",
    sections: [
      {
        heading: "一、紧急处理三步走",
        paragraphs: ["操作全程不到 2 分钟："],
        bullets: [
          "1. 登录机场控制台首页，找到“订阅管理”或“安全设置”里的“重置订阅链接/重置节点密钥”按钮点击确认。",
          "2. 原有旧订阅链接立刻失效，之前泄露出去的配置全部无法再连接。",
          "3. 复制新生成的订阅 URL，更新到自己电脑和手机客户端里替换旧配置。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：订阅格式不兼容与在线转换隐私注意", path: "guides/subconverter-local/index.html" },
      { label: "文章：机场账号被封常见原因", path: "blog/why-airport-accounts-get-banned/index.html" }
    ],
    sources: ["机场订阅鉴权 Token 机制与重置流程"]
  },
  {
    slug: "airport-vs-game-booster",
    category: "分流与安全",
    title: "游戏加速能靠机场节点吗：机场代理与专业游戏加速器的本质区别 | 一毛机场",
    desc: "客观对比常规代理机场与专业网游加速器在 UDP 转发、NAT 类型、防掉包和反作弊兼容上的区别，避免买错工具。",
    h1: "能不能用机场打海外联机游戏？它和专业游戏加速器区别在哪",
    kw: "机场可以打游戏吗 梯子和游戏加速器区别 NAT类型",
    summary:
      "看网页和视频追求的是高吞吐，而联机竞技游戏追求的是毫秒级零抖动 UDP 全锥形 NAT（Full Cone NAT）以及反作弊驱动兼容性。轻度下载更新游戏或登录平台商店可以用机场，但激烈联机对战依然推荐专业游戏加速器。",
    sections: [
      {
        heading: "一、技术与场景鸿沟",
        paragraphs: [
          "1. 部分机场为了防滥用和省带宽，对游戏所需的大量随机 UDP 高位端口并不友好；2. 某些大型网游反作弊系统会拦截虚拟网卡 TUN 驱动；3. 专业游戏加速器只代理游戏进程本身并有专属游戏区服测速调优。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：电脑局域网共享给 Switch / PS5", path: "guides/router-lan-sharing/index.html" },
      { label: "品牌资料：闪跃 FlashLeap IPLC 专线参数", path: "airport/flashleap/index.html" }
    ],
    sources: ["UDP Full-Cone NAT 与游戏反作弊兼容性常识"]
  },
  {
    slug: "bt-p2p-direct-rule-warning",
    category: "分流与安全",
    title: "下载大文件或使用 BT/PT 时为什么必须设置直连规则 | 一毛机场",
    desc: "讲解使用迅雷、qBittorrent、Transmission 下载 BT 种子或 PT 资源时，如果流量误过机场节点带来的封号、跑光流量与版权投诉风险。",
    h1: "下载 BT/PT 种子时为什么必须彻底绕过机场节点",
    kw: "BT下载不能走机场 PT直连规则 qBittorrent代理避坑",
    summary:
      "BT/PT 下载不仅会在几个小时内把几百 GB 的机场套餐榨干，而且海外版权监控组织一旦向落地机房发来 DMCA 投诉，整台服务器都会连坐受影响，几乎所有机场都将 BT 流量列为严禁项。",
    sections: [
      {
        heading: "一、正确避免误走代理的方法",
        paragraphs: [
          "1. 下载大型资源前先检查规则里是否有 `PROCESS-NAME,qbittorrent.exe,DIRECT` 或把客户端切回直连；2. 不要在使用 OpenClash 等软路由全屋代理时，开着 NAS 后台 24 小时挂 PT 做种；可在软路由中把 NAS 的内网 IP 设为绕过代理白名单。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：OpenWrt OpenClash 绕过内网设备设置", path: "guides/openwrt-openclash/index.html" },
      { label: "文章：机场账号被封常见原因", path: "blog/why-airport-accounts-get-banned/index.html" }
    ],
    sources: ["海外 IDC DMCA 版权投诉与 P2P 禁令常识"]
  },
  {
    slug: "mobile-dual-vpn-conflict-fix",
    category: "分流与安全",
    title: "手机同时开着机场代理和公司内网 VPN 冲突怎么解决 | 一毛机场",
    desc: "解释为什么 iOS 与 Android 操作系统同一时间只能激活一个系统级 VPN 隧道，以及如何在办公时段协调公司 VPN 与个人需求。",
    h1: "手机或电脑同时要用公司 VPN 和机场节点冲突怎么处理",
    kw: "手机不能同时开两个VPN 公司VPN和梯子冲突",
    summary:
      "iOS 和 Android 在系统框架上同一时刻仅允许存在一条激活状态的系统级 VPN 接口，开启公司内网 VPN 会自动顶掉代理客户端；电脑端则可通过关闭 TUN、仅开浏览器的 HTTP 代理来缓解。",
    sections: [
      {
        heading: "一、手机与电脑各自解法",
        paragraphs: [
          "手机端无法同时叠加两条系统 VPN，连公司内网办事时先断开代理，办完再点开即可；电脑端如果在连公司 Cisco/EasyConnect 等 VPN，可先关闭代理软件的 TUN 模式，只保留基础本地端口供特定浏览器使用，并把公司内网网段加入直连。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：浏览器代理插件与系统代理对比", path: "blog/browser-proxy-extension-vs-system/index.html" },
      { label: "文章：开启代理后公司内网 OA 连不上排查", path: "blog/lan-nas-printer-proxy-fix/index.html" }
    ],
    sources: ["Android VpnService / iOS NEPacketTunnelProvider 单实例限制说明"]
  },
  {
    slug: "pc-sleep-reconnect-fix",
    category: "分流与安全",
    title: "电脑休眠唤醒后机场客户端断连或无法加载网页怎么快速恢复 | 一毛机场",
    desc: "针对笔记本合盖休眠、再开盖后浏览器打不开网页或 Clash 核心假死的问题，给出快速恢复与预防设置。",
    h1: "笔记本合盖休眠再打开后断网？客户端重连恢复技巧",
    kw: "电脑休眠后梯子断网 笔记本合盖唤醒连不上",
    summary:
      "电脑睡眠期间网卡断开，唤醒后旧的 TCP/TLS 长连接已超时失效而本地代理内核还处于半死状态。关闭再重开一次系统代理开关（或重载核心），通常 3 秒内恢复。",
    sections: [
      {
        heading: "一、快速排查与恢复顺序",
        paragraphs: [
          "1. 检查电脑 Wi-Fi 本身是否已重连成功；2. 在 Clash Verge Rev 设置里重新点一次切换“系统代理”（关了再开），如果开启了 TUN 模式也重新开关一次 TUN；3. 如仍不行，彻底退出软件并重新启动即可。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Windows 教程：关闭代理后断网修复", path: "guides/windows-system-proxy-fix/index.html" },
      { label: "排障教程：节点超时 5 步排查法", path: "guides/proxy-troubleshooting/index.html" }
    ],
    sources: ["桌面系统休眠唤醒网卡状态重置排查"]
  },
  {
    slug: "wechat-slow-or-images-not-loading",
    category: "分流与安全",
    title: "为什么微信图片打不开或国内 App 加载变慢：代理分流误伤排查 | 一毛机场",
    desc: "解决开启机场代理后微信朋友圈图片转圈、腾讯/阿里系软件变卡或部分国内网站报错的问题。",
    h1: "开了梯子后微信图片转圈、国内 App 变卡怎么排查",
    kw: "开梯子微信图片加载慢 国内软件变卡 分流误伤",
    summary:
      "绝大多数情况是因为开启了“全局（Global）”模式，或者客户端内置的 Fake-IP DNS 把国内 CDN 域名解析到了境外远端节点，导致图片走远路甚至被拦截。",
    sections: [
      {
        heading: "一、三项立竿见影的检查动作",
        paragraphs: ["逐项核对即可恢复国内软件秒开体验："],
        bullets: [
          "1. 确认上方代理模式处于“规则（Rule）”或“配置（Config）”而不是“全局（Global）”。",
          "2. 检查规则集是否为最新，确认包含最新国内直连规则与 `GEOIP,CN,DIRECT`。",
          "3. 安卓用户可直接在客户端访问控制列表中把微信、支付宝等日常国内软件设成绕过代理。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Android 教程：后台保活与分应用代理", path: "guides/android-battery-dns/index.html" },
      { label: "文章：为什么国内网站不应该走代理节点", path: "blog/why-domestic-sites-need-direct/index.html" }
    ],
    sources: ["国内 CDN 域名分流与 DNS 调度常见故障总结"]
  },
  {
    slug: "migrate-subscription-to-new-device",
    category: "分流与安全",
    title: "更换新手机或新电脑后原有机场订阅如何平滑迁移 | 一毛机场",
    desc: "换新设备时安全迁移机场订阅与本地客户端配置，别忘了停用或卸载旧设备上的后台连接以防占用并发设备名额。",
    h1: "换新手机/新电脑了，原有梯子和机场订阅怎么安全迁移",
    kw: "换手机怎么迁移梯子 机场订阅转移 新电脑导入旧订阅",
    summary:
      "订阅链接跟着你的账号走而非绑定死在某台硬件上。换新设备时，只需在新设备安装开源/正版客户端并重新登录官网复制订阅 URL 导入，同时把旧设备软件卸载或关闭即可。",
    sections: [
      {
        heading: "一、迁移时常被忽略的两个细节",
        paragraphs: [
          "1. 别忘了清理旧设备后台：如果旧手机留在家里继续连着 Wi-Fi 开着节点，会白白占掉你 1 个并发设备额度；2. 如果用了 FlClash 等支持 WebDAV 的工具，直接同步云端配置就能一键还原全部节点与规则习惯。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Windows 教程：FlClash 与 WebDAV 同步", path: "guides/windows-flclash/index.html" },
      { label: "文章：设备数限制与 IP 限制区别", path: "blog/device-limit-vs-ip-limit/index.html" }
    ],
    sources: ["跨设备迁移订阅与设备配额释放常识"]
  },
  {
    slug: "estimate-monthly-traffic-usage",
    category: "分流与安全",
    title: "如何根据自己一个月的真实流量账单反推下个月该买哪档机场套餐 | 一毛机场",
    desc: "教你用月底面板真实消耗统计量加上 20% 冗余余量，精准降本选对下个月的套餐档位，不花冤枉钱。",
    h1: "怎么根据上月流量消耗选下月套餐：科学降本选档方法",
    kw: "怎么选机场流量档位 机场用量统计 省钱选套餐",
    summary:
      "很多新手第一月凭感觉买了 350GB–500GB 大包，月底一看控制台才用掉 45GB。连续观察 1–2 个月实际用量再调整套餐大小，是最直接的省钱方式。",
    sections: [
      {
        heading: "一、观察记录 + 留 20% 缓冲余量",
        paragraphs: [
          "临近流量重置日前一天登录机场面板查看“本月已用流量”。如果连续两个月都在 70GB 上下波动，选 100GB–120GB 套餐即可；如果经常触及 140GB，则升级到 200GB 或 300GB 以上档位最稳妥。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：60GB 到 500GB 各自够干什么", path: "blog/how-much-traffic-60gb-to-500gb/index.html" },
      { label: "排行榜：性价比每 GB 成本排行", path: "ranking/value/index.html" }
    ],
    sources: ["个人订阅消费余量规划方法"]
  },

  // ==================== 补充深度实务文章 (5 篇，凑足精确 100 篇) ====================
  {
    slug: "how-to-verify-airport-real-latency",
    category: "线路与原理",
    title: "自己动手测试机场节点真实可用性：网页首字节与晚高峰持续下载检测法 | 一毛机场",
    desc: "不依赖任何宣传截图，教你用浏览器开发者工具和连续 3 分钟高画质视频播放来亲自验证新买月付机场是否稳定。",
    h1: "拿到新月付机场后怎么自测？3 分钟真实体验核验法",
    kw: "怎么测试机场好不好用 节点真实延迟自测 晚高峰稳定性验证",
    summary:
      "买完最短周期月付套餐后，别急着下结论：挑晚上 21:00–22:00 亲自跑完“海外网页多标签秒开 + YouTube 1080P/4K 拖动进度条 + AI 对话输出”三项真实动作，好不好用一目了然。",
    sections: [
      {
        heading: "一、三项比测速表更真实的自测动作",
        paragraphs: ["花三分钟自己过一遍，胜过网上看十张测速图："],
        bullets: [
          "1. 网页响应：打开浏览器无痕窗口连续点击几个常用海外资料站，看首屏文字与图片是否无停顿出现。",
          "2. 视频拖动：打开一段高画质长视频，连续往后拖动 3–4 次进度条，观察缓冲圆圈是否在 1–2 秒内消失。",
          "3. 长连接稳态：发起几次多轮 AI 问答或开终端连一台海外机器，观察是否出现半途断流卡死。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么别单靠 Speedtest 选机场", path: "blog/why-not-rely-solely-on-speedtest/index.html" },
      { label: "文章：晚高峰变慢的底层原因", path: "blog/why-peak-hours-8pm-11pm-slow/index.html" }
    ],
    sources: ["一毛机场实用自检方法论"]
  },
  {
    slug: "airport-renewal-price-trap-check",
    category: "选型避坑",
    title: "警惕机场“首月特价、续费翻倍”与隐藏手续费：下单核对细节 | 一毛机场",
    desc: "提醒用户在选择带首购折扣或年付折算宣传的方案时，提前核对次月原价、通道支付手续费及到期自动续费规则。",
    h1: "机场结账细节核查：首购折扣与续费原价差异提醒",
    kw: "机场续费涨价 首月优惠码限制 支付手续费",
    summary:
      "部分服务商的一次性优惠码仅在首次购买时减免，次月按标准原价续费；同时不同第三方支付通道有时会附加数个百分点的通道手续费，付款前务必看清最终应付金额。",
    sections: [
      {
        heading: "一、结账页必看的三个数字",
        paragraphs: [
          "1. 折前原价与折后实付差额；2. 支付通道是否另加平台服务费；3. 优惠码标注是“仅限首单”还是“循环有效”。提前心中有数，下个月续费才不会产生心理落差。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：优惠码使用攻略", path: "blog/coupon-code-usage-tips/index.html" },
      { label: "文章：年付折算与标准月付权衡", path: "blog/monthly-vs-annual-decision/index.html" }
    ],
    sources: ["在线订阅结账常见计费细节整理"]
  },
  {
    slug: "wifi-to-5g-cellular-handoff-tips",
    category: "分流与安全",
    title: "出门从家里 Wi-Fi 切换到手机 5G 流量后节点断网怎么回事 | 一毛机场",
    desc: "解释移动端在 Wi-Fi 与蜂窝移动网络切换瞬间造成原有长连接中断的原因，以及如何配合按需连接与协议优化快速无感重连。",
    h1: "Wi-Fi 切 5G 流量后梯子卡死？移动端网络切换优化说明",
    kw: "Wi-Fi切5G梯子断连 手机网络切换断网 iOS按需连接",
    summary:
      "手机从家里 Wi-Fi 走出门切到 5G 基站时，设备出口 IP 发生了变化。老长连接会失效等待超时；开启 iOS 按需连接、或在 Android 选用对移动网络切换恢复更快的协议都能显著改善体验。",
    sections: [
      {
        heading: "一、出门切换网络卡顿时的一秒自救",
        paragraphs: [
          "若偶尔遇到切出电梯连上 5G 后网页半天转圈，快速关闭再重新打开客户端主开关重建一次连接即可恢复，通常无需重启手机。"
        ]
      }
    ],
    relatedLinks: [
      { label: "iOS 教程：Shadowrocket 按需连接设置", path: "guides/ios-shadowrocket-rules/index.html" },
      { label: "Android 教程：后台保活与排障", path: "guides/android-battery-dns/index.html" }
    ],
    sources: ["移动设备多网卡接口切换套接字重连机制"]
  },
  {
    slug: "mac-ipad-airdrop-continuity-with-proxy",
    category: "协议与客户端",
    title: "Mac 和 iPhone 开着机场软件会影响隔空投送（AirDrop）和接力吗 | 一毛机场",
    desc: "排查苹果生态用户在开启 Clash TUN 模式或增强模式后，AirDrop 找不到对方设备或通用剪贴板失效的原因与放行设置。",
    h1: "开启代理后苹果 AirDrop 隔空投送和接力失灵怎么办",
    kw: "开Clash AirDrop用不了 Mac隔空投送受代理影响",
    summary:
      "AirDrop 与接力（Handoff）依靠低功耗蓝牙和点对点本地 Wi-Fi 直连通信。正常系统代理不会干扰它们，但若客户端强制接管了所有未知 mDNS 组播或局部局域网段，就可能导致找不到设备。",
    sections: [
      {
        heading: "一、确保局域网与 .local 域名直连放行",
        paragraphs: [
          "在 macOS 和 iOS 客户端设置中保持默认“跳过局域网与 `.local` 域名”；若偶尔遇到 AirDrop 传大文件极慢，临时关闭增强模式/TUN 传输完成后再开启即可。"
        ]
      }
    ],
    relatedLinks: [
      { label: "macOS 排障：开启 TUN 后局域网与 DNS 修复", path: "guides/macos-tun-dns-fix/index.html" },
      { label: "文章：开启代理连不上 NAS 与打印机排查", path: "blog/lan-nas-printer-proxy-fix/index.html" }
    ],
    sources: ["Apple AWDL (Apple Wireless Direct Link) 与 mDNS 交互基础"]
  },
  {
    slug: "linux-ubuntu-system-proxy-vs-tun",
    category: "协议与客户端",
    title: "Ubuntu / Linux 桌面用户用系统网络代理好还是直接开 TUN 模式好 | 一毛机场",
    desc: "对比 Linux GNOME/KDE 桌面环境自带的手动网络代理与 Mihomo TUN 虚拟网卡在终端、浏览器与 IDE 覆盖范围上的实际差异。",
    h1: "Linux 桌面端对比：系统网络代理 vs Mihomo TUN 模式怎么选",
    kw: "Ubuntu梯子用系统代理还是TUN Linux桌面代理比较",
    summary:
      "Linux 桌面生态中很多命令行工具、Python 脚本和 Flatpak/Snap 沙盒应用并不统一读取 GNOME 系统代理，直接为 Mihomo 开启权限正确的 TUN 模式往往覆盖更省心。",
    sections: [
      {
        heading: "一、两种模式适用场景分工",
        paragraphs: [
          "如果只是临时用 Firefox/Chrome 查海外资料，在 GNOME 设置里填入 HTTP/SOCKS 端口最简单；如果是日常主力开发机，开启 Mihomo 配置中的 `tun: enable: true` 并配置好 `bypass` 私有网段可一劳永逸接管终端与 IDE。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Linux 教程：使用 Mihomo 守护进程", path: "guides/linux-clash-mihomo/index.html" },
      { label: "Linux 教程：Docker 与命令行配置代理", path: "guides/linux-docker-proxy/index.html" }
    ],
    sources: ["Linux NetworkManager 与 TUN/TAP 内核接口文档"]
  }
];
