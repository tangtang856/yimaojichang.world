import { ArticleDef } from "./pages-articles.js";

export type BlogEntry = ArticleDef & { category: string };

export const BLOG_DATA_1: BlogEntry[] = [
  // ==================== Cluster 1: 选型方法与新手避坑 (15) ====================
  {
    slug: "how-to-choose-airport",
    category: "选型避坑",
    title: "机场怎么选不踩坑：新手选购梯子与机场的 7 项核查标准 | 一毛机场",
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
          "传统 VPN 多采用 WireGuard / OpenVPN 自研客户端，优点是开箱即用；而代理机场多采用 Shadowsocks、Trojan、VLESS 或 Hysteria2，配合 Clash Verge Rev / Shadowrocket / sing-box 实现精细分流。"
        ]
      },
      {
        heading: "3–7. 设备上限、倍率规则、退款政策与风控边界",
        paragraphs: [
          "购买前务必确认同时在线设备数（或 IP 数）限制、是否存在高倍率节点、退款条件是否白纸黑字写明，以及是否有公开的可验证官方网站与说明文档。"
        ],
        bullets: [
          "核实同时在线设备数（常见为 3–8 台）。",
          "核实流量重置周期与未用完流量是否结转。",
          "对任何保证“100% 永不失联”的口号保持理性怀疑。"
        ]
      }
    ],
    relatedLinks: [
      { label: "推荐专题：新手入门选型路径", path: "recommend/beginner/index.html" },
      { label: "排行榜：综合推荐排行榜", path: "ranking/overall/index.html" },
      { label: "横向对比：并排对照候选品牌", path: "compare/index.html" }
    ],
    sources: ["一毛机场编辑部方法论整理", "IEPL/IPLC 专线与中转机场套餐公开参数结构参考"]
  },
  {
    slug: "cost-per-gb-guide",
    category: "选型避坑",
    title: "性价比机场怎么算：流量倍率、月付与年付避坑指南 | 一毛机场",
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
    sources: ["一毛机场性价比排行榜公开核算规范"]
  },
  {
    slug: "before-buying-checklist",
    category: "选型避坑",
    title: "购买机场或 VPN 前必查清单：协议、退款、设备数与审计状态 | 一毛机场",
    desc: "下单任何机场或 VPN 套餐前的 8 项安全与消费核查清单，帮助你降低财产损失与隐私风险。",
    h1: "购买机场或 VPN 前必须检查的 8 项清单",
    kw: "买机场前检查什么 VPN选购清单",
    summary:
      "花 2 分钟核对这 8 项客观条件，可以过滤掉绝大多数信息不透明、退款无门或客户端不兼容的方案。",
    sections: [
      {
        heading: "一、技术与兼容性核查（1–4 项）",
        paragraphs: ["在支付之前，先核实服务是否真正支持你当前拥有的主力设备与操作系统。"],
        bullets: [
          "1. 客户端支持：是否提供标准 Clash / sing-box / Shadowrocket / v2rayNG 订阅格式。",
          "2. 协议栈是否现代：优先考虑支持 VLESS、Trojan、Hysteria2 或 AEAD 加密协议的方案。",
          "3. 同时在线设备限制：确保手机、电脑和平板能同时在线而不被踢下线。",
          "4. 规则与 DNS 处理：确认不会强行篡改本地正常国内网站访问。"
        ]
      },
      {
        heading: "二、消费安全与条款核查（5–8 项）",
        paragraphs: ["所有资金投入都应以可核验的条款为准。"],
        bullets: [
          "5. 计费周期：首次使用优先标准月付，拒绝超长周期诱导。",
          "6. 退款规则：明确服务条款与已用流量限制。",
          "7. 账号安全：不与其他陌生人合租同一条订阅链接。",
          "8. 真实核验状态：对未在自己宽带环境下实测的跑分截图保持警惕，先亲自短周期体验。"
        ]
      }
    ],
    relatedLinks: [
      { label: "横向对比工具：核对已收录品牌全部字段", path: "compare/index.html" },
      { label: "编辑政策：了解本站核验标准", path: "editorial-policy/index.html" },
      { label: "使用教程：全平台客户端配置", path: "guides/index.html" }
    ],
    sources: ["一毛机场购前风险控制核查标准"]
  },
  {
    slug: "student-budget-under-10-cny",
    category: "选型避坑",
    title: "学生党每月 10 元以内怎么选高性价比机场 | 一毛机场",
    desc: "面向预算严格控制在每月 10 元以下的学生与轻度用户，分析选型重点、流量配额陷阱与低成本试错策略。",
    h1: "学生党预算 10 元以内怎么选高性价比机场",
    kw: "学生党机场 便宜机场 10元以下梯子",
    summary:
      "每月 10 元以内完全能找到可正常使用的基础或中转方案，但一定要看清“标准月付门槛”与“年付折合月均”的文字区别，并警惕过度拥挤的低价节点。",
    sections: [
      {
        heading: "一、10 元以内常见两类定价模式",
        paragraphs: [
          "第一类是本身月付就低于 10 元的入门档，例如飞V 轻量入门版（¥4.9/月 100GB）和微风网络入门版（¥8/月 200GB），单月结账无长周期压力。",
          "第二类是宣传“¥7/月起”或“¥8/月起”的年付折算方案，例如飞猫云与萤火虫（Firefly）的年付折算档，下单时需一次性支付整年费用；若只打算按月试用，则应按其标准月付 ¥16/月起计算预算。"
        ]
      },
      {
        heading: "二、学生党宿舍校园网使用注意",
        paragraphs: [
          "校园网常在晚高峰或出口网关对 UDP 与特定高端口进行限速（QoS）。如果预算有限，优先挑同时具备 Trojan / VLESS（基于标准 HTTPS 443 端口特征）的方案，连通容错率往往比纯老旧协议更好。"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：低预算便宜机场排行榜", path: "ranking/budget/index.html" },
      { label: "品牌资料：飞V 套餐与不限时包参数", path: "airport/feiv/index.html" },
      { label: "品牌资料：微风网络 Breezenet 参数", path: "airport/breezenet/index.html" }
    ],
    sources: ["一毛机场 14 家机场公开起步价格对比表"]
  },
  {
    slug: "remote-work-stability-setup",
    category: "选型避坑",
    title: "上班族与远程办公选机场：稳定性、多设备与备用通道怎么配 | 一毛机场",
    desc: "针对需要每日使用 GitHub、海外 SaaS、邮件与 AI 工具的远程办公人群，梳理月预算分配、专线挑选与主备容灾搭配。",
    h1: "远程办公怎么选机场：稳定性与多设备容灾指南",
    kw: "远程办公梯子 稳定机场推荐 多设备机场",
    summary:
      "办公场景下中断一小时的隐性时间成本远高于套餐差价。建议预留 ¥20–¥40/月选用 IEPL/IPLC 专线为主力，再搭配一个不限时流量包作为断线应急备用。",
    sections: [
      {
        heading: "一、为什么办公不宜赌单一超低价节点",
        paragraphs: [
          "视频会议、远程 SSH、海外后台管理与 API 调试对链路抖动非常敏感。相比极低价的公网共享节点，具备 IEPL/IPLC 专线架构的服务（如隐形人、闪跃 FlashLeap、灵猫、无忧、跨界）在路由结构上更能避开公网出口波动。"
        ]
      },
      {
        heading: "二、同时在线设备数要留足余量",
        paragraphs: [
          "办公电脑 + 手机 + 备用平板通常就要占用 3 个并发名额，如果还要在公司台式机和家里笔记本同时登录，最好选并发支持 5–8 台的套餐，避免频繁挤掉线。"
        ]
      }
    ],
    relatedLinks: [
      { label: "推荐专题：稳定优先方案评估", path: "recommend/stable/index.html" },
      { label: "文章：主备双机场方案怎么搭配最省钱", path: "blog/primary-backup-dual-airport/index.html" }
    ],
    sources: ["一毛机场办公场景设备并发需求整理"]
  },
  {
    slug: "avoid-lifetime-and-supercheap-annual",
    category: "选型避坑",
    title: "为什么新手一定要避开“终身不限流量”与超低价年付机场 | 一毛机场",
    desc: "从服务器带宽采购成本、IP 维护周期与运营现金流角度解释为什么“终身会员”与“一年 20 元无限流量”违背基本商业逻辑。",
    h1: "为什么必须避开“终身不限流量”与超低价年付机场",
    kw: "终身机场骗局 便宜年付机场避坑 不限流量陷阱",
    summary:
      "跨境带宽和专线租用是按月持续支出刚性成本的。任何一次性收几十元却承诺“终身使用、不限流量”的宣传，本质上都无法覆盖长期运维账单。",
    sections: [
      {
        heading: "一、算清一条正规线路的真实月度成本",
        paragraphs: [
          "无论是国内 BGP 中转服务器还是企业级 IEPL/IPLC 专线，上游机房每个月都在按带宽峰值或流量 TB 数向服务商收费。没有持续月度营收支撑的服务商，在新增用户放缓后极易降质甚至直接关站。"
        ]
      },
      {
        heading: "二、正确的试错习惯：用月付换安全感",
        paragraphs: [
          "即使是口碑不错的老牌或专线服务，也应坚持前 1–2 个月先按月支付，确认自己所在地区和宽带运营商长期稳妥后，再考虑季度或年度续费。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：机场跑路前常见的 6 个预警信号", path: "blog/airport-shutdown-warning-signs/index.html" },
      { label: "文章：购前必须检查的 8 项清单", path: "blog/before-buying-checklist/index.html" }
    ],
    sources: ["跨境 IDC 带宽按月计费商业常识分析"]
  },
  {
    slug: "airport-shutdown-warning-signs",
    category: "选型避坑",
    title: "机场跑路前常见的 6 个预警信号与止损方法 | 一毛机场",
    desc: "识别高风险服务商的典型前兆，包括高频推出超低价长期充值活动、大量节点长期离线无公告、工单全面停摆等。",
    h1: "机场停服或跑路前的 6 个常见预警信号与止损建议",
    kw: "机场跑路征兆 机场失联怎么办 选机场避坑",
    summary:
      "大多数不稳定服务在彻底失联前几周都会出现明显征兆。及时识别这些信号并做好订阅备用，可以把损失和工作中断风险降到最低。",
    sections: [
      {
        heading: "一、需要提高警惕的 6 个异常现象",
        paragraphs: ["当多个信号同时出现时，切忌再追加大额充值或长期续费："],
        bullets: [
          "1. 突然推出极低折扣的“两年/三年/永久”充返促销，且仅限虚拟币或不可逆通道。",
          "2. 面板内超过半数地区节点连续数日处于红字超时，官方频道无任何维护说明。",
          "3. 官网主域名反复失效且没有任何备用发布页或通知渠道。",
          "4. 工单系统超过一周无人回复，用户群被全员长期禁言。",
          "5. 节点名称大面积从专线变成高延迟单线且悄悄调高流量倍率。",
          "6. 强迫用户卸载通用客户端，强制安装不明来源闭源 EXE/APK。"
        ]
      },
      {
        heading: "二、日常止损与应急预案",
        paragraphs: [
          "不要把所有重要工作压在单一家服务的单条年付上；保留一家月付低价或永久不过期流量包作备份，确保随时可以 1 分钟无缝切换。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：主备双机场方案怎么搭配", path: "blog/primary-backup-dual-airport/index.html" },
      { label: "排障教程：节点全部超时 5 步排查法", path: "guides/proxy-troubleshooting/index.html" }
    ],
    sources: ["一毛机场消费风险提示整理"]
  },
  {
    slug: "primary-backup-dual-airport",
    category: "选型避坑",
    title: "主备双机场方案怎么搭配：IEPL 专线主力 + 不限时流量包应急 | 一毛机场",
    desc: "用最低的综合预算搭建永不断联的双保险网络方案：主力专线跑日常，备用不限时按量包应对突发波动或主力维护。",
    h1: "主备双机场容灾方案：专线主力与按量备用搭配思路",
    kw: "主备机场搭配 不限时流量包 备用梯子推荐",
    summary:
      "再昂贵的单一专线也可能遇到上游光缆维护或突发路由调整。成熟用户的做法是“一线品牌月付专线为主 + 一份 ¥29 左右的不限时流量包作备用”。",
    sections: [
      {
        heading: "一、为什么 1+1 远比单买昂贵套餐更稳妥",
        paragraphs: [
          "主力选用 IEPL/IPLC 专线（如 ¥19–¥25 档的无忧、隐形人、闪跃或灵猫）保证日常流畅度；同时花 ¥29 买一份飞V 不限时海量版（200GB 永久不清零），平时不用不扣时间，遇到主力维护时在 Clash 客户端 3 秒切换配置文件即可继续办公。"
        ]
      },
      {
        heading: "二、客户端内如何快速切换主备",
        paragraphs: [
          "在 Clash Verge Rev、Shadowrocket 或 v2rayNG 中可以同时保存多个订阅分组。保持主力配置处于激活状态，备用订阅每两周手动点一次更新即可。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌资料：飞V（含 ¥29/200GB 不限时包）", path: "airport/feiv/index.html" },
      { label: "品牌资料：隐形人 IEPL 纯专线", path: "airport/yinxingren/index.html" }
    ],
    sources: ["一毛机场多线容灾选型建议"]
  },
  {
    slug: "device-limit-vs-ip-limit",
    category: "选型避坑",
    title: "一人多设备选机场必看：在线设备数限制与同时在线 IP 限制的区别 | 一毛机场",
    desc: "解释机场面板中常见的“限制 4–6 台设备”到底按客户端数、同时并发连接数还是出口接入 IP 数统计，避免多设备互踢。",
    h1: "多设备用同一家机场：设备数限制与 IP 限制区别解析",
    kw: "机场设备数限制 多设备同时在线 IP限制",
    summary:
      "大多数机场标明的“4–6 台设备”或“5–8 台设备”，在技术上主要通过同时发起请求的客户端来源 IP 数来估算，而不仅看你安装了几个软件。",
    sections: [
      {
        heading: "一、同一 Wi-Fi 下的多台设备算几台",
        paragraphs: [
          "如果你的电脑、手机和 iPad 连在同一个家用路由器 Wi-Fi 下，且从家里同一个公网 IP 接入机场中转入口，有些按“在线 IP 数”统计的面板只计为 1 个 IP；但若你走的是流量统计加客户端 UUID 识别，或你在公司电脑、手机 5G 和家中各挂一台，则会累计计为 3 个在线设备。"
        ]
      },
      {
        heading: "二、如何避免触发风控误封",
        paragraphs: [
          "切勿把个人订阅链接发给同学或同事异地共用。异地高频多 IP 同时并发极易触发系统自动封号机制；如有多设备刚需，优先挑选隐形人主力版或浪网 WaveNet（标称 5–8 台设备）。"
        ]
      }
    ],
    relatedLinks: [
      { label: "专题对比：5–8 台多设备同时在线选哪家", path: "blog/multi-device-5-to-8-airports/index.html" },
      { label: "文章：买机场被封号的常见原因", path: "blog/why-airport-accounts-get-banned/index.html" }
    ],
    sources: ["常见机场面板（Xboard / V2Board）设备并发统计机制说明"]
  },
  {
    slug: "monthly-vs-annual-decision",
    category: "选型避坑",
    title: "机场选年付折算还是标准月付：用风险和单价算一笔账 | 一毛机场",
    desc: "对比“年付折合 ¥7–¥8/月”与“标准月付 ¥16–¥20/月”的真实利弊，帮你决定什么时候才值得入手年付套餐。",
    h1: "年付折算与标准月付怎么选：资金风险与使用周期权衡",
    kw: "机场月付还是年付 年付折算陷阱 机场买多久合适",
    summary:
      "年付折算虽然能让月均账面价格砍半，但也把整年的不确定性风险锁定在了第一天。标准决策流程是：先月付试 1–2 个月，确认晚高峰满意后再按季或按年续。",
    sections: [
      {
        heading: "一、看懂账面“起”字背后的计费周期",
        paragraphs: [
          "例如飞猫云标注约 ¥7/月起、萤火虫标注约 ¥8/月起，实际上对应的是按年一次性支付（约 ¥84/年 与 ¥96/年），而它们的标准月付价均为 ¥16/月起；对比微风网络 ¥8/月起或飞V ¥4.9/月起，后者才是真正的单月支付起步门槛。"
        ]
      },
      {
        heading: "二、什么时候适合转年付",
        paragraphs: [
          "只有当你自己用该服务超过 60 天、已经摸清本地电信/联通/移动晚高峰的实际表现且有持续全年刚需时，才建议考虑季付或年付锁优惠。"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：性价比排行榜（月付年付清晰区分）", path: "ranking/value/index.html" },
      { label: "文章：性价比机场怎么算", path: "blog/cost-per-gb-guide/index.html" }
    ],
    sources: ["14 家收录品牌周期价格对比整理"]
  },
  {
    slug: "beginner-decode-airport-jargon",
    category: "选型避坑",
    title: "小白第一次买机场看不懂“中转、BGP、IEPL、倍率”怎么办 | 一毛机场",
    desc: "用 3 分钟白话扫盲机场详情页里最常见的一堆英文缩写和黑话，让你下单前不再一头雾水。",
    h1: "小白必读：看懂“中转、BGP、IEPL、倍率”等高频词汇",
    kw: "机场术语扫盲 BGP中转 IEPL 节点倍率",
    summary:
      "商家介绍页里的术语其实只有三类含义：线路走法（直连/中转/专线）、加密方式（VLESS/Trojan/SS/Hysteria2）和扣费系数（1x/2x 倍率）。",
    sections: [
      {
        heading: "一、线路怎么走：直连 < 中转 < IEPL/IPLC",
        paragraphs: [
          "直连就像走普通国道，便宜但晚上容易堵车；BGP 中转相当于先上国内多线高速枢纽再出海；IEPL/IPLC 专线则是运营商点对点独立通道，理论上最稳但成本更高。"
        ]
      },
      {
        heading: "二、协议与倍率：挑现代协议、看清 1x 倍率",
        paragraphs: [
          "目前主流机场大多支持 VLESS、Trojan、Shadowsocks 或 Hysteria2，新版 Clash Verge Rev、Shadowrocket 与 v2rayNG 都能直接兼容。节点名字后面的 `1x` 代表用 1GB 扣 1GB，`2x` 代表用 1GB 扣 2GB。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：IEPL 与 IPLC 专线解析", path: "glossary/iepl-iplc/index.html" },
      { label: "知识百科：节点倍率与流量计算", path: "glossary/traffic-multiplier/index.html" }
    ],
    sources: ["一毛机场知识百科术语汇总"]
  },
  {
    slug: "how-much-traffic-60gb-to-500gb",
    category: "选型避坑",
    title: "月流量 60GB、120GB、200GB、500GB 各自够干什么 | 一毛机场",
    desc: "按真实日常场景测算网页浏览、AI 对话、GitHub 代码同步与 1080P/4K 视频的流量消耗，避免买多浪费或买少断粮。",
    h1: "机场流量怎么选：60GB 到 500GB 真实使用场景估算",
    kw: "机场流量多少够用 100GB够用吗 200GB流量",
    summary:
      "前提是开启“规则（Rule）分流模式”让国内站点直连：纯文字办公与 AI 检索每月 30–60GB 足够；日常刷 1080P 视频建议 120–200GB；常看 4K 视频或下载大文件则需要 300–500GB。",
    sections: [
      {
        heading: "一、不同流量档位对应人群",
        paragraphs: ["以下估算默认客户端处于规则分流（国内直连）且常用节点为 1x 倍率："],
        bullets: [
          "60GB–100GB（如萤火虫入门、无忧基础、灵动云基础、飞V入门）：满足文字办公、ChatGPT/Claude、Google 检索与少量高清视频。",
          "120GB–150GB（如暮光、跨界、全球云、飞猫云、灵猫、闪跃、隐形人入门、浪网）：可覆盖每天 1–2 小时 YouTube 1080P 播放与全部日常工作流。",
          "200GB–500GB（如微风网络 200GB/500GB、梯子云、飞猫畅享 350GB）：适合重度 4K 流媒体、大镜像拉取或家庭多设备共用。"
        ]
      },
      {
        heading: "二、为什么有人 200GB 一周就用光了",
        paragraphs: [
          "最常见原因是误把代理模式开成了“全局（Global）”导致刷抖音、看 B 站国内区和系统更新全走了节点，或者是选用了 3x 高倍率节点下载大型安装包。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：如何根据月流量账单反推下月套餐", path: "blog/estimate-monthly-traffic-usage/index.html" },
      { label: "推荐专题：流媒体大流量套餐评估", path: "recommend/streaming/index.html" }
    ],
    sources: ["常见网页、流媒体码率与文件传输流量估算参考"]
  },
  {
    slug: "coupon-code-usage-tips",
    category: "选型避坑",
    title: "机场优惠码怎么用最划算：首次下单与续费折扣注意事项 | 一毛机场",
    desc: "整理下单机场时填写优惠码（如 weifeng90、flycat888、yxr888 等）的常见规则、适用范围与续费原价差异说明。",
    h1: "机场优惠码使用攻略：首购折扣与续费规则说明",
    kw: "机场优惠码怎么用 机场折扣码 续费原价",
    summary:
      "优惠码（Coupon Code）在结账页面输入后可直接抵扣部分金额，但需要注意它究竟是“仅限首次订单有效”还是“循环折扣（续费同价）”。",
    sections: [
      {
        heading: "一、当前收录品牌附带的参考优惠码",
        paragraphs: [
          "在来源资料中标注了优惠码的品牌包括：微风网络（`weifeng90`）、飞猫云（`flycat888`）、无忧（`wuyou666`）、闪跃（`shanyue`）、萤火虫（`firefly`）、隐形人（`yxr888`）与全球云（`tt88`）。"
        ]
      },
      {
        heading: "二、输入前确认是否循环优惠",
        paragraphs: [
          "在结账页点击“验证优惠码”后，系统会显示折后总价。如果优惠码标注为“一次性有效”，次月自动或手动续费时将恢复原价，建议核对清楚再决定周期。"
        ]
      }
    ],
    relatedLinks: [
      { label: "专题：支持优惠码的机场汇总与核验提示", path: "blog/airports-with-coupons-summary/index.html" },
      { label: "排行榜：性价比排行榜", path: "ranking/value/index.html" }
    ],
    sources: ["14 家机场公开优惠信息整理"]
  },
  {
    slug: "why-airport-accounts-get-banned",
    category: "选型避坑",
    title: "买机场被封号常见原因：共享订阅、BT 下载与异常并发排查 | 一毛机场",
    desc: "总结导致机场账号被系统自动停用的四大高危操作，教你保护个人订阅安全与合规使用习惯。",
    h1: "机场账号为什么会被封禁或限流：四大常见原因盘点",
    kw: "机场封号原因 订阅链接被封 BT下载禁令",
    summary:
      "绝大多数机场账号异常封停并非无故发生，而是因为触发了后端审计规则：订阅链接泄露给多人合用、开启 BT/PT 种子下载走代理，或高并发爬虫脚本。",
    sections: [
      {
        heading: "一、常见触发风控的四类行为",
        paragraphs: ["即使只是无心之举，以下操作也极易被上游机房或面板自动拦截："],
        bullets: [
          "1. 公开分享订阅或多人多地合租：同一账号同时从十几个不同城市 IP 登录。",
          "2. BT / P2P 版权下载：未配置直连分流导致迅雷、qBittorrent 流量穿透海外落地机房引发投诉封机。",
          "3. 滥用高并发扫描或恶意发包测试。",
          "4. 在不明第三方在线转换平台泄露原始订阅 Token。"
        ]
      },
      {
        heading: "二、账号被限制后怎么处理",
        paragraphs: [
          "一旦怀疑订阅泄露，立即登录后台点击“重置订阅地址/UUID”，并同步更新自己所有设备上的配置。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：订阅链接泄露了怎么办", path: "blog/subscription-link-leaked-fix/index.html" },
      { label: "文章：BT 下载为什么必须配置直连", path: "blog/bt-p2p-direct-rule-warning/index.html" }
    ],
    sources: ["常见代理面板审计规则与机房 AUP 条款说明"]
  },
  {
    slug: "airport-panel-subscription-fail",
    category: "选型避坑",
    title: "机场控制台打不开或订阅拉取失败的常见原因与应对方法 | 一毛机场",
    desc: "解决购买机场后官网打不开、客户端提示“更新订阅失败”或网络超时报错的实用办法。",
    h1: "机场控制台打不开或订阅更新失败怎么办",
    kw: "机场官网打不开 订阅拉取失败 机场备用域名",
    summary:
      "订阅拉取失败通常有两个原因：要么是机场原有发布域名遇到本地 DNS 屏蔽，要么是你当前客户端开了代理但旧节点已失效（死锁循环）。",
    sections: [
      {
        heading: "一、先在客户端关闭系统代理再更新订阅",
        paragraphs: [
          "如果在软件里勾选了“更新订阅时走代理”，而你当前选中的旧节点已经过期断网，就会卡死在死循环里。在 Clash Verge Rev 或 v2rayNG 中选择“不通过代理直接更新订阅”再试。"
        ]
      },
      {
        heading: "二、保存备用域名与多格式导入备用",
        paragraphs: [
          "每次成功登录机场官网后，随手把它的备用发布页或官方通知频道收藏起来。若发现电脑直连拉不到订阅，可以先切手机 5G 热点拉取后再切回 Wi-Fi。"
        ]
      }
    ],
    relatedLinks: [
      { label: "排障教程：节点全部超时 5 步排查法", path: "guides/proxy-troubleshooting/index.html" },
      { label: "教程：订阅格式不兼容与转换安全", path: "guides/subconverter-local/index.html" }
    ],
    sources: ["代理客户端常见订阅拉取报错排查笔记"]
  },

  // ==================== Cluster 2: 线路架构与网络原理 (15) ====================
  {
    slug: "vpn-vs-airport",
    category: "线路与原理",
    title: "VPN 与机场节点的本质区别：协议、路线与选型对比 | 一毛机场",
    desc: "从底层协议、流量计费方式、分流能力、客户端生态和线路架构五个角度，全面对比传统 VPN 与中文语境下的机场节点。",
    h1: "VPN 与机场节点的本质区别：协议、路线与选型对比",
    kw: "vpn机场 vpn推荐 机场节点 区别",
    summary:
      "很多人把“机场”和“VPN”混为一谈，实际上两者在网络协议、分流机制、计费模式与线路结构上有明显差异。弄清区别才能避免买到不合用场景的产品。",
    sections: [
      {
        heading: "一、协议与路由机制差异",
        paragraphs: [
          "传统商业 VPN 以系统级加密隧道为主（如 WireGuard / OpenVPN），默认接管整机流量；",
          "而代理机场则围绕应用层代理与规则分流构建，常用 VLESS、Trojan、Shadowsocks、Hysteria2 协议，搭配 Clash Verge Rev、v2rayNG 或 Shadowrocket 实现“国内直连、海外走节点”。"
        ]
      },
      {
        heading: "二、计费模式与价格结构",
        paragraphs: [
          "传统商业 VPN 常按订阅时长不限流量收费；而中文机场普遍按月分配固定流量配额（例如 100GB–500GB），并通过专线与中转节点区分价格档位，入门月付可低至 ¥4.9–¥20。"
        ]
      },
      {
        heading: "三、该如何根据需求抉择",
        paragraphs: [
          "如果你需要细粒度的国内直连与海外分流规则、多地区节点快速切换以及更灵活的月度流量价格档位（如本站收录的 14 家机场），代理机场生态会更契合日常使用习惯。"
        ]
      }
    ],
    relatedLinks: [
      { label: "推荐专题：按场景筛选合适方案", path: "recommend/index.html" },
      { label: "知识百科：TUN 模式与 VPN 隧道区别", path: "glossary/tun-mode-dns-leak/index.html" },
      { label: "品牌资料：微风网络 Breezenet 参数档案", path: "airport/breezenet/index.html" }
    ],
    sources: ["WireGuard / OpenVPN 官方技术白皮书", "Clash / sing-box 规则代理架构文档"]
  },
  {
    slug: "iepl-iplc-vs-direct",
    category: "线路与原理",
    title: "机场节点线路解析：直连、BGP 中转与 IEPL/IPLC 专线差异 | 一毛机场",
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
    sources: ["电信运营商国际政企专线公开架构说明"]
  },
  {
    slug: "what-is-bgp-transit",
    category: "线路与原理",
    title: "什么是三网 BGP 中转：为什么比单线直连更适合晚高峰 | 一毛机场",
    desc: "深入浅出解释 BGP 多线融合入口的作用，以及为什么三网（电信、联通、移动）用户连接到中转入口比直接连海外机房更稳。",
    h1: "什么是三网 BGP 中转：它如何改善跨运营商连接",
    kw: "BGP中转机场 三网优化节点 机场中转原理",
    summary:
      "BGP 中转指的是在国内机房接入电信、联通、移动等多线 BGP 带宽作为入口，让不同运营商用户就近低延迟连上国内节点，再由机房优质线路出海转发。",
    sections: [
      {
        heading: "一、为什么单线海外机房容易“挑宽带”",
        paragraphs: [
          "很多便宜的海外 VPS 只对某一条国际路由友好，比如电信走得动但移动绕路美洲，或者晚上 9 点在公网出口严重丢包。普通用户直接连过去就会体验极不稳定。"
        ]
      },
      {
        heading: "二、BGP 多线入口解决的是“第一公里”",
        paragraphs: [
          "国内三网 BGP 服务器通过 BGP 协议自动把电信、联通、移动访客引导至各自最快的接入点，然后机房内部通过大带宽跨境通道接驳海外落地机。这就是为什么全球云、梯子云、飞猫云等中转优化方案在跨网兼容上比纯直连更均衡。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：直连、BGP 中转与 IEPL/IPLC 专线差异", path: "blog/iepl-iplc-vs-direct/index.html" },
      { label: "品牌资料：全球云中转优化架构", path: "airport/quanqiuyun/index.html" }
    ],
    sources: ["BGP 边界网关协议多线机房基础原理"]
  },
  {
    slug: "cn2-gia-as9929-cmin2-explained",
    category: "线路与原理",
    title: "电信 CN2 GIA、联通 AS9929 与移动 CMIN2 对节点质量的影响 | 一毛机场",
    desc: "拆解三大基础运营商的高端国际精品网路由编号（CN2 GIA、9929、CMIN2）含义，看懂它们与普通民用宽带出海路径的差别。",
    h1: "看懂精品国际路由：CN2 GIA、AS9929 与 CMIN2 解析",
    kw: "CN2 GIA机场 AS9929节点 CMIN2线路",
    summary:
      "除了 IEPL/IPLC 内网专线之外，部分公网优化线路会采购电信 CN2 GIA、联通 AS9929 或移动 CMIN2 等高优先级国际路由，以减少民用网 163 骨干网在高峰期的拥堵。",
    sections: [
      {
        heading: "一、三大运营商精品出海路由对应关系",
        paragraphs: ["不同宽带用户对应的优质回程/去程路由名称各不相同："],
        bullets: [
          "中国电信：普通民用网走 AS4134（163 网），高端商业路由为 AS4809（CN2 GT / CN2 GIA，其中 GIA 拥堵最低）。",
          "中国联通：普通网为 AS4837，高端精品网为 AS9929（CUII）。",
          "中国移动：普通出海经常绕路，优化精品网为 CMIN2（AS58807）。"
        ]
      },
      {
        heading: "二、为什么普通用户没必要死磕单一路由名字",
        paragraphs: [
          "现代机场通常采用多入口中转或专线承载全部运营商流量，已经把复杂路由调度屏蔽在后端。选型时更重要的是实际试用或看是否属于专线/多线优化架构。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么同一家机场不同地区用户体感速度差很多", path: "blog/why-speed-differs-by-region-isp/index.html" },
      { label: "知识百科：IEPL 与 IPLC 专线解析", path: "glossary/iepl-iplc/index.html" }
    ],
    sources: ["中国三大运营商公开 AS 自治域编号资料"]
  },
  {
    slug: "why-peak-hours-8pm-11pm-slow",
    category: "线路与原理",
    title: "为什么晚上 8 点到 11 点机场容易变慢：晚高峰拥堵原理解析 | 一毛机场",
    desc: "从国际出口带宽峰值、共用节点并发与运营商 QoS 限速三个角度，解释为什么白天跑满宽带而晚高峰却出现转圈卡顿。",
    h1: "晚高峰（20:00–23:00）节点变慢的三大底层原因",
    kw: "晚高峰梯子慢 晚上机场卡顿 跨境出口拥堵",
    summary:
      "晚上 8 点到 11 点是家庭宽带集中用网时段，国际出口拥堵、同节点并发人数暴增以及部分运营商对高流量 UDP 的限速策略叠加，造成晚高峰与白天体验截然不同。",
    sections: [
      {
        heading: "一、民用国际出口物理拥堵",
        paragraphs: [
          "普通直连线路与民用出口共享带宽，到了晚上全网看视频、打游戏和跨国流量同时涌入，丢包率会在几分钟内飙升，TCP 重传导致网页打开变慢。"
        ]
      },
      {
        heading: "二、节点共享并发与专线应对能力",
        paragraphs: [
          "如果机场在单台落地上承载了过多低价用户，晚高峰 CPU 或端口跑满也会拖垮速率。相比之下，IEPL/IPLC 专线由于不经过公网拥堵点且带宽独立预留，理论抗波动能力明显好于普通直连。"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：稳定性评估排行榜", path: "ranking/stable/index.html" },
      { label: "推荐专题：高端专线方案评估", path: "recommend/premium/index.html" }
    ],
    sources: ["TCP 拥塞控制与跨境公网高峰期波动原理"]
  },
  {
    slug: "ping-latency-vs-bandwidth-jitter",
    category: "线路与原理",
    title: "延迟（Ping）低就一定快吗：看懂带宽、丢包率与抖动（Jitter） | 一毛机场",
    desc: "纠正“只看 Clash 里绿色的毫秒数选节点”的常见误区，讲解 TCP/UDP 测速延迟、丢包率与实际看 4K 视频吞吐量之间的关系。",
    h1: "别只看 Ping 值选节点：看懂延迟、丢包率与抖动",
    kw: "节点延迟低但卡顿 Ping值与带宽 丢包率抖动",
    summary:
      "客户端里测出的 40ms 延迟只代表单次握手往返时间，不等于下载带宽。一个 40ms 但丢包率 15% 的节点，看视频远不如一个 130ms 但零丢包的节点流畅。",
    sections: [
      {
        heading: "一、为什么“延迟很低”网页还是转圈",
        paragraphs: [
          "如果路由只把小包优先放行而大包严重丢包，或者中转服务器带宽已被占满，测延迟的轻量探测包能快速返回绿色数字，但真正加载图片与视频分片时就会卡住。"
        ]
      },
      {
        heading: "二、正确挑节点的实用经验",
        paragraphs: [
          "优先选地理距离近且稳定（香港、台湾、日本、新加坡），不要只盯最低的毫秒数；遇到同地区多个节点（如香港 01/02/03），若 01 卡顿直接换 02 或日本节点，往往能避开单机拥堵。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么不建议单靠 Speedtest 测速选机场", path: "blog/why-not-rely-solely-on-speedtest/index.html" },
      { label: "教程：Shadowrocket 测速方法与节点筛选", path: "guides/ios-shadowrocket-rules/index.html" }
    ],
    sources: ["网络吞吐量（BDP 带宽延迟积）基础理论"]
  },
  {
    slug: "landing-ip-native-vs-broadcast",
    category: "线路与原理",
    title: "节点落地 IP 是什么：原生 IP、广播 IP 与双 ISP 住宅 IP 的差别 | 一毛机场",
    desc: "通俗说明机场“落地机”IP 的三种常见属性，以及它们对 Netflix 流媒体区域识别和 ChatGPT/Claude 风控的不同影响。",
    h1: "看懂机场落地 IP：原生 IP、广播 IP 与双 ISP 区别",
    kw: "原生IP机场 广播IP 双ISP落地 流媒体IP",
    summary:
      "所谓“落地 IP”，就是你在海外网站眼里最终呈现的访问来源 IP。IP 所属机构登记地与机房物理位置一致叫原生 IP，跨国调拨过来的叫广播 IP。",
    sections: [
      {
        heading: "一、三种落地 IP 属性含义",
        paragraphs: ["不同用途对 IP 纯净度和类型要求区别很大："],
        bullets: [
          "原生 IP（Native IP）：IP 注册所属国家与机房实际所在国家一致，流媒体版权库识别准确度更高。",
          "广播 IP（Announced IP）：服务商把别国注册的 IP 段通过 BGP 广播到当前机房，常被视频平台误判到其他地区。",
          "双 ISP / 住宅 IP：ASN 归属信息偏向当地电信运营商而非纯机房数据中心（IDC），在面对 AI 或电商严苛风控时更有优势。"
        ]
      },
      {
        heading: "二、不要迷信标题宣传，注意实测边界",
        paragraphs: [
          "即使号称原生或双 ISP，只要同时在线人数过多，同样可能被风控系统标记。因此本站对所有未在本站实测的解锁与风控项均标为待本地验证。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么美国节点仍提示所在地区不可用", path: "blog/us-node-region-unavailable-fix/index.html" },
      { label: "推荐专题：AI 服务访问风控要点", path: "recommend/ai/index.html" }
    ],
    sources: ["BGP IP 注册信息（WHOIS / ASN）公开技术规范"]
  },
  {
    slug: "why-speed-differs-by-region-isp",
    category: "线路与原理",
    title: "为什么同一家机场不同地区、不同宽带的用户体感速度差很多 | 一毛机场",
    desc: "分析电信、联通、移动与广电宽带在各省市国际出口网关差异，说明为什么别人的“神仙测速图”到你家里未必一样。",
    h1: "为什么同一家机场，别人飞快而你却卡顿？",
    kw: "机场不同宽带速度差异 电信联通移动梯子",
    summary:
      "国内不同省份、不同运营商甚至小区光猫 QoS 对各个中转机房的接入路由完全不同，因此“甲之蜜糖、乙之砒霜”在机场圈极其常见。",
    sections: [
      {
        heading: "一、三大变量决定你的最终体验",
        paragraphs: [
          "1. 运营商跨网互联：比如华南移动连香港与东北联通连日本路径天然不同；2. 晚高峰地方城域网抽风；3. 家中路由器性能与 Wi-Fi 5G/2.4G 频段干扰。"
        ]
      },
      {
        heading: "二、为什么本站拒绝发布虚构“通用跑分榜”",
        paragraphs: [
          "任何在单一测试环境下录得的 500Mbps 截图都无法代表全国所有宽带的真实体验。最可靠的办法永远是看清结构与价格后，先买最短月付在自己常用 Wi-Fi 和手机 5G 下亲自验证。"
        ]
      }
    ],
    relatedLinks: [
      { label: "编辑政策：为什么本站严禁虚构跑分", path: "editorial-policy/index.html" },
      { label: "排行榜：低预算入门月付对比", path: "ranking/budget/index.html" }
    ],
    sources: ["一毛机场编辑政策与跨运营商路由常识"]
  },
  {
    slug: "entry-relay-vs-exit-node",
    category: "线路与原理",
    title: "机场入口与落地分离架构解析：中转机和落地机分别起什么作用 | 一毛机场",
    desc: "讲解现代机场普遍采用的“国内入口中转 + 海外落地机房”双段架构，说明这种设计如何兼顾稳定性与多地区切换。",
    h1: "揭秘机场双段架构：入口中转机与海外落地机分工",
    kw: "机场入口与落地机 中转架构原理",
    summary:
      "现代成熟机场很少用一台海外 VPS 直接硬扛所有用户连接，而是分成“负责跨境稳定接入的入口/专线”和“负责提供各国 IP 与解锁的落地机”两层协作。",
    sections: [
      {
        heading: "一、入口中转层（负责把流量稳妥送出去）",
        paragraphs: [
          "用户客户端连接的是国内入口服务器或专线入口，这一段承担加密握手抗干扰与跨境低丢包传输，决定你的延迟和断流率。"
        ]
      },
      {
        heading: "二、海外落地层（负责目标网站出口身份）",
        paragraphs: [
          "流量出了境之后，中转机再将其转发给香港、日本、美国、英国等海外落地机，由落地机向目标网站发起访问。落地机决定你看到的地区库、AI 可用性与流媒体解锁状态。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：什么是三网 BGP 中转", path: "blog/what-is-bgp-transit/index.html" },
      { label: "文章：看懂落地原生 IP 与广播 IP", path: "blog/landing-ip-native-vs-broadcast/index.html" }
    ],
    sources: ["分布式代理转发与隧道落地常规架构说明"]
  },
  {
    slug: "node-multiplier-billing-explained",
    category: "线路与原理",
    title: "节点名称里的“倍率 0.5x / 1x / 2x / 3x”究竟是怎么扣费的 | 一毛机场",
    desc: "用具体数值演示不同节点倍率对套餐可用流量的放大或缩减效果，教你避免开着高倍率节点下载大文件瞬间耗尽配额。",
    h1: "节点倍率 0.5x、1x 与 3x 到底如何影响套餐扣费",
    kw: "机场倍率怎么算 高倍率节点扣费",
    summary:
      "倍率是面板用来平衡线路采购成本的计费因子。在连接高倍率节点（如 2x、3x）前必须明白：下载 10GB 文件会从你的套餐总额里直接划走 20GB 到 30GB。",
    sections: [
      {
        heading: "一、不同倍率节点的常见用途",
        paragraphs: [
          "0.2x–0.5x 低倍率节点多用于普通直连下载，省流量；1x 标准倍率适合 90% 的日常使用；2x 及以上高倍率一般出现在成本极高的特殊专线或小众解锁节点上。"
        ]
      },
      {
        heading: "二、如何在客户端一眼识别倍率",
        paragraphs: [
          "查看节点名称末尾通常会有 `[1x]`、`[x2]`、`倍率:1.5` 等标识。同时建议在主力机场挑选 1x 节点即可；本站整理的 14 家机场单 GB 核算表均默认按 1x 基准计算。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：节点倍率与流量计算规则", path: "glossary/traffic-multiplier/index.html" },
      { label: "文章：性价比机场怎么算", path: "blog/cost-per-gb-guide/index.html" }
    ],
    sources: ["代理节点倍率计费通用规则"]
  },
  {
    slug: "why-not-rely-solely-on-speedtest",
    category: "线路与原理",
    title: "为什么不建议把测速网站（Speedtest）结果当作唯一选机场标准 | 一毛机场",
    desc: "剖析第三方测速图可能存在的时段偏差、测速节点优待与并发限制，教你结合真实网页与视频加载评估节点。",
    h1: "别被测速图带偏：为什么 Speedtest 跑分不能代表全部体验",
    kw: "机场测速靠谱吗 Speedtest跑分误区",
    summary:
      "测速软件只测几秒钟内的多线程大文件突发极限，而且许多机场对常用测速域名有专门策略或空闲时段测试加成，与你晚高峰连续看视频或开 AI 对话的真实体验并不等价。",
    sections: [
      {
        heading: "一、测速图容易掩盖的三个问题",
        paragraphs: [
          "1. 时间偏差：凌晨 3 点测出来的 800Mbps 无法说明晚上 9 点是否卡顿；2. 突发限速：部分线路前 5 秒给高并发突发，持续传输 1 分钟后降速；3. 小包响应：网页打开速度取决于 TLS 握手与 DNS 解析首字节时间，而非最大带宽。"
        ]
      },
      {
        heading: "二、更科学的自我验证方式",
        paragraphs: [
          "自己用月付套餐试用时，重点在晚上 20:30–22:30 连续打开多标签海外网页、拖动 1080P/4K 视频进度条以及尝试 AI 流式输出，看是否会突然卡停。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：看懂延迟、丢包率与抖动", path: "blog/ping-latency-vs-bandwidth-jitter/index.html" },
      { label: "编辑政策：本站透明核验标准", path: "editorial-policy/index.html" }
    ],
    sources: ["一毛机场测试方法论科普"]
  },
  {
    slug: "ipv6-airport-nodes-compatibility",
    category: "线路与原理",
    title: "IPv6 对机场节点连接有没有帮助：现状与兼容性分析 | 一毛机场",
    desc: "解答开启本地宽带 IPv6 后是否能加速机场连接、可能遇到的双栈 DNS 泄漏风险以及在客户端中的正确开关建议。",
    h1: "本地宽带开启 IPv6 对使用机场节点有什么影响",
    kw: "IPv6机场连接 双栈DNS泄露 关闭IPv6",
    summary:
      "目前国内绝大多数机场入口仍以 IPv4 为主；如果客户端没有妥善接管 IPv6 出站或本地存在 IPv6 DNS 泄露，开启 IPv6 反而可能引发部分海外站点加载缓慢或分流失效。",
    sections: [
      {
        heading: "一、为什么有时关闭客户端 IPv6 反而更稳",
        paragraphs: [
          "许多海外落地服务器或分流规则对 IPv6 的支持不如 IPv4 完善，当系统优先尝试 IPv6 解析却无法连通时，需要等待几秒超时回退到 IPv4，表现为网页“卡顿 3 秒才出来”。"
        ]
      },
      {
        heading: "二、Clash / Mihomo 里的建议设置",
        paragraphs: [
          "若你的机场未明确宣传提供双栈 IPv6 专线，在客户端设置中保持默认 `ipv6: false`（由本地环境稳定走 IPv4 隧道）通常兼容性更好。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：TUN 模式与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" },
      { label: "排障教程：节点超时 5 步排查法", path: "guides/proxy-troubleshooting/index.html" }
    ],
    sources: ["Happy Eyeballs (RFC 8305) 与代理双栈兼容说明"]
  },
  {
    slug: "campus-corporate-network-protocols",
    category: "线路与原理",
    title: "校园网与公司内网环境下选哪种机场协议更容易连通 | 一毛机场",
    desc: "分析高校校园网和企业防火墙常见端口封锁特点，对比 Trojan/VLESS（TCP 443）与 Hysteria2（UDP）在严格内网下的适用性。",
    h1: "校园网与企业内网环境下，怎么挑抗拦截机场协议",
    kw: "校园网梯子连不上 公司内网代理协议 Trojan 443",
    summary:
      "严格的企业防火墙或学校网关常会阻断未知 UDP 端口或非标准协议特征。在这种环境下，基于标准 TCP 443 端口的 Trojan 或 VLESS 协议往往比纯 UDP 协议更容易穿透。",
    sections: [
      {
        heading: "一、避开被严格限制的 UDP 通道",
        paragraphs: [
          "很多公司 IT 策略只放行 HTTP(80) 与 HTTPS(443) 出站 TCP 流量，或者对大量 UDP 数据包限速丢弃。此时基于 QUIC/UDP 的 Hysteria2 容易连接失败，建议切换成 Trojan 或 VLESS（推荐微风网络、暮光网络、萤火虫、跨界、飞V 等支持这两类协议的品牌）。"
        ]
      },
      {
        heading: "二、先确认内网是否要求网页认证",
        paragraphs: [
          "每次连上校园网需要先完成浏览器网页认证再开启代理客户端，否则代理隧道会直接拦截认证跳转页面。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：VLESS、Trojan 与 Hysteria2 协议怎么选", path: "blog/hysteria2-protocol-guide/index.html" },
      { label: "专题：支持 VLESS/Hysteria2 的机场汇总", path: "blog/vless-hysteria2-airports-list/index.html" }
    ],
    sources: ["企业防火墙端口策略与 TLS 443 传输特性说明"]
  },
  {
    slug: "port-change-and-uuid-reset",
    category: "线路与原理",
    title: "机场节点经常提示端口变更或重置 UUID 是怎么回事 | 一毛机场",
    desc: "解释为什么需要定期更新订阅链接、机场后台自动轮换节点端口与域名的技术原因，以及如何设置自动更新。",
    h1: "为什么机场节点有时会换端口或需要更新订阅",
    kw: "机场节点换端口 更新订阅原因 UUID重置",
    summary:
      "服务商后台更新端口、迁移中转入口机房或做负载扩容时，旧配置里的 IP 和端口就会失效。只要在客户端重新点一次“更新订阅”，就能自动拉回最新参数。",
    sections: [
      {
        heading: "一、日常维护与风控防御需求",
        paragraphs: [
          "入口服务器更换 IP、新上线低负载线路或修复个别地区连通波动，都会通过修改远端订阅文件内容下发。手动修改单个节点往往无效，必须整体刷新订阅。"
        ]
      },
      {
        heading: "二、养成开启 24 小时自动更新的习惯",
        paragraphs: [
          "在 Clash Verge Rev、Shadowrocket 或 Clash Meta 中都可以设置订阅自动更新间隔（推荐 12–24 小时），平时基本无需手动干预。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：机场订阅拉取失败怎么解决", path: "blog/airport-panel-subscription-fail/index.html" },
      { label: "知识百科：订阅链接与 Clash 分流原理", path: "glossary/clash-subscription/index.html" }
    ],
    sources: ["订阅式节点自动下发管理机制说明"]
  },
  {
    slug: "traffic-reset-date-rules",
    category: "线路与原理",
    title: "机场流量重置日怎么算：自然月 1 号重置 vs 购买日周期重置 | 一毛机场",
    desc: "买之前没看清流量重置规则导致月中下单月底只用半个月？讲解机场常见的三种流量清零周期计算方式。",
    h1: "机场流量重置规则解析：1 号重置还是按购买日顺延",
    kw: "机场流量重置日 流量清零规则 月付怎么算时间",
    summary:
      "不同机场面板的流量重置策略主要分三种：每月 1 号统一重置、按购买日期对应日顺延（如 15 号买下月 15 号重置）以及每 30 天滚动清零。买前了解能避免月底刚买就清零的误会。",
    sections: [
      {
        heading: "一、常见重置规则对消费的影响",
        paragraphs: [
          "如果是“按购买日对应重置”，不管你几号下单都是完整一个周期配额；如果是“每月 1 号重置”，在 28 号买可能只有 3 天使用期但下个月 1 号立即满血恢复（部分面板会按剩余天数折算首月价格）。"
        ]
      },
      {
        heading: "二、购买后第一时间在面板核对",
        paragraphs: [
          "下单后可在控制面板首页查看“距离下次流量重置还有 X 天”以及“套餐到期时间”，合理安排当月高清视频下载节奏。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：月流量 60GB–500GB 各自够干什么", path: "blog/how-much-traffic-60gb-to-500gb/index.html" },
      { label: "文章：如何按上月流量账单反推下月套餐", path: "blog/estimate-monthly-traffic-usage/index.html" }
    ],
    sources: ["主流代理订阅面板流量重置逻辑说明"]
  },

  // ==================== Cluster 3: 协议与客户端生态 (12) ====================
  {
    slug: "shadowsocks-2026-still-safe",
    category: "协议与客户端",
    title: "Shadowsocks（SS）在 2026 年还安全可用吗：AEAD 与专线配合解析 | 一毛机场",
    desc: "客观看待老牌轻量协议 Shadowsocks 在现代网络中的定位：为什么很多 IEPL/IPLC 纯专线机场依然保留 SS 并配合 AEAD 加密。",
    h1: "Shadowsocks 协议过时了吗？专线配合与安全现状解析",
    kw: "Shadowsocks还安全吗 SS协议 2026机场协议",
    summary:
      "Shadowsocks 在直连公网环境下容易被特征识别，但在 IEPL/IPLC 专线内网传输场景中，由于通信不直接暴露于常规公网阻断路径，SS 凭借极低的加密开销与手机省电特性依然被广泛保留。",
    sections: [
      {
        heading: "一、公网直连与专线承载下的 SS 完全不同",
        paragraphs: [
          "早期 SS 容易失联大多发生在普通公网直连机房上。而像隐形人、灵猫、闪跃、跨界等依托 IPLC/IEPL 专线的服务依然默认下发 Shadowsocks 节点，原因在于跨网隧道本身已由专线承载，SS 轻量协议在手机端耗电更少、响应更快。"
        ]
      },
      {
        heading: "二、确认采用现代 AEAD 加密算法",
        paragraphs: [
          "确保节点使用的是 `aes-128-gcm`、`chacha20-ietf-poly1305` 或新版 `2022-blake3` 加密套件，远离早已废弃的旧弱加密方法。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：VLESS、Trojan 与 Hysteria2 协议对比", path: "glossary/vless-trojan-hysteria2/index.html" },
      { label: "品牌资料：跨界全专线 Shadowsocks 方案", path: "airport/kuajiecloud/index.html" }
    ],
    sources: ["Shadowsocks AEAD / SIP022 加密规范"]
  },
  {
    slug: "trojan-protocol-advantages",
    category: "协议与客户端",
    title: "Trojan 协议为什么至今仍是机场主流选择：TLS 伪装与兼容性分析 | 一毛机场",
    desc: "剖析 Trojan 协议依靠标准 TLS 加密模拟 HTTPS 流量的核心思想，以及为什么它全平台兼容性极高。",
    h1: "Trojan 协议深度解读：为什么至今仍是稳定主力协议",
    kw: "Trojan协议优点 TLS伪装 机场主流协议",
    summary:
      "Trojan 的核心理念不是自己发明复杂混淆，而是直接把代理流量包裹在标准 HTTPS（TLS 1.3）连接之中，几乎所有现代桌面、手机和路由器客户端都原生支持。",
    sections: [
      {
        heading: "一、为什么 Trojan 稳定且省心",
        paragraphs: [
          "TLS 流量是全互联网占比最高的基础加密流量。Trojan 节点在防火墙眼中外观与正常访问 HTTPS 网站高度一致，遇到认证失败时还会回落显示正常网页内容。"
        ]
      },
      {
        heading: "二、代表支持品牌与客户端匹配",
        paragraphs: [
          "本站收录的微风网络、飞猫云、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云、全球云均支持 Trojan 协议，无论你用 Clash Verge Rev、v2rayNG 还是 Shadowrocket 都无需折腾内核版本。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：校园网与企业内网选什么协议好", path: "blog/campus-corporate-network-protocols/index.html" },
      { label: "品牌资料：灵动云 Trojan 方案", path: "airport/lingdongcloud/index.html" }
    ],
    sources: ["Trojan 协议官方白皮书与 TLS 1.3 标准"]
  },
  {
    slug: "vless-reality-protocol-guide",
    category: "协议与客户端",
    title: "VLESS 与 Reality 协议科普：为什么越来越多新机场主推 VLESS | 一毛机场",
    desc: "讲解无状态轻量协议 VLESS 相比 VMess 的改进点，以及结合 XTLS/Reality 后在减少重复加密开销与降低证书维护难度上的优势。",
    h1: "VLESS 与 Reality 协议解析：新一代轻量化传输主力",
    kw: "VLESS协议 Reality协议 VLESS和VMess区别",
    summary:
      "VLESS 舍弃了 VMess 繁琐的二次加密和严格时间校验开销，转而依赖外层 TLS 或 Reality 伪装，速度更快且现代客户端（Mihomo、sing-box、Xray）均已原生支持。",
    sections: [
      {
        heading: "一、VLESS 相比老协议的核心进步",
        paragraphs: [
          "减少重复加解密意味着在手机芯片和低性能软路由上 CPU 占用更低、吞吐上限更高。这也是暮光网络、微风网络、萤火虫、浪网 WaveNet 与全球云等主推 VLESS 的主要原因。"
        ]
      },
      {
        heading: "二、使用 VLESS 节点需要什么客户端",
        paragraphs: [
          "不要使用早已停止维护的老版原版 Clash（Premium），请确保使用 **Mihomo（Clash Meta）内核**（如 Clash Verge Rev、FlClash、CMFA）或 **v2rayNG / Shadowrocket / sing-box** 最新版。"
        ]
      }
    ],
    relatedLinks: [
      { label: "教程：Windows Clash Verge Rev 安装配置", path: "guides/windows/index.html" },
      { label: "文章：什么是 Mihomo（Clash Meta）内核", path: "blog/what-is-mihomo-core/index.html" }
    ],
    sources: ["Project X / Xray-core VLESS & REALITY 官方文档"]
  },
  {
    slug: "hysteria2-protocol-guide",
    category: "协议与客户端",
    title: "Hysteria2 协议优缺点全解析：弱网提速与运营商 UDP QOS 限制 | 一毛机场",
    desc: "全面剖析基于 QUIC（UDP）的 Hysteria2 协议原理：为什么在家庭高丢包宽带上速度惊人，以及为什么某些地区会遭到 UDP 限速。",
    h1: "Hysteria2 协议全解析：弱网神器还是易受 UDP 限速影响？",
    kw: "Hysteria2协议优缺点 QUIC代理 UDP QOS限速",
    summary:
      "Hysteria2 放弃了传统的 TCP 拥塞控制，改用修改版 QUIC 在 UDP 上暴力维持传输速率，在跨洋高丢包环境下表现抢眼；但若当地宽带对 UDP 严厉限速，则应回退到 Trojan/VLESS。",
    sections: [
      {
        heading: "一、为什么弱网下 Hysteria2 更快",
        paragraphs: [
          "传统 TCP 一旦发生少量丢包就会立刻把发送窗口减半；Hysteria2 通过自定义带宽声明（Brutal 拥塞控制）主动维持预定速率发送，减少跨海高延迟链路的速度雪崩。"
        ]
      },
      {
        heading: "二、哪些情况不适合强开 Hysteria2",
        paragraphs: [
          "如果你所在城市或校园网/企业网对大流量 UDP 包直接丢弃或限速 1Mbps，就会出现连得上但打不开网页的现象。此时切换到同机场提供的 Trojan 或 Shadowsocks 节点即可恢复。"
        ]
      }
    ],
    relatedLinks: [
      { label: "品牌资料：隐形人（支持 SS/Trojan/Hysteria2）", path: "airport/yinxingren/index.html" },
      { label: "教程：Android Hiddify (sing-box) 配置", path: "guides/android-hiddify/index.html" }
    ],
    sources: ["Aperture / Hysteria2 官方协议架构文档（v2.hysteria.network）"]
  },
  {
    slug: "wireguard-vs-airport-protocols",
    category: "协议与客户端",
    title: "WireGuard 与机场代理协议对比：适用场景与各自短板 | 一毛机场",
    desc: "对比系统级隧道协议 WireGuard 与机场常用应用代理协议（VLESS/Trojan/SS）在加密结构、分流粒度与抗特征识别上的差异。",
    h1: "WireGuard 与机场常用协议对比：各自适合什么场景",
    kw: "WireGuard对比VLESS WireGuard翻墙缺点 代理协议差异",
    summary:
      "WireGuard 代码极简、内核级性能极强，广泛用于企业内网组网与商业 VPN；但由于其 UDP 数据包特征较为明显且本身不做域名规则分流，在中文复杂网络环境下通常不如 Trojan/VLESS 灵活。",
    sections: [
      {
        heading: "一、性能与分流灵活度对比",
        paragraphs: [
          "WireGuard 建立的是纯 IP 层三层隧道，适合组网打通公司内网；而 VLESS/Trojan 配合 Clash 规则分流可以在毫秒间判断不同域名走国内还是海外，不浪费任何带宽。"
        ]
      },
      {
        heading: "二、普通用户的选择建议",
        paragraphs: [
          "如果你是日常访问海外资讯、AI 与流媒体，建议直接选择支持 Clash/Shadowrocket 订阅的 VLESS/Trojan/SS 机场体系。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：VPN 与机场节点的本质区别", path: "blog/vpn-vs-airport/index.html" },
      { label: "知识百科：TUN 模式与 VPN 隧道区别", path: "glossary/tun-mode-dns-leak/index.html" }
    ],
    sources: ["WireGuard 白皮书与代理协议对比说明"]
  },
  {
    slug: "windows-clash-clients-compare",
    category: "协议与客户端",
    title: "Clash Verge Rev、FlClash 与 Clash Nyanpasu 桌面端对比怎么选 | 一毛机场",
    desc: "横向对比目前 Windows/macOS 上最主流的三款开源 Mihomo 图形客户端：Clash Verge Rev、FlClash 与 Clash Nyanpasu。",
    h1: "Windows 桌面端三款主流 Clash 客户端对比与推荐",
    kw: "Clash Verge Rev对比FlClash Clash Nyanpasu哪个好",
    summary:
      "三款软件都是免费开源项目且底层均支持最新的 Mihomo 内核：新手稳妥选 Clash Verge Rev；需要 Windows/Android 同界面与 WebDAV 同步选 FlClash；喜欢频繁折腾多内核与脚本覆写可选 Nyanpasu。",
    sections: [
      {
        heading: "一、功能定位与适用人群差异",
        paragraphs: ["根据自己平时的使用习惯挑选即可，订阅链接在三者间完全通用："],
        bullets: [
          "Clash Verge Rev：基于 Tauri 构建，内存占用相对克制，TUN 服务模式引导成熟，中文社区教程最多。",
          "FlClash：基于 Flutter 开发，跨手机与桌面端界面几乎一模一样，内置 WebDAV 云端备份适合多设备党。",
          "Clash Nyanpasu：UI 风格更现代化，内置多种内核版本直接切换，适合进阶玩家调试配置。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Windows 教程：Clash Verge Rev 安装配置", path: "guides/windows/index.html" },
      { label: "Windows 教程：FlClash 安装配置", path: "guides/windows-flclash/index.html" },
      { label: "Windows 教程：Clash Nyanpasu 安装配置", path: "guides/windows-clash-nyanpasu/index.html" }
    ],
    sources: ["三款开源桌面端仓库发布特性对比"]
  },
  {
    slug: "android-clients-compare",
    category: "协议与客户端",
    title: "Android 端 v2rayNG、Clash Meta 与 Hiddify 怎么选 | 一毛机场",
    desc: "帮助安卓手机用户搞清楚 v2rayNG、Clash Meta for Android（CMFA）和 Hiddify 各自适合哪种订阅格式与使用习惯。",
    h1: "安卓代理软件怎么选：v2rayNG、Clash Meta 与 Hiddify 对比",
    kw: "安卓梯子软件对比 v2rayNG还是ClashMeta Hiddify安卓",
    summary:
      "用 Clash 订阅且重视国内/海外精细策略组选 Clash Meta；追求极致轻省后台内存或使用通用 Base64 订阅选 v2rayNG；想要默认开箱即用 Hysteria2 选 Hiddify。",
    sections: [
      {
        heading: "一、三款开源客户端特点速览",
        paragraphs: ["全部免费开源，切勿在非正规渠道购买所谓“付费破解版”："],
        bullets: [
          "v2rayNG：体积最小、后台耗电低，支持 VLESS/Trojan/SS/Hysteria2，但不直接解析 Clash YAML 规则文件。",
          "Clash Meta (CMFA)：完整兼容机场下发的 Clash 策略组（自动选择、流媒体分组、故障转移）。",
          "Hiddify：基于 sing-box 内核，只需把地区设为 China 即可自动分流，界面现代。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Android 教程：v2rayNG 导入订阅", path: "guides/android/index.html" },
      { label: "Android 教程：Clash Meta 配置指南", path: "guides/android-clash-meta/index.html" },
      { label: "Android 教程：Hiddify 客户端配置", path: "guides/android-hiddify/index.html" }
    ],
    sources: ["Android 开源代理客户端特性对比"]
  },
  {
    slug: "ios-clients-compare",
    category: "协议与客户端",
    title: "iOS 端 Shadowrocket、Stash 与 Loon 的定位与功能对比 | 一毛机场",
    desc: "全面比较 iPhone/iPad 上最常用的三款付费代理工具：小火箭 Shadowrocket、Stash 与 Loon 的价格与上手门槛。",
    h1: "iOS 客户端对比：Shadowrocket、Stash 与 Loon 怎么选",
    kw: "Shadowrocket对比Stash Loon和Shadowrocket区别 iOS梯子软件",
    summary:
      "新手与绝大多数用户买 Shadowrocket（$2.99 一次性买断，价格最低、协议最全）就完全够用；重度依赖 Clash YAML 规则覆写选 Stash；喜欢模块插件与本地调试选 Loon。",
    sections: [
      {
        heading: "一、价格与生态覆盖对比",
        paragraphs: ["三款软件均需使用海外区 App Store 账号一次性付费或内购解锁："],
        bullets: [
          "Shadowrocket（约 $2.99）：性价比最高，兼容几乎全部协议与主流订阅格式，教程最丰富。",
          "Stash（约 $3.99 起）：专门面向 Clash 生态，完美还原电脑端 Clash 策略组逻辑与覆写能力。",
          "Loon（约 $5.99 起）：在规则分流、插件脚本与网络请求调试方面体验细腻。"
        ]
      }
    ],
    relatedLinks: [
      { label: "iOS 教程：Shadowrocket 订阅配置", path: "guides/ios/index.html" },
      { label: "iOS 教程：Stash 覆写配置", path: "guides/ios-stash/index.html" },
      { label: "iOS 教程：Loon 分流入门", path: "guides/ios-loon/index.html" }
    ],
    sources: ["App Store 三款工具公开功能介绍"]
  },
  {
    slug: "what-is-mihomo-core",
    category: "协议与客户端",
    title: "什么是 Mihomo（Clash Meta）内核：为什么它取代了原版 Clash | 一毛机场",
    desc: "科普 Clash 内核的演进历史，解释为什么现在的新机场订阅都会要求用户升级到 Mihomo（原 Clash Meta）内核。",
    h1: "什么是 Mihomo 内核：它与传统 Clash 有何不同",
    kw: "Mihomo内核 Clash Meta是什么 原版Clash停止维护",
    summary:
      "原版 Clash 闭源与开源核心已在 2023 年底停止更新，后续社区由基于 Clash Meta 发展而来的 Mihomo 全面接棒，并加入了 VLESS Reality、Hysteria2 与高性能规则集支持。",
    sections: [
      {
        heading: "一、如果不换新内核会遇到什么报错",
        paragraphs: [
          "老旧原版 Clash 内核不认识 `vless` 与 `hysteria2` 字段。如果用老客户端导入包含这些新协议的机场订阅，软件会直接提示配置解析错误或节点全部无法显示。"
        ]
      },
      {
        heading: "二、目前哪些软件内置了 Mihomo 内核",
        paragraphs: [
          "包括 Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Meta for Android 以及 OpenClash（Meta 模式）均默认搭载了最新的 Mihomo 内核。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Linux 教程：使用 Mihomo 守护进程", path: "guides/linux-clash-mihomo/index.html" },
      { label: "Windows 教程：Clash Verge Rev 安装配置", path: "guides/windows/index.html" }
    ],
    sources: ["MetaCubeX/mihomo 开源项目发布说明"]
  },
  {
    slug: "sing-box-vs-xray-core",
    category: "协议与客户端",
    title: "sing-box 与 Xray 内核差异解析：普通用户需要关心吗 | 一毛机场",
    desc: "介绍开源代理界两大底层核心 Xray-core 与 sing-box 的定位异同，以及普通用户在选软件时的实际选择标准。",
    h1: "sing-box 与 Xray 内核有什么区别：选软件时怎么看",
    kw: "sing-box和Xray区别 代理内核对比",
    summary:
      "Xray 擅长 VLESS/REALITY 等协议的精细化开发；sing-box 则定位为“全能统一路由平台”，同时原生支持 Clash-like 规则集、Hysteria2 与 WireGuard，且内存占用通常更小。",
    sections: [
      {
        heading: "一、普通用户不用死记底层差异",
        paragraphs: [
          "只要客户端本身支持你的机场所用的协议（比如 v2rayN 已经支持同时调用 Xray 与 sing-box 内核），日常体验几乎没有感知差异；软路由等小内存硬件可优先考虑 sing-box。"
        ]
      }
    ],
    relatedLinks: [
      { label: "通用教程：sing-box 基础配置入门", path: "guides/sing-box/index.html" },
      { label: "Windows 教程：v2rayN 下载与设置", path: "guides/windows-v2rayn/index.html" }
    ],
    sources: ["SagerNet/sing-box 与 XTLS/Xray-core 公开文档"]
  },
  {
    slug: "lan-nas-printer-proxy-fix",
    category: "协议与客户端",
    title: "为什么开启代理后本地局域网打印机或 NAS 连不上 | 一毛机场",
    desc: "解决开启 Clash TUN 模式或全局代理后无法访问公司内网 OA、局域网打印机以及群晖 NAS 管理界面的常见故障。",
    h1: "开启代理后本地 NAS、打印机或内网 OA 连不上怎么解决",
    kw: "开启梯子连不上NAS 代理无法访问公司内网 绕过局域网",
    summary:
      "原因在于代理拦截了内网私有网段（如 192.168.x.x 或 10.x.x.x）或公司内网非公网域名，把本来应该在局域网直接送达的请求发去了海外节点。",
    sections: [
      {
        heading: "一、检查并启用“绕过局域网”",
        paragraphs: [
          "在 Clash Verge Rev、v2rayN 或 Shadowrocket 设置中确保绕过列表包含 `127.0.0.1`、`localhost`、`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 及 `*.local`。"
        ]
      },
      {
        heading: "二、通过覆写规则把公司内网域名设为 DIRECT",
        paragraphs: [
          "若公司 OA 使用的是自定义私有域名，在客户端 Merge 覆写中加上一条 `DOMAIN-SUFFIX,yourcompany.internal,DIRECT` 即可彻底放行。"
        ]
      }
    ],
    relatedLinks: [
      { label: "进阶教程：Clash 全局覆写自定义规则", path: "guides/clash-mixin-override/index.html" },
      { label: "macOS 排障：开启 TUN 模式后局域网异常", path: "guides/macos-tun-dns-fix/index.html" }
    ],
    sources: ["RFC 1918 私有网络地址段与代理 Bypass 规范"]
  },
  {
    slug: "browser-proxy-extension-vs-system",
    category: "协议与客户端",
    title: "浏览器插件代理（SwitchyOmega）与客户端全局代理对比 | 一毛机场",
    desc: "介绍仅让 Chrome/Edge 特定网站走代理的浏览器插件做法，适合同时需要频繁直连公司内网与查海外资料的开发者。",
    h1: "浏览器代理插件（SwitchyOmega / ZeroOmega）与系统代理对比",
    kw: "SwitchyOmega设置 浏览器部分网页走代理 ZeroOmega教程",
    summary:
      "不想动用系统代理或 TUN 接管全机软件，只想让 Chrome 浏览海外网页时才经过本地客户端端口（如 127.0.0.1:7897），配合 SwitchyOmega / ZeroOmega 是最干净的做法。",
    sections: [
      {
        heading: "一、什么时候用浏览器插件模式更合适",
        paragraphs: [
          "当你的电脑同时跑着微信、网易云、公司内网客户端且完全不希望它们受到任何分流干扰时，在电脑关闭“系统代理”，只把机场客户端挂在后台监听本地端口，再通过浏览器插件的 Auto Switch 规则控制网页分流即可。"
        ]
      },
      {
        heading: "二、插件无法接管桌面 App",
        paragraphs: [
          "浏览器插件仅对所在浏览器本身生效，Telegram 桌面端、Git 终端或 Cursor 等软件仍需单独填写代理端口或开启 TUN 模式。"
        ]
      }
    ],
    relatedLinks: [
      { label: "macOS 教程：菜单栏客户端与混合端口查看", path: "guides/macos-clashx-mihomo/index.html" },
      { label: "Windows 教程：安装服务模式与 TUN 开启", path: "guides/windows-tun-service/index.html" }
    ],
    sources: ["ZeroOmega / Proxy SwitchyOmega 开源扩展使用说明"]
  },

  // ==================== Cluster 4: AI 工具与海外办公 (前 8 篇) ====================
  {
    slug: "ai-chatgpt-claude-airport-tips",
    category: "AI 与办公",
    title: "用 ChatGPT 与 Claude 选机场要注意什么：地区支持与风控规则 | 一毛机场",
    desc: "汇总使用 OpenAI ChatGPT 与 Anthropic Claude 对机场节点所属国家/地区、固定出口稳定性以及流式传输延迟的核心要求。",
    h1: "用 ChatGPT 与 Claude 选机场：地区选择与账号安全要点",
    kw: "ChatGPT机场选择 Claude节点推荐 AI代理地区",
    summary:
      "使用海外 AI 服务首要原则是“选对支持国家 + 长期固定使用”，忌讳开启客户端默认的“自动测速故障转移（Auto）”让 IP 在香港、日本、美国之间几分钟切一次。",
    sections: [
      {
        heading: "一、避开不支持地区的节点",
        paragraphs: [
          "OpenAI 与 Anthropic 对部分地区限制访问（如香港节点通常无法直接使用 ChatGPT/Claude 官方网页或 App）。请务必在策略组中把 AI 相关分流规则手动固定到日本、新加坡、美国或英国等官方支持国家。"
        ]
      },
      {
        heading: "二、固定单个稳定节点比追求极限低延迟更重要",
        paragraphs: [
          "短时间内出口 IP 跨国跳变是触发账号风控降智或封禁的主要诱因之一。把 AI 分流组设置为固定节点，配合独立浏览器配置可大大减少验证码弹出。"
        ]
      }
    ],
    relatedLinks: [
      { label: "推荐专题：AI 服务访问方案参考", path: "recommend/ai/index.html" },
      { label: "文章：为什么共享节点访问 ChatGPT 经常 403", path: "blog/chatgpt-shared-ip-403-captcha/index.html" }
    ],
    sources: ["OpenAI 与 Anthropic 官方支持国家及地区列表"]
  },
  {
    slug: "chatgpt-shared-ip-403-captcha",
    category: "AI 与办公",
    title: "为什么使用共享节点访问 ChatGPT 频繁弹验证码或报错 403 | 一毛机场",
    desc: "深入剖析 Cloudflare 盾与风控引擎拦截机场共享出口 IP 的原因，并提供切换节点、清理 Cookie 与验证环境的实操排查方案。",
    h1: "访问 ChatGPT 频繁弹验证或 403 报错原因及排查办法",
    kw: "ChatGPT 403报错 机场节点验证码 AI风控",
    summary:
      "同一台机场落地机同一时间可能承载成百上千用户访问 OpenAI，当大量并发请求从同一个数据中心 IP 发出时，就会触发 Cloudflare 质询或账号环境异常报错。",
    sections: [
      {
        heading: "一、报错 403 或“Unusual activity”怎么办",
        paragraphs: [
          "先不要反复刷新死磕同一个节点：切换至同机场内人数较少的日本、新加坡或欧洲冷门节点（例如英国、德国节点），然后开启浏览器无痕模式重新登录测试。"
        ]
      },
      {
        heading: "二、不要忽视本地系统代理与分流漏网",
        paragraphs: [
          "若你的规则集把 `openai.com` 放进了代理，却把它的静态资源或验证域名漏在直连，也会导致页面卡在加载循环。建议更新完整版 AI 分流规则集。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么部分 AI App 必须开 TUN 模式", path: "blog/why-ai-apps-need-tun-mode/index.html" },
      { label: "推荐专题：AI 服务访问方案", path: "recommend/ai/index.html" }
    ],
    sources: ["Cloudflare 风控与常见 AI 前端分流排障总结"]
  },
  {
    slug: "midjourney-gemini-copilot-routing",
    category: "AI 与办公",
    title: "Midjourney、Gemini 与 Copilot 对出口地区和代理模式的特殊要求 | 一毛机场",
    desc: "分析除 ChatGPT 之外，使用 Google Gemini、Midjourney（Discord）与 Microsoft Copilot 时的地区适配与规则分流细节。",
    h1: "Midjourney、Gemini 与 Copilot 节点选区与分流注意点",
    kw: "Gemini节点地区 Midjourney代理设置 Copilot无法使用",
    summary:
      "不同 AI 厂商的区域白名单并不完全一致：Google Gemini 与 Microsoft Copilot 同属不支持香港地区的服务，需统一路由至美、日、新、英或欧洲节点。",
    sections: [
      {
        heading: "一、分流规则里的“AI 策略组”怎么设",
        paragraphs: [
          "在主流 Mihomo 规则集（如 ACL4SSR 或 Loyalsoldier）中，通常单独设有 `AI` 或 `OpenAI` 策略组。建议把 Copilot、Gemini、Claude 与 Perplexity 相关域名归入同一组，并统一指向美国或新加坡节点。"
        ]
      },
      {
        heading: "二、Midjourney 图片生成流量特征",
        paragraphs: [
          "Midjourney 依赖 Discord 网页/桌面端加载大量高清图，桌面端建议开启 TUN 模式或确保 Discord 客户端设置走本地代理端口，否则图文无法顺利加载。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：海外账号养号切忌频繁切换国家", path: "blog/avoid-switching-country-for-accounts/index.html" },
      { label: "教程：Windows 安装服务模式与 TUN 开启", path: "guides/windows-tun-service/index.html" }
    ],
    sources: ["Google Gemini / Microsoft Copilot 公开区域政策"]
  },
  {
    slug: "developer-github-npm-proxy",
    category: "AI 与办公",
    title: "Google Scholar、GitHub 与 npm/pip 加速怎么配分流规则不浪费流量 | 一毛机场",
    desc: "针对科研学者与软件工程师，梳理仅让核心海外代码库与学术站点走高速节点、国内镜像直连的精准省流技巧。",
    h1: "开发者与科研党实用分流：GitHub、Scholar 加速与省流配置",
    kw: "GitHub代理加速 Google Scholar梯子 npm代理配置",
    summary:
      "科研与写代码本身纯文本流量极小，真正耗流量的是拉取 Docker 大镜像和依赖包。把日常开发依赖按域名区分代理，既能保证 `git push` 秒级响应，又不会无故烧光机场流量。",
    sections: [
      {
        heading: "一、日常开发高频走代理域名",
        paragraphs: [
          "确保 `github.com`、`raw.githubusercontent.com`、`scholar.google.com`、`huggingface.co` 等在规则集中匹配到高速低延迟节点（香港或日本低抖动节点即可）。"
        ]
      },
      {
        heading: "二、大体积依赖合理利用国内开源镜像",
        paragraphs: [
          "对于普通的 npm、PyPI 或 Ubuntu apt 公共软件包下载，直连走国内高校或云厂商合规开源镜像站，完全没必要占用境外机场宝贵的专线流量配额。"
        ]
      }
    ],
    relatedLinks: [
      { label: "macOS 教程：终端、Git 与 Homebrew 走代理", path: "guides/macos-terminal-git-proxy/index.html" },
      { label: "Linux 教程：Docker 与命令行配置代理", path: "guides/linux-docker-proxy/index.html" }
    ],
    sources: ["开发者常用包管理器与科研检索代理实践"]
  },
  {
    slug: "cross-border-ecommerce-ip-warning",
    category: "AI 与办公",
    title: "跨境电商与海外社媒运营为什么不能随便用万人共享机场节点 | 一毛机场",
    desc: "客观提示亚马逊、TikTok Shop 卖家与海外社媒账号运营人员：公共共享机场 IP 与独立静态住宅 IP 在关联封号风险上的本质边界。",
    h1: "跨境电商与店铺运营必看：为什么公共机场节点不能替代独立环境",
    kw: "跨境电商能用机场吗 店铺关联风险 静态独立IP",
    summary:
      "普通机场节点（无论多贵）本质上都是面向个人浏览的多人共享代理池，极不适合直接登录高价值的跨境电商店铺后台，否则极易因同 IP 多人登录引发账号关联风控。",
    sections: [
      {
        heading: "一、公共机场与商业独立 IP 的定位边界",
        paragraphs: [
          "机场节点擅长网页查资料、看视频、拉代码与普通 AI 交互；但亚马逊、Shopify、TikTok Shop 等商业后台会严格追踪登录 IP 的历史清洁度与关联账号数量。"
        ]
      },
      {
        heading: "二、安全替代建议",
        paragraphs: [
          "查资料、竞品调研可以用常规机场；一旦涉及正式店铺收款或核心商业后台登录，务必配合指纹浏览器与合规独享静态住宅 IP 或企业级专属线路隔离操作。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：TikTok 运营与普通刷视频节点需求差异", path: "blog/tiktok-viewing-vs-operation-nodes/index.html" },
      { label: "免责声明：网站内容合规与适用范围", path: "disclaimer/index.html" }
    ],
    sources: ["跨境电商多账号防关联基础风控常识"]
  },
  {
    slug: "ssh-remote-desktop-latency-tips",
    category: "AI 与办公",
    title: "远程桌面与 SSH 开发连接走机场节点时延迟高怎么优化 | 一毛机场",
    desc: "解决程序员连接海外云服务器 SSH 敲命令卡手、或者远程桌面画面掉帧的问题，讲解地理位置选区与协议选型。",
    h1: "SSH 与远程桌面走机场节点卡顿？三步降低操作延迟",
    kw: "SSH走代理卡顿 远程桌面延迟优化 机场低延迟选区",
    summary:
      "SSH 敲键盘和远程桌面最看重往返延迟（RTT）稳定而非极限下载带宽。首选物理距离最近的香港/日本 IEPL 或 IPLC 专线节点，并关闭跳变自动测速策略组。",
    sections: [
      {
        heading: "一、按目标服务器地理位置就近选落地",
        paragraphs: [
          "如果你的云服务器在日本东京，千万不要先用美国节点绕太平洋一圈再连日本机房。在策略组中把该服务器 IP 或域名指定到“日本专线节点”，能直接砍掉 100ms 以上无效绕路。"
        ]
      },
      {
        heading: "二、保持长连接稳定不要开启高频切换",
        paragraphs: [
          "把连接策略设为手动选定而非 `url-test`（每隔几分钟自动切节点），否则节点一旦切换，原有 SSH 会话就会直接断线。"
        ]
      }
    ],
    relatedLinks: [
      { label: "排行榜：稳定性评估排行榜", path: "ranking/stable/index.html" },
      { label: "文章：看懂延迟、丢包率与抖动", path: "blog/ping-latency-vs-bandwidth-jitter/index.html" }
    ],
    sources: ["SSH 长连接保活与跨境路由就近原则"]
  },
  {
    slug: "mobile-battery-drain-tips",
    category: "AI 与办公",
    title: "移动端长时间挂着节点使用海外通讯软件耗电严重怎么办 | 一毛机场",
    desc: "分析手机全天开启代理服务导致发热耗电的三大元凶，并提供协议选择、唤醒锁控制与分流减负的省电设置技巧。",
    h1: "手机全天挂机场耗电快、发烫严重？四个省电优化方法",
    kw: "手机挂梯子耗电怎么办 Android iOS省电协议",
    summary:
      "手机挂代理耗电大幅增加，往往是因为本地不停抓包做复杂正则规则匹配、或后台进程被反复杀掉重建连接。选用 Shadowsocks/Trojan 轻量协议与精简规则集能有效降温省电。",
    sections: [
      {
        heading: "一、选择计算开销更低的协议与客户端",
        paragraphs: [
          "高并发 UDP 重传类协议在弱网下非常费电；手机全天挂机收消息（Telegram / WhatsApp）可优先选用 Shadowsocks 或 Trojan 节点，在 Android 上 v2rayNG 通常比复杂脚本界面更省电。"
        ]
      },
      {
        heading: "二、剔除冗余广告拦截与超大规模规则列表",
        paragraphs: [
          "如果在手机端塞入十几万条正则广告屏蔽与域名前缀规则，每次发起网络请求手机 CPU 都要遍历一遍，电量消耗倍增。保持干净精简的“绕过大陆”基础规则即可。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Android 教程：后台保活与分应用代理", path: "guides/android-battery-dns/index.html" },
      { label: "文章：Shadowsocks 与专线省电优势", path: "blog/shadowsocks-2026-still-safe/index.html" }
    ],
    sources: ["移动端网络隧道唤醒频率与规则匹配 CPU 开销分析"]
  },
  {
    slug: "why-ai-apps-need-tun-mode",
    category: "AI 与办公",
    title: "为什么部分 AI 桌面客户端与手机 App 必须开启 TUN 模式才能登录 | 一毛机场",
    desc: "解释为什么浏览器能正常访问网页版 AI，但电脑端桌面 App（如 ChatGPT Desktop、Cursor、Claude App）却提示网络错误或无响应。",
    h1: "网页能用但桌面 App 连不上？看懂 TUN 模式的必要性",
    kw: "AI客户端连不上 必须开TUN模式 ChatGPT桌面端代理",
    summary:
      "许多基于 Electron 或原生的桌面端 AI 应用在设计上会忽略 Windows/macOS 的系统 HTTP 代理配置，唯有开启虚拟网卡 TUN 模式才能在系统内核层接管它们的登录与推理请求。",
    sections: [
      {
        heading: "一、为什么软件会无视系统代理",
        paragraphs: [
          "开发者若在底层 HTTP 库或 gRPC 请求中没有显式读取系统代理环境变量，流量就会绕过代理软件直奔海外服务器，从而超时报错。"
        ]
      },
      {
        heading: "二、正确开启 TUN 的快速步骤",
        paragraphs: [
          "Windows 用户在 Clash Verge Rev 中先安装 Service Mode 再打开 TUN 模式；Mac 用户直接在客户端开启 TUN 并输入系统密码授权；手机端本身基于系统 VPN 接口运行，无需额外操作，只需注意分流规则覆盖完整。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Windows 教程：安装服务模式与开启 TUN", path: "guides/windows-tun-service/index.html" },
      { label: "知识百科：TUN 模式与系统代理区别", path: "glossary/tun-mode-dns-leak/index.html" }
    ],
    sources: ["桌面客户端 gRPC / System Proxy 绕过机制说明"]
  }
];
