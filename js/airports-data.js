// 自动同步自 src/data/airports.ts，请勿手动重复维护价格
window.YIMAO_AIRPORTS = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "description": "IEPL/IPLC 专线网络架构，入门月付 ¥8 起享 200GB 大流量，支持 VLESS、Shadowsocks 与 Trojan 协议。",
    "lineType": "IEPL/IPLC",
    "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "startingPrice": 8,
    "currency": "CNY",
    "baseTrafficGb": 200,
    "plans": [
      {
        "id": "breezenet-starter",
        "name": "微风入门版",
        "billingCycle": "monthly",
        "price": 8,
        "currency": "CNY",
        "dataGb": 200,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "¥8/月起，含 200GB 流量；来源标注优惠码 weifeng90"
      },
      {
        "id": "breezenet-pro",
        "name": "微风进阶版",
        "billingCycle": "monthly",
        "price": 18,
        "currency": "CNY",
        "dataGb": 500,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "6 台设备",
        "notes": "IEPL/IPLC 高速专线，千兆端口配额"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT Plus",
      "Claude 3.5 Sonnet",
      "Perplexity",
      "Midjourney（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K",
      "TikTok（具体实测待本地验证）"
    ],
    "advantages": [
      "¥8/月起步即可使用 200GB 流量，按每 GB ¥0.040 核算处于低价梯队",
      "采用 IEPL/IPLC 专线网络并支持 VLESS 现代协议",
      "支持优惠码 weifeng90"
    ],
    "disadvantages": [
      "入门版在特大促销期节点可能触发智能排队",
      "各地区宽带实际峰值速率与断流率尚未在本站独立实测"
    ],
    "suitableFor": [
      "追求低单价与大流量的性价比用户",
      "新手入门及多地区日常办公"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/breezenet/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "本地三大运营商晚高峰实际延迟与丢包率（尚未核实）",
      "不同区服流媒体与 AI 实时风控通过率（尚未核实）"
    ],
    "categoryTags": [
      "budget",
      "beginner",
      "streaming",
      "ai",
      "stable"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "按官网结账页实时显示为准（尚未核实全部渠道）"
    ],
    "refundPolicy": "以服务商注册后台最新服务条款为准（尚未核实）",
    "couponCode": "weifeng90"
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "description": "专线节点网络架构，标准月付 ¥20 起含 120GB 流量，支持 VLESS 与 Shadowsocks 协议，兼顾 4–6 台设备在线。",
    "lineType": "专线节点",
    "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGb": 120,
    "plans": [
      {
        "id": "muguang-basic",
        "name": "专线基础月付",
        "billingCycle": "monthly",
        "price": 20,
        "currency": "CNY",
        "dataGb": 120,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "¥20/月起，120GB/月专线节点"
      },
      {
        "id": "muguang-advanced",
        "name": "海量进阶月付",
        "billingCycle": "monthly",
        "price": 38,
        "currency": "CNY",
        "dataGb": 300,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "800 Mbps",
        "devices": "6 台设备",
        "notes": "大流量多设备并发方案"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium（具体实测待本地验证）"
    ],
    "advantages": [
      "专线节点架构，支持 VLESS 协议",
      "120GB 起步流量满足日常办公与视频播放",
      "覆盖德国等欧洲方向节点"
    ],
    "disadvantages": [
      "设备数限制在 4–6 台",
      "暂未提供永久免费试用档"
    ],
    "suitableFor": [
      "预算中等的办公与视频用户",
      "需要 VLESS 协议的跨平台使用者"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/muguang/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "本地跨运营商晚高峰丢包与速率实测（尚未核实）",
      "官网实时退款细则与支付方式（尚未核实）"
    ],
    "categoryTags": [
      "budget",
      "beginner",
      "streaming",
      "stable"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "description": "IEPL/IPLC 与优质中转线路结合，年付折算约 ¥7/月起（150GB/月），标准月付 ¥16 起（350GB/月）。",
    "lineType": "IEPL/IPLC / 优质中转",
    "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "startingPrice": 7,
    "currency": "CNY",
    "baseTrafficGb": 150,
    "plans": [
      {
        "id": "feimaoyun-annual-eq",
        "name": "特惠年付折算（注：按年付折合月均）",
        "billingCycle": "annual",
        "price": 84,
        "currency": "CNY",
        "dataGb": 150,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "400 Mbps",
        "devices": "4 台设备",
        "notes": "年付折算约 ¥7/月起（¥84/年），每月 150GB 流量；优惠码 flycat888"
      },
      {
        "id": "feimaoyun-monthly",
        "name": "畅享月付版",
        "billingCycle": "monthly",
        "price": 16,
        "currency": "CNY",
        "dataGb": 350,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "800 Mbps",
        "devices": "6 台设备",
        "notes": "标准月付 ¥16/月含 350GB，双线冗余入口调度"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Copilot（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium（具体实测待本地验证）"
    ],
    "advantages": [
      "年付折算约 ¥7/月、标准月付 ¥16/月含 350GB，单 GB 成本约 ¥0.046–¥0.047",
      "IEPL/IPLC 与优质中转结合，兼顾日本、韩国等东亚常用地区",
      "支持优惠码 flycat888"
    ],
    "disadvantages": [
      "¥7/月属于年付折算门槛，单月无绑定购买为 ¥16/月起",
      "冷门小众国家节点较少"
    ],
    "suitableFor": [
      "预算有限的入门用户",
      "需要较大月度流量做日常视频与资料查询的用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/feimaoyun/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "实际晚高峰双线调度表现（尚未核实）",
      "退款周期与客服响应速度（尚未核实）"
    ],
    "categoryTags": [
      "beginner",
      "budget",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）",
    "couponCode": "flycat888"
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "description": "IPLC 专线链路架构，基础月付 ¥19 起含 100GB 均衡配额，进阶月付 ¥36 含 260GB，支持 Shadowsocks 与 V2Ray。",
    "lineType": "IPLC",
    "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "startingPrice": 19,
    "currency": "CNY",
    "baseTrafficGb": 100,
    "plans": [
      {
        "id": "wuyou-basic",
        "name": "无忧基础版",
        "billingCycle": "monthly",
        "price": 19,
        "currency": "CNY",
        "dataGb": 100,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "400 Mbps",
        "devices": "4 台设备",
        "notes": "¥19/月起，100GB/月 IPLC 专线；优惠码 wuyou666"
      },
      {
        "id": "wuyou-pro",
        "name": "无忧进阶版",
        "billingCycle": "monthly",
        "price": 36,
        "currency": "CNY",
        "dataGb": 260,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "800 Mbps",
        "devices": "6 台设备",
        "notes": "Shadowsocks / V2Ray 多协议支持"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube HD（具体实测待本地验证）"
    ],
    "advantages": [
      "¥19/月入门门槛进入 IPLC 专线阵营，起步成本相对亲民",
      "100GB 配额结构清晰，适合日常文字办公与 AI 查询",
      "支持优惠码 wuyou666"
    ],
    "disadvantages": [
      "基础版 400 Mbps 端口带宽标称处于中等水平",
      "地区覆盖集中于五大热门地区，欧洲节点较少"
    ],
    "suitableFor": [
      "偏向 IPLC 专线稳定连接、日常流量在 100GB 左右的用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/wuyou/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "IPLC 实际延迟与带宽跑分（尚未核实）",
      "官方后台退款细则（尚未核实）"
    ],
    "categoryTags": [
      "budget",
      "stable",
      "beginner"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）",
    "couponCode": "wuyou666"
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "description": "IPLC 专线网络，月付 ¥25 起提供 150GB 月度流量，旗舰版 ¥48 含 350GB 千兆配额，覆盖港台日新美英。",
    "lineType": "IPLC",
    "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "currency": "CNY",
    "baseTrafficGb": 150,
    "plans": [
      {
        "id": "lingmao-iplc",
        "name": "IPLC 专线版",
        "billingCycle": "monthly",
        "price": 25,
        "currency": "CNY",
        "dataGb": 150,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "¥25/月起，150GB/月 IPLC 专线"
      },
      {
        "id": "lingmao-flagship",
        "name": "旗舰大流量版",
        "billingCycle": "monthly",
        "price": 48,
        "currency": "CNY",
        "dataGb": 350,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "6 台设备",
        "notes": "标称支持原生 IP 流媒体与 AI 解锁"
      }
    ],
    "protocols": [
      "V2Ray",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude 3.5 Sonnet",
      "Gemini（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K（具体实测待本地验证）"
    ],
    "advantages": [
      "IPLC 专线配置与 150GB 起步月度流量较为均衡（约 ¥0.167/GB）",
      "覆盖英国节点，适合需要欧洲英语区出口的用户",
      "协议通用性强，主流客户端均易导入"
    ],
    "disadvantages": [
      "¥25/月起步高于入门中转机场",
      "无官方公开优惠码或免费试用信息"
    ],
    "suitableFor": [
      "预算在 25 元档、注重专线连接与均衡流量的进阶用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/lingmao/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "原生 IP 流媒体与 AI 解锁实际命中率（尚未核实）",
      "晚高峰本地测速数据（尚未核实）"
    ],
    "categoryTags": [
      "stable",
      "premium",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "description": "IPLC 纯专线骨干架构，入门月付 ¥24 起含 150GB，进阶版 ¥46 含 360GB，支持 Shadowsocks、Trojan 与 V2Ray。",
    "lineType": "IPLC纯专线",
    "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "startingPrice": 24,
    "currency": "CNY",
    "baseTrafficGb": 150,
    "plans": [
      {
        "id": "flashleap-entry",
        "name": "纯专线入门版",
        "billingCycle": "monthly",
        "price": 24,
        "currency": "CNY",
        "dataGb": 150,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "¥24/月起，150GB/月 IPLC 纯专线；优惠码 shanyue"
      },
      {
        "id": "flashleap-pro",
        "name": "纯专线进阶版",
        "billingCycle": "monthly",
        "price": 46,
        "currency": "CNY",
        "dataGb": 360,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "6 台设备",
        "notes": "定位低延迟与高画质视频需求"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Midjourney（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K（具体实测待本地验证）"
    ],
    "advantages": [
      "IPLC 纯专线定位，单 GB 折算约 ¥0.160/GB",
      "支持 Shadowsocks、Trojan、V2Ray 三类主流协议",
      "支持优惠码 shanyue"
    ],
    "disadvantages": [
      "热门节点在活动期间可能出现紧俏状况",
      "地区主要集中于亚太及北美五大节点"
    ],
    "suitableFor": [
      "对低延迟较敏感、需要 150GB 以上月流量的专线用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/flashleap/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "游戏加速与晚高峰实际 RTT 延迟（尚未核实）",
      "流媒体 4K 解锁实测（尚未核实）"
    ],
    "categoryTags": [
      "stable",
      "premium",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）",
    "couponCode": "shanyue"
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "description": "优质线路与 VLESS/Trojan 协议方案，年付折算约 ¥8/月起（60GB/月），标准月付 ¥16 起（160GB/月）。",
    "lineType": "优质线路",
    "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "startingPrice": 8,
    "currency": "CNY",
    "baseTrafficGb": 60,
    "plans": [
      {
        "id": "firefly-annual-eq",
        "name": "特惠年付折算（注：按年付折合月均）",
        "billingCycle": "annual",
        "price": 96,
        "currency": "CNY",
        "dataGb": 60,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "300 Mbps",
        "devices": "3 台设备",
        "notes": "年付折算约 ¥8/月（¥96/年），每月 60GB；优惠码 firefly"
      },
      {
        "id": "firefly-monthly",
        "name": "标准月付版",
        "billingCycle": "monthly",
        "price": 16,
        "currency": "CNY",
        "dataGb": 160,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "600 Mbps",
        "devices": "5 台设备",
        "notes": "标准月付 ¥16/月含 160GB，支持 VLESS 与 Trojan"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3–5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube Premium（具体实测待本地验证）"
    ],
    "advantages": [
      "标准月付 ¥16 含 160GB（单 GB 仅 ¥0.100），轻量年付折算约 ¥8/月",
      "支持 VLESS 与 Trojan 现代传输协议",
      "支持优惠码 firefly"
    ],
    "disadvantages": [
      "入门年付折算档仅 60GB/月且限 3 台设备",
      "非全专线定位，高峰期性能依赖节点调度"
    ],
    "suitableFor": [
      "轻度网页检索与文字 AI 使用者",
      "低预算入门试错用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/firefly/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "不同宽带环境下实际峰值速率（尚未核实）",
      "支付渠道与退款政策（尚未核实）"
    ],
    "categoryTags": [
      "budget",
      "beginner"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）",
    "couponCode": "firefly"
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "description": "全专线网络架构，月付 ¥20 起提供 120GB 流量，旗舰版 ¥42 含 320GB，采用 Shadowsocks 与 Trojan 协议。",
    "lineType": "全专线架构",
    "officialUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGb": 120,
    "plans": [
      {
        "id": "kuajie-basic",
        "name": "全专线基础版",
        "billingCycle": "monthly",
        "price": 20,
        "currency": "CNY",
        "dataGb": 120,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "¥20/月起，120GB/月全专线架构"
      },
      {
        "id": "kuajie-flagship",
        "name": "全专线旗舰版",
        "billingCycle": "monthly",
        "price": 42,
        "currency": "CNY",
        "dataGb": 320,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "6 台设备",
        "notes": "千兆配额全专线 Shadowsocks / Trojan 方案"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Perplexity（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K（具体实测待本地验证）"
    ],
    "advantages": [
      "¥20/月起步即可接入全专线定位架构，120GB 单 GB 成本约 ¥0.167",
      "Shadowsocks 与 Trojan 协议在移动端功耗较低、兼容性高",
      "支持港台日新美英 6 个主要地区"
    ],
    "disadvantages": [
      "部分月付套餐在库存紧张时可能需等待补货",
      "暂未公开长期免费试用档"
    ],
    "suitableFor": [
      "注重移动设备续航与稳定连接的日常及跨境办公用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/kuajiecloud/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "晚高峰实际吞吐与丢包率（尚未核实）",
      "补货周期与退款规则（尚未核实）"
    ],
    "categoryTags": [
      "stable",
      "premium",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "description": "IEPL 纯专线架构，入门月付 ¥24 起提供 144GB 流量，支持 Shadowsocks、Trojan 与 Hysteria2，设备支持 5–8 台。",
    "lineType": "IEPL纯专线",
    "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "startingPrice": 24,
    "currency": "CNY",
    "baseTrafficGb": 144,
    "plans": [
      {
        "id": "yinxingren-entry",
        "name": "纯专线入门版",
        "billingCycle": "monthly",
        "price": 24,
        "currency": "CNY",
        "dataGb": 144,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "5 台设备",
        "notes": "¥24/月起，144GB/月 IEPL 纯专线；优惠码 yxr888"
      },
      {
        "id": "yinxingren-main",
        "name": "纯专线主力版",
        "billingCycle": "monthly",
        "price": 48,
        "currency": "CNY",
        "dataGb": 350,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "8 台设备",
        "notes": "千兆大带宽配置，支持最多 8 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Hysteria2"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "韩国"
    ],
    "deviceLimit": "5–8 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude 3.5",
      "Midjourney",
      "Gemini",
      "Copilot（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube Premium",
      "HBO Max（具体实测待本地验证）"
    ],
    "advantages": [
      "IEPL 纯专线架构且支持 Hysteria2 协议，弱网抗丢包潜力较好",
      "入门档即支持 5 台设备、144GB 流量，主力档支持 8 台设备",
      "覆盖英、韩等 7 大常见地区，支持优惠码 yxr888"
    ],
    "disadvantages": [
      "起步月付 ¥24 高于纯公网中转机场",
      "不支持免费无限期试用"
    ],
    "suitableFor": [
      "多设备个人或工作室",
      "需要 IEPL 专线与 Hysteria2 协议的进阶用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/yinxingren/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "双 ISP 落地解锁实测命中率（尚未核实）",
      "本地晚高峰实测延迟（尚未核实）"
    ],
    "categoryTags": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）",
    "couponCode": "yxr888"
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "description": "超低门槛入门代表，轻量月付 ¥4.9 起含 100GB 流量，另提供 ¥29 200GB 不限时流量包，支持 Trojan 与 V2Ray。",
    "lineType": "优化线路",
    "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "currency": "CNY",
    "baseTrafficGb": 100,
    "plans": [
      {
        "id": "feiv-lite",
        "name": "轻量入门版",
        "billingCycle": "monthly",
        "price": 4.9,
        "currency": "CNY",
        "dataGb": 100,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "300 Mbps",
        "devices": "3 台设备",
        "notes": "¥4.9/月起，100GB/月，极低试错门槛"
      },
      {
        "id": "feiv-unlimited-time",
        "name": "不限时海量版（按量不限时）",
        "billingCycle": "one-time",
        "price": 29,
        "currency": "CNY",
        "dataGb": 200,
        "multiplier": 1,
        "isUnlimitedTime": true,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "5 台设备",
        "notes": "¥29 含 200GB 永久不过期流量包，适合作为低频应急备用（不按月付折算）"
      }
    ],
    "protocols": [
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3–5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "YouTube HD",
      "Bilibili 港澳台（具体实测待本地验证）"
    ],
    "advantages": [
      "¥4.9/月含 100GB，单 GB 成本仅 ¥0.049，试错成本极低",
      "提供 ¥29 200GB 不限时流量包，适合当备用梯子",
      "支持主流 Trojan 安全协议"
    ],
    "disadvantages": [
      "属于优化公网线路而非专线，晚高峰带宽表现存在波动可能",
      "节点数量与地区范围相对精简"
    ],
    "suitableFor": [
      "学生党与极低预算用户",
      "需要购买不限时流量包作为应急备用通道的人"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/feiv/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "晚高峰实际可用带宽与抖动（尚未核实）",
      "不限时包长期有效期条款（尚未核实）"
    ],
    "categoryTags": [
      "budget",
      "beginner"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "description": "优化中转与专线结合架构，基础月付 ¥25 起含 125GB，高阶档提供 350GB 至 500GB 大流量与千兆带宽上限。",
    "lineType": "优化中转/专线",
    "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "currency": "CNY",
    "baseTrafficGb": 125,
    "plans": [
      {
        "id": "ladder-basic",
        "name": "中转基础版",
        "billingCycle": "monthly",
        "price": 25,
        "currency": "CNY",
        "dataGb": 125,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "¥25/月起，125GB 高速中转"
      },
      {
        "id": "ladder-heavy",
        "name": "海量专线版",
        "billingCycle": "monthly",
        "price": 48,
        "currency": "CNY",
        "dataGb": 350,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "6 台设备",
        "notes": "系列最高可达 500GB 大流量方案"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium（具体实测待本地验证）"
    ],
    "advantages": [
      "兼具中转与专线线路选择，高阶套餐流量弹性可达 350GB–500GB",
      "三协议覆盖主流客户端，配置简单",
      "包含英国等欧洲常用区域节点"
    ],
    "disadvantages": [
      "基础起步价 ¥25/月（约 ¥0.200/GB）不算低价位段",
      "暂未公开促销优惠码"
    ],
    "suitableFor": [
      "有大流量下载或高频高清视频需求的重度用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/laddercloud/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "大文件下载实际吞吐曲线（尚未核实）",
      "各档位具体升级与退款规则（尚未核实）"
    ],
    "categoryTags": [
      "streaming",
      "stable"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "description": "自研客户端优化线路，月付 ¥30 起提供 150GB 流量，旗舰版 ¥58 含 360GB 与最多 8 台设备，支持 VLESS 与 Trojan。",
    "lineType": "自研客户端优化线路",
    "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "currency": "CNY",
    "baseTrafficGb": 150,
    "plans": [
      {
        "id": "wavenet-opt",
        "name": "自研优化版",
        "billingCycle": "monthly",
        "price": 30,
        "currency": "CNY",
        "dataGb": 150,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "600 Mbps",
        "devices": "5 台设备",
        "notes": "¥30/月起，150GB/月，自研客户端优化线路"
      },
      {
        "id": "wavenet-flagship",
        "name": "自研旗舰版",
        "billingCycle": "monthly",
        "price": 58,
        "currency": "CNY",
        "dataGb": 360,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "1000 Mbps",
        "devices": "8 台设备",
        "notes": "VLESS 高流量方案，支持最多 8 台设备"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "5–8 台设备",
    "aiSupport": [
      "ChatGPT Plus",
      "Claude 3.5 Sonnet",
      "Perplexity（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K（具体实测待本地验证）"
    ],
    "advantages": [
      "覆盖港台日新美英德 7 大地区，包含两个欧洲核心国家节点",
      "支持 VLESS 与 Trojan，设备并发支持高达 5–8 台",
      "提供自研客户端优化接入体验"
    ],
    "disadvantages": [
      "月付门槛 ¥30 起，单价 ¥0.200/GB，定位偏向中高端预算",
      "自研客户端表现与本地实际速率尚未独立测试"
    ],
    "suitableFor": [
      "预算充足、设备较多的办公及 AI 工具高频使用者"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/wavenet/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "自研客户端防拥塞实际效果（尚未核实）",
      "AI 与 4K 流媒体真实解锁验证（尚未核实）"
    ],
    "categoryTags": [
      "premium",
      "stable",
      "streaming",
      "ai"
    ],
    "clientSupport": [
      "自研客户端",
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "description": "优化节点加速架构，月付 ¥20 起提供 100GB 均衡流量，畅享版 ¥36 含 260GB，采用 Trojan 与 Shadowsocks 协议。",
    "lineType": "优化节点",
    "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGb": 100,
    "plans": [
      {
        "id": "lingdong-basic",
        "name": "均衡基础版",
        "billingCycle": "monthly",
        "price": 20,
        "currency": "CNY",
        "dataGb": 100,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "400 Mbps",
        "devices": "4 台设备",
        "notes": "¥20/月起，100GB/月均衡配置"
      },
      {
        "id": "lingdong-pro",
        "name": "畅享月付版",
        "billingCycle": "monthly",
        "price": 36,
        "currency": "CNY",
        "dataGb": 260,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "800 Mbps",
        "devices": "6 台设备",
        "notes": "Trojan 安全协议方案"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube 4K",
      "Disney+（具体实测待本地验证）"
    ],
    "advantages": [
      "100GB/¥20 与 260GB/¥36 阶梯清晰，适合按需选用",
      "支持 Trojan 与 Shadowsocks 主流轻量加密协议",
      "无复杂隐藏层级，套餐结构直观"
    ],
    "disadvantages": [
      "促销折扣活动相对较少，基础单价为 ¥0.200/GB",
      "地区集中在五大常规节点"
    ],
    "suitableFor": [
      "偏好简单直观套餐配置、日常使用 100GB–260GB 的个人用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/lingdongcloud/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "晚高峰本地测速与稳定率（尚未核实）",
      "官方后台退款政策（尚未核实）"
    ],
    "categoryTags": [
      "beginner",
      "budget",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）"
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "description": "深度优化中转架构，月付 ¥20 起含 120GB 经典配额，海量版 ¥38 含 300GB，支持 VLESS 与 Trojan 双协议。",
    "lineType": "中转优化",
    "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGb": 120,
    "plans": [
      {
        "id": "quanqiu-classic",
        "name": "中转经典版",
        "billingCycle": "monthly",
        "price": 20,
        "currency": "CNY",
        "dataGb": 120,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "500 Mbps",
        "devices": "4 台设备",
        "notes": "约 ¥20/月起，120GB/月经典中转优化；优惠码 tt88"
      },
      {
        "id": "quanqiu-massive",
        "name": "中转海量版",
        "billingCycle": "monthly",
        "price": 38,
        "currency": "CNY",
        "dataGb": 300,
        "multiplier": 1,
        "verified": true,
        "bandwidth": "800 Mbps",
        "devices": "6 台设备",
        "notes": "VLESS / Trojan 双协议 300GB 方案"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude（具体实测待本地验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K（具体实测待本地验证）"
    ],
    "advantages": [
      "同时提供 VLESS 与 Trojan 两种主流现代协议",
      "120GB/¥20（约 ¥0.167/GB）至 300GB/¥38（约 ¥0.127/GB）梯次合理",
      "支持优惠码 tt88"
    ],
    "disadvantages": [
      "定位中转优化，理论延迟略高于纯内网专线",
      "本地实测吞吐尚未在本站验证"
    ],
    "suitableFor": [
      "注重协议现代性与价格平衡的新手及日常流媒体用户"
    ],
    "sources": [
      "https://jiediantuijian.shop/airport/quanqiuyun/"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "unverifiedItems": [
      "本地运营商实际 RTT 与晚高峰表现（尚未核实）",
      "流媒体与 AI 解锁实时成功率（尚未核实）"
    ],
    "categoryTags": [
      "beginner",
      "streaming"
    ],
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "v2rayNG",
      "sing-box"
    ],
    "paymentMethods": [
      "以官网结账页实时显示为准（尚未核实）"
    ],
    "refundPolicy": "以官网后台最新条款为准（尚未核实）",
    "couponCode": "tt88"
  }
];
