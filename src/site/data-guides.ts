import { ArticleDef } from "./pages-articles.js";

export const GUIDES_DATA: (ArticleDef & { platformGroup: string })[] = [
  // ==================== Windows (6) ====================
  {
    slug: "windows",
    platformGroup: "Windows",
    title: "Windows 客户端教程 - Clash Verge Rev 安装、导入订阅与分流设置 | 一毛机场",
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
      { label: "进阶教程：Windows Clash Verge Rev 服务模式与 TUN 开启", path: "guides/windows-tun-service/index.html" },
      { label: "知识百科：订阅链接与 Clash 规则分流原理解析", path: "glossary/clash-subscription/index.html" },
      { label: "推荐专题：新手机场与梯子入门路径", path: "recommend/beginner/index.html" }
    ],
    sources: [
      "Clash Verge Rev 官方开源仓库说明（github.com/clash-verge-rev/clash-verge-rev）",
      "Mihomo 内核配置规范文档"
    ]
  },
  {
    slug: "windows-flclash",
    platformGroup: "Windows",
    title: "Windows FlClash 教程 - 跨平台客户端安装与订阅同步设置 | 一毛机场",
    desc: "详解 Windows 电脑使用开源客户端 FlClash 导入机场订阅、切换代理模式、管理 WebDAV 配置同步的完整步骤。",
    h1: "Windows 教程：FlClash 安装与多端配置同步",
    kw: "FlClash教程 Windows机场客户端 Mihomo客户端",
    summary:
      "FlClash 基于 Flutter 与 Mihomo 内核开发，界面简洁且支持 Windows 与 Android 数据结构统一，适合同时使用多台设备的用户。",
    sections: [
      {
        heading: "一、下载与初始语言界面设置",
        paragraphs: [
          "前往 FlClash 官方 GitHub Releases 下载 Windows x64 安装包或绿色免安装压缩包。首次打开后可在左下角设置面板确认界面语言为简体中文。"
        ]
      },
      {
        heading: "二、通过 URL 或二维码导入订阅",
        paragraphs: [
          "进入“配置（Profiles）”标签页，点击右下角“+”号并选择“URL 导入”，粘贴你从微风网络、飞猫云或隐形人等机场控制台复制的 Clash 订阅链接。",
          "拉取完成后，点击卡片选中该配置，再前往“代理”页面确认模式为“规则（Rule）”，点击顶部测速图标测试各节点握手延迟。"
        ]
      },
      {
        heading: "三、开启系统代理与 WebDAV 备份",
        paragraphs: [
          "回到首页仪表盘打开“系统代理”开关即可立即开始浏览海外网页。若需要在手机端保留相同的节点偏好与覆写配置，可在设置中绑定 WebDAV 云端同步。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Android 教程：FlClash 移动端同步与分流", path: "guides/android-flclash/index.html" },
      { label: "文章：Clash Verge Rev、FlClash 与 Nyanpasu 对比", path: "blog/windows-clash-clients-compare/index.html" }
    ],
    sources: ["FlClash 开源项目发布页说明"]
  },
  {
    slug: "windows-clash-nyanpasu",
    platformGroup: "Windows",
    title: "Windows Clash Nyanpasu 教程 - 内核切换与规则覆写入门 | 一毛机场",
    desc: "Windows 使用 Clash Nyanpasu 管理机场节点、切换 Mihomo 内核版本以及配置规则覆写的详细操作教程。",
    h1: "Windows 教程：Clash Nyanpasu 安装与内核管理",
    kw: "Clash Nyanpasu教程 Windows代理软件",
    summary:
      "Clash Nyanpasu 主打多内核灵活切换（支持 Mihomo 及 Mihomo Alpha）与清晰的流量面板，适合需要精细控制分流脚本的桌面用户。",
    sections: [
      {
        heading: "一、安装软件与初始化核心",
        paragraphs: [
          "从官方仓库获取 Windows 安装程序并完成安装后，在“设置 -> Clash 内核”中确认已选定 Mihomo 内核，确保兼容 VLESS、Trojan 与 Hysteria2 现代协议。"
        ]
      },
      {
        heading: "二、导入订阅与开启延迟检测",
        paragraphs: [
          "在“订阅管理”栏输入机场提供的订阅地址并设定自动更新间隔（建议 12–24 小时），激活配置后即可在“节点”面板按地区分组测试延迟。"
        ]
      },
      {
        heading: "三、规则覆写与日志监控",
        paragraphs: [
          "如果遇到某个开发域名未走代理，可在“连接”或“日志”面板实时查看该域名的命中规则，并通过局部覆写文件将其补充至代理组。"
        ]
      }
    ],
    relatedLinks: [
      { label: "进阶教程：Clash 配置文件覆写脚本入门", path: "guides/clash-mixin-override/index.html" },
      { label: "Windows 教程：Clash Verge Rev 安装与配置", path: "guides/windows/index.html" }
    ],
    sources: ["Clash Nyanpasu 官方开源仓库文档"]
  },
  {
    slug: "windows-v2rayn",
    platformGroup: "Windows",
    title: "Windows v2rayN 教程 - 导入 VLESS/Hysteria2 订阅与路由模式设置 | 一毛机场",
    desc: "Windows 平台使用老牌开源工具 v2rayN 导入通用机场订阅、切换 Xray/sing-box 内核以及设置绕过大陆路由的操作指南。",
    h1: "Windows 教程：v2rayN 下载、订阅导入与内核设置",
    kw: "v2rayN教程 Windows VLESS客户端",
    summary:
      "v2rayN 是 Windows 上支持 Xray-core 与 sing-box 双核心的免费开源客户端，既能解析 Base64 通用订阅，也适合单独导入 VLESS 或 Hysteria2 节点。",
    sections: [
      {
        heading: "一、选择完整包（含核心）下载",
        paragraphs: [
          "在 v2rayN 发布页面下载时，建议初学者直接下载带 `With-Core` 字样的完整压缩包，解压到非系统 C 盘受限目录（例如 `D:\\Tools\\v2rayN`）后运行 `v2rayN.exe`。"
        ]
      },
      {
        heading: "二、添加订阅分组并更新服务器",
        paragraphs: [
          "点击菜单栏“订阅分组 -> 订阅分组设置 -> 添加”，粘贴机场后台的通用（V2Ray/Base64）订阅链接，随后回到主菜单点击“订阅分组 -> 更新全部订阅（不通过代理）”。"
        ]
      },
      {
        heading: "三、设置系统代理与绕过大陆路由",
        paragraphs: [
          "在软件底部状态栏将“系统代理”切换为“自动配置系统代理”，并将“路由”切换为“绕过大陆（Bypass Mainland）”，最后选中节点按回车设为活动服务器即可。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：VLESS、Trojan 与 Hysteria2 协议对比", path: "glossary/vless-trojan-hysteria2/index.html" },
      { label: "Android 教程：v2rayNG 导入订阅设置", path: "guides/android/index.html" }
    ],
    sources: ["2dust/v2rayN 官方 GitHub 文档"]
  },
  {
    slug: "windows-tun-service",
    platformGroup: "Windows",
    title: "Windows TUN 模式开启教程 - Clash Verge Rev 安装服务模式排障 | 一毛机场",
    desc: "详细演示在 Windows 10/11 上如何正确安装 Clash Verge Rev 服务模式、开启 TUN 虚拟网卡以及解决无法启动服务问题。",
    h1: "Windows 教程：安装服务模式与开启 TUN 虚拟网卡",
    kw: "Clash TUN模式 服务模式安装 Windows虚拟网卡",
    summary:
      "要让终端命令行、Git、游戏联机或 Microsoft Store 应用正常走代理，需要在 Clash Verge Rev 中先安装 Service Mode（服务模式），再打开 TUN 开关。",
    sections: [
      {
        heading: "一、为什么普通系统代理覆盖不到所有软件",
        paragraphs: [
          "系统代理只在操作系统层面下发 HTTP/SOCKS5 地址，浏览器会遵守，但很多命令行工具、Python 脚本和桌面客户端会忽略系统代理直接直连。"
        ]
      },
      {
        heading: "二、安装服务模式（Service Mode）步骤",
        paragraphs: [
          "打开 Clash Verge Rev 的“设置 -> Clash 设置”，找到“服务模式”右侧的地球或盾牌图标，点击“安装”并在弹出的 Windows UAC 管理员权限窗口点击“是”。",
          "安装完成后，界面状态会变为绿色“已激活”，此时再打开“TUN 模式”总开关即可生效。"
        ]
      },
      {
        heading: "三、常见问题与杀毒软件拦截排查",
        paragraphs: [
          "如果点击安装服务模式无响应，请右键软件图标“以管理员身份运行”再试，或检查第三方安全软件是否拦截了 `clash-verge-service.exe` 后台服务注册。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：TUN 模式、VPN 隧道与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" },
      { label: "Windows 系统代理残留与端口占用排查", path: "guides/windows-system-proxy-fix/index.html" }
    ],
    sources: ["Clash Verge Rev Service Mode 官方说明"]
  },
  {
    slug: "windows-system-proxy-fix",
    platformGroup: "Windows",
    title: "Windows 关闭代理后断网修复教程 - 系统代理残留与端口排查 | 一毛机场",
    desc: "解决 Windows 电脑异常关机或退出机场软件后浏览器无法打开网页、提示代理服务器无响应的问题。",
    h1: "Windows 排障教程：关闭代理后无法上网的修复方法",
    kw: "Windows关闭代理断网 系统代理残留修复 7890端口占用",
    summary:
      "如果非正常退出代理软件，Windows 注册表中的“使用代理服务器”开关可能未自动恢复关闭，导致全机断网。只需在系统网络设置关闭代理或重置 Winsock 即可恢复。",
    sections: [
      {
        heading: "一、手动关闭 Windows 残留代理开关",
        paragraphs: [
          "按下 `Win + I` 打开 Windows 设置，进入“网络和 Internet -> 代理”，检查“手动设置代理”下的“使用代理服务器”开关是否仍处于开启状态（常见地址 `127.0.0.1:7890` 或 `7897`），将其手动切换为“关”并保存。"
        ]
      },
      {
        heading: "二、检查端口冲突与多客户端并存",
        paragraphs: [
          "如果同时安装了两个以上代理软件或浏览器代理插件，它们可能争抢同一个本地端口。建议同一时刻仅保留一个主力代理软件处于开启状态。"
        ]
      },
      {
        heading: "三、命令行网络栈重置兜底方案",
        paragraphs: [
          "若以上无效，可以管理员身份打开 PowerShell 执行 `netsh winhttp reset proxy` 清除底层 WinHTTP 代理缓存，随后重启浏览器测试国内网站连通性。"
        ]
      }
    ],
    relatedLinks: [
      { label: "通用排障：节点超时与 App 断网排查全教程", path: "guides/proxy-troubleshooting/index.html" },
      { label: "文章：电脑休眠唤醒后断连怎么快速恢复", path: "blog/pc-sleep-reconnect-fix/index.html" }
    ],
    sources: ["Windows 网络设置与 netsh 官方命令参考"]
  },

  // ==================== Android (5) ====================
  {
    slug: "android",
    platformGroup: "Android",
    title: "Android 手机教程 - v2rayNG 与代理客户端导入节点步骤 | 一毛机场",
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
      { label: "进阶教程：Android 后台保活与 Private DNS 冲突解决", path: "guides/android-battery-dns/index.html" },
      { label: "知识百科：VLESS、Trojan 与 Hysteria2 协议区别", path: "glossary/vless-trojan-hysteria2/index.html" },
      { label: "选购指南：购买机场或 VPN 前必查清单", path: "blog/before-buying-checklist/index.html" }
    ],
    sources: ["v2rayNG 开源项目文档（github.com/2dust/v2rayNG）"]
  },
  {
    slug: "android-clash-meta",
    platformGroup: "Android",
    title: "Android Clash Meta (CMFA) 教程 - 订阅导入与策略组选择 | 一毛机场",
    desc: "Android 安卓手机使用 Clash Meta for Android 导入 Clash 订阅链接、启用规则分流与节点自动测速的操作步骤。",
    h1: "Android 教程：Clash Meta for Android 配置指南",
    kw: "Clash Meta Android CMFA教程 安卓Clash",
    summary:
      "如果你的机场（如微风网络、隐形人、灵猫等）优先提供 Clash 格式订阅且你想在手机端保持与电脑端一致的分流规则，Clash Meta for Android 是最直接的免费开源选择。",
    sections: [
      {
        heading: "一、导入 Clash 格式订阅配置",
        paragraphs: [
          "安装 Clash Meta for Android 后点击主界面的“配置 -> 新配置 -> 从 URL 导入”，输入订阅名称与机场后台的 Clash 订阅地址，建议将“自动更新”设为 720 或 1440 分钟并点击右上角保存。"
        ]
      },
      {
        heading: "二、启动服务与选择策略节点",
        paragraphs: [
          "回到首页选中刚导入的配置，点击顶部“已停止”大按钮并允许系统创建 VPN 连接。连接后点击“代理”，确认右上角处于“规则模式”，按需要切换香港、日本、新加坡或美国节点。"
        ]
      },
      {
        heading: "三、开启绕过国内网络与分应用控制",
        paragraphs: [
          "在“设置 -> 网络”中保持“绕过私有网络”开启；若国内网银或企业办公软件出现兼容性问题，可在“访问控制列表”中把它们加入绕过名单。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Android 教程：v2rayNG 与 CMFA 怎么选", path: "blog/android-clients-compare/index.html" },
      { label: "知识百科：Clash 订阅与规则分流基础原理", path: "glossary/clash-subscription/index.html" }
    ],
    sources: ["ClashMetaForAndroid 开源发布说明"]
  },
  {
    slug: "android-flclash",
    platformGroup: "Android",
    title: "Android FlClash 教程 - 安装包选择与云端配置同步 | 一毛机场",
    desc: "Android 端使用开源跨平台客户端 FlClash 导入机场订阅、开启智能分流并同步桌面配置的实用指南。",
    h1: "Android 教程：FlClash 移动端配置与规则分流",
    kw: "Android FlClash 安卓多端同步客户端",
    summary:
      "FlClash 在 Android 与桌面端共享同一套界面逻辑和 Mihomo 核心，支持直接导入 Clash YAML 订阅并通过 WebDAV 跨设备备份配置文件。",
    sections: [
      {
        heading: "一、安装 Android APK 并导入订阅",
        paragraphs: [
          "下载 `arm64-v8a` 架构 APK 安装后，在“配置”页粘贴机场提供的 Clash 订阅地址，等待拉取完毕并设为当前激活配置。"
        ]
      },
      {
        heading: "二、调节分流模式与流量统计查看",
        paragraphs: [
          "启动连接后可在仪表盘实时观察上行/下行速度与当天流量消耗。务必确保模式选为“规则（Rule）”，避免国内高清视频走代理浪费机场流量配额。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Windows 教程：FlClash 安装与 WebDAV 同步", path: "guides/windows-flclash/index.html" },
      { label: "排行榜：性价比机场每 GB 成本核算", path: "ranking/value/index.html" }
    ],
    sources: ["FlClash Android 发行版说明"]
  },
  {
    slug: "android-hiddify",
    platformGroup: "Android",
    title: "Android Hiddify 教程 - 配置 sing-box 多协议与 Hysteria2 节点 | 一毛机场",
    desc: "手把手教你在 Android 手机上使用 Hiddify 客户端导入机场订阅、开启“中国地区”分流模式并配置 Hysteria2 节点。",
    h1: "Android 教程：Hiddify 客户端配置多协议订阅",
    kw: "Hiddify教程 安卓Hysteria2客户端 sing-box安卓",
    summary:
      "Hiddify 基于 sing-box 内核打造，原生兼容 VLESS、Trojan、Shadowsocks 与 Hysteria2，且内置针对中文网络环境的预设分流策略，操作非常直观。",
    sections: [
      {
        heading: "一、设置所在地区分流规则",
        paragraphs: [
          "首次打开 Hiddify 后，先进入“设置 -> 区域（Region）”，将地区选为“中国（China）”，客户端即会自动启用大陆域名与 IP 直连策略。"
        ]
      },
      {
        heading: "二、添加订阅并测试节点可用性",
        paragraphs: [
          "回到首页点击“+ 新配置文件 -> 从剪贴板添加”，导入服务商提供的通用或 sing-box 订阅链接。点击居中圆形连接按钮即可启动，点击底部节点栏可展开各地区节点并一键测速。"
        ]
      }
    ],
    relatedLinks: [
      { label: "通用教程：sing-box 多平台基础配置入门", path: "guides/sing-box/index.html" },
      { label: "文章：Hysteria2 协议优缺点与运营商限制解析", path: "blog/hysteria2-protocol-guide/index.html" }
    ],
    sources: ["Hiddify App 官方文档（hiddify.com）"]
  },
  {
    slug: "android-battery-dns",
    platformGroup: "Android",
    title: "Android 代理频繁断流排查：后台保活、私人 DNS 与分应用代理教程 | 一毛机场",
    desc: "针对小米、华为、OPPO、vivo 等国产安卓手机锁屏后梯子掉线、网页打不开的问题，提供电池优化与私人 DNS 排查教程。",
    h1: "Android 排障教程：后台保活、私人 DNS 与分应用代理",
    kw: "安卓梯子断连 后台保活 私人DNS冲突 分应用代理",
    summary:
      "安卓手机锁屏几分钟就断连，90% 是系统省电策略杀死了 VPN 后台进程，或是开启了与客户端冲突的“私人 DNS（Private DNS）”。",
    sections: [
      {
        heading: "一、解除电池优化与锁定后台任务",
        paragraphs: [
          "打开手机“设置 -> 应用管理 -> 对应代理客户端 -> 省电策略”，将其设为“无限制”或“允许后台高耗电”；同时在最近任务多任务卡片页面下拉锁定该应用。"
        ]
      },
      {
        heading: "二、关闭系统自带私人 DNS 冲突",
        paragraphs: [
          "在“设置 -> 连接与共享 -> 私人 DNS”中检查是否配置了第三方 DoT 地址。部分代理客户端在开启 Fake-IP 模式时若同时叠加系统私人 DNS，会导致海外域名解析失败，建议将其设为“关闭”或“自动”。"
        ]
      },
      {
        heading: "三、利用分应用代理避免国内软件卡顿",
        paragraphs: [
          "如果发现国内银行、地图或打车软件加载变慢，可在代理客户端内启用“黑名单模式（绕过选中应用）”，勾选常用国内应用使其完全不经过本地代理通道。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：手机挂着节点耗电严重怎么办", path: "blog/mobile-battery-drain-tips/index.html" },
      { label: "知识百科：TUN 模式与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" }
    ],
    sources: ["Android VPNService 后台机制与各厂商电源管理说明"]
  },

  // ==================== iOS / iPadOS (5) ====================
  {
    slug: "ios",
    platformGroup: "iOS",
    title: "iOS 教程 - Shadowrocket（小火箭）下载注意与节点订阅配置 | 一毛机场",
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
      { label: "进阶教程：Shadowrocket 分流规则与测速技巧", path: "guides/ios-shadowrocket-rules/index.html" },
      { label: "安全教程：外区 Apple ID 注册与安全退出指南", path: "guides/ios-apple-id-safety/index.html" },
      { label: "推荐专题：AI 服务访问方案参考", path: "recommend/ai/index.html" }
    ],
    sources: ["Apple App Store Shadowrocket 官方商店公开信息"]
  },
  {
    slug: "ios-shadowrocket-rules",
    platformGroup: "iOS",
    title: "iOS Shadowrocket 进阶教程 - 本地分流规则导入与连通性测速 | 一毛机场",
    desc: "教你在 iPhone 小火箭 Shadowrocket 中导入常见分流规则、开启按需连接（On Demand）与正确判读连通性测试结果。",
    h1: "iOS 教程：Shadowrocket 分流规则导入与按需连接",
    kw: "Shadowrocket规则配置 小火箭分流教程 iOS按需连接",
    summary:
      "只导入节点而不配对规则，或者误选了“代理（Proxy）”全局模式，会导致国内应用绕远路变慢。通过“配置”栏更新规则集并开启按需连接，能显著提升日常体验。",
    sections: [
      {
        heading: "一、选择或更新分流配置文件",
        paragraphs: [
          "打开 Shadowrocket 底部“配置”选项卡，可使用内置默认规则或使用正规开源分流配置 URL（如常见的白名单/绕过大陆规则），点击后选择“使用配置”激活。"
        ]
      },
      {
        heading: "二、在首页进行连通性测试筛选节点",
        paragraphs: [
          "点击首页“连通性测试”，小火箭会向各节点发起延迟探测，右侧显示的绿色毫秒数值代表握手延迟。建议在“设置 -> 延迟测试方法”中设为 `CONNECT` 模式以获得更贴近实际网页打开的参考。"
        ]
      },
      {
        heading: "三、设置按需连接（Wi-Fi / 蜂窝自动重连）",
        paragraphs: [
          "进入“设置 -> 按需连接”，勾选“按需连接”，即可在切换 Wi-Fi 与 5G 蜂窝移动网络时自动保持隧道在线，减少手工重连。"
        ]
      }
    ],
    relatedLinks: [
      { label: "知识百科：Clash 订阅与规则分流基础原理", path: "glossary/clash-subscription/index.html" },
      { label: "文章：绕过大陆地址与规则集有什么区别", path: "blog/rulesets-acl4ssr-guide/index.html" }
    ],
    sources: ["Shadowrocket 配置与规则语法公开参考"]
  },
  {
    slug: "ios-stash",
    platformGroup: "iOS",
    title: "iOS Stash 教程 - Clash 规则兼容客户端导入与覆写设置 | 一毛机场",
    desc: "介绍 iPhone/iPad 使用 Stash 客户端导入机场 Clash 订阅链接、配置策略组与启用覆写模块的完整方法。",
    h1: "iOS 教程：Stash 导入 Clash 订阅与覆写配置",
    kw: "Stash教程 iOS Clash客户端 苹果Stash设置",
    summary:
      "Stash 是面向 iOS/macOS 设计的 Clash 规则兼容付费客户端，适合习惯使用 Clash YAML 配置、希望在手机上完整保留电脑端策略组与覆写规则的用户。",
    sections: [
      {
        heading: "一、一键或手动添加配置文件",
        paragraphs: [
          "大多数提供 Clash 订阅的机场（如微风网络、隐形人、梯子云等）在后台均支持“导入到 Stash”。若无法一键跳转，可进入 Stash“配置 -> 下载配置文件”粘贴 Clash 订阅 URL。"
        ]
      },
      {
        heading: "二、覆写与策略组调优",
        paragraphs: [
          "在“覆写”菜单中可以加载通用规则或 AI/流媒体补全分流，无需手动修改原始订阅文件，每次机场更新订阅后覆写仍会自动生效。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：iOS 端 Shadowrocket、Stash 与 Loon 怎么选", path: "blog/ios-clients-compare/index.html" },
      { label: "iOS 教程：Shadowrocket 订阅配置入门", path: "guides/ios/index.html" }
    ],
    sources: ["Stash 官方使用文档（stash.ws）"]
  },
  {
    slug: "ios-loon",
    platformGroup: "iOS",
    title: "iOS Loon 教程 - 订阅导入、分流策略与插件模块化配置 | 一毛机场",
    desc: "讲解 iPhone 使用 Loon 代理工具添加节点订阅、设置分流策略组以及开启网络调试面板的基础步骤。",
    h1: "iOS 教程：Loon 节点订阅与分流策略入门",
    kw: "Loon教程 iOS代理工具 苹果Loon设置",
    summary:
      "Loon 同样是 iOS 生态成熟的网络工具之一，亮点在于分流策略清晰与模块化插件生态，适合愿意按个人喜好整理订阅与规则的 iPhone 用户。",
    sections: [
      {
        heading: "一、添加机场节点订阅",
        paragraphs: [
          "进入 Loon“节点 -> 订阅 -> 右上角 +”，填入订阅名称与机场链接并启用“自动更新”。拉取完毕后可在节点页面进行批量测速。"
        ]
      },
      {
        heading: "二、配置基础分流策略",
        paragraphs: [
          "前往“配置 -> 分流”，建议搭配官方或主流开源直连/代理规则集，在底部确认运行模式为“自动分流”而非全局直连或全局代理。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：iOS 端 Shadowrocket、Stash 与 Loon 对比", path: "blog/ios-clients-compare/index.html" },
      { label: "推荐专题：流媒体解锁大流量方案参考", path: "recommend/streaming/index.html" }
    ],
    sources: ["Loon 官方手册公开信息"]
  },
  {
    slug: "ios-apple-id-safety",
    platformGroup: "iOS",
    title: "iOS 下载海外客户端安全指南：外区 Apple ID 注册与防锁机要点 | 一毛机场",
    desc: "说明如何安全获取海外地区 App Store 客户端（如 Shadowrocket），严防因共享账号登录 iCloud 导致设备被远程锁定的风险。",
    h1: "iOS 安全教程：外区 Apple ID 使用与防锁机指南",
    kw: "外区Apple ID安全 iOS小火箭下载防锁机",
    summary:
      "在 iOS 上下载海外网络工具时，最容易出现的安全事故是把别人提供的公共 Apple ID 误登进手机“设置 -> iCloud”。记住核心铁律：只登录 App Store，绝不登录 iCloud。",
    sections: [
      {
        heading: "一、为什么自己注册外区 Apple ID 最稳妥",
        paragraphs: [
          "使用个人邮箱与可控手机号自行注册美区/港区 Apple ID，账号所有权完全归自己所有，后续更新客户端版本时无需再次四处借号。"
        ]
      },
      {
        heading: "二、万一临时切换账号的唯一安全位置",
        paragraphs: [
          "必须打开蓝色图标的“App Store”应用，点击右上角头像拉到最底部退出当前账号后登录。如果弹窗提示“Apple ID 安全”升级双重认证，务必点“其他选项 -> 不升级”，绝不在系统“设置”首页登录第三方账号。"
        ]
      }
    ],
    relatedLinks: [
      { label: "iOS 教程：Shadowrocket 订阅配置与分流说明", path: "guides/ios/index.html" },
      { label: "文章：购买机场或 VPN 前必查 8 项安全清单", path: "blog/before-buying-checklist/index.html" }
    ],
    sources: ["Apple 官方账户安全与 App Store 区域切换说明"]
  },

  // ==================== macOS (5) ====================
  {
    slug: "macos",
    platformGroup: "macOS",
    title: "macOS 教程 - Clash Verge Rev / Mihomo 桌面端代理与 TUN 模式配置 | 一毛机场",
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
      { label: "进阶教程：macOS 终端、Git 与 Homebrew 走代理设置", path: "guides/macos-terminal-git-proxy/index.html" },
      { label: "知识百科：TUN 模式与 DNS 泄露防护说明", path: "glossary/tun-mode-dns-leak/index.html" }
    ],
    sources: ["Clash Verge Rev macOS 发行版官方说明"]
  },
  {
    slug: "macos-clashx-mihomo",
    platformGroup: "macOS",
    title: "macOS 菜单栏客户端设置教程 - 开机自启、混合端口与快捷切换 | 一毛机场",
    desc: "面向 Mac 用户讲解桌面代理客户端在菜单栏快速切节点、配置开机自动启动以及校验混合端口（Mixed Port）的设置技巧。",
    h1: "macOS 教程：菜单栏快捷控制与开机自启配置",
    kw: "Mac菜单栏梯子 macOS Mihomo 开机自启",
    summary:
      "将代理客户端固定在 macOS 顶部菜单栏，可以在不切换工作窗口的前提下实时查看节点延迟、切换代理模式和观察实时流量。",
    sections: [
      {
        heading: "一、开启菜单栏托盘与开机自动启动",
        paragraphs: [
          "在 Clash Verge Rev 或同类客户端的“设置 -> 应用设置”中打开“开机启动”与“静默启动”，让软件开机后自动最小化驻留顶部菜单栏，不弹窗打扰工作流。"
        ]
      },
      {
        heading: "二、确认混合端口（Mixed Port）",
        paragraphs: [
          "Mihomo 默认使用单一混合端口（如 `7897` 或 `7890`）同时监听 HTTP 与 SOCKS5 协议，方便局域网其他设备或浏览器插件统一连接。"
        ]
      }
    ],
    relatedLinks: [
      { label: "macOS 教程：客户端基础配置与系统权限", path: "guides/macos/index.html" },
      { label: "文章：浏览器插件 SwitchyOmega 与系统代理对比", path: "blog/browser-proxy-extension-vs-system/index.html" }
    ],
    sources: ["Mihomo Mixed Port 配置文档"]
  },
  {
    slug: "macos-terminal-git-proxy",
    platformGroup: "macOS",
    title: "macOS 终端代理教程 - Git、Homebrew、npm 与 curl 走机场节点设置 | 一毛机场",
    desc: "解决 Mac 终端命令行下载 GitHub 仓库、Homebrew 更新或 pip/npm 安装超时的问题，提供环境变量与 Git 专属代理配置。",
    h1: "macOS 教程：终端 Terminal、Git 与 Homebrew 走代理设置",
    kw: "Mac终端代理 Git代理配置 Homebrew走代理",
    summary:
      "浏览器能打开 GitHub 但终端里 `git clone` 依然超时的原因，在于命令行工具默认不读取 macOS 系统 HTTP 代理。你可以临时注入环境变量，或为 Git 单独配置本地端口。",
    sections: [
      {
        heading: "一、在当前终端会话临时启用代理",
        paragraphs: [
          "假设你的客户端混合端口是 `7897`，在 Zsh 终端执行以下两行命令即可让 curl、Homebrew 和 npm 立即走代理："
        ],
        bullets: [
          "`export http_proxy=http://127.0.0.1:7897`",
          "`export https_proxy=http://127.0.0.1:7897`",
          "用完想取消时执行 `unset http_proxy https_proxy`。"
        ]
      },
      {
        heading: "二、仅针对 GitHub 设置 Git 代理",
        paragraphs: [
          "如果公司内网有私有 Git 仓库不能走代理，不建议设全局 Git 代理，而是只针对 GitHub 域名设置：`git config --global http.https://github.com.proxy http://127.0.0.1:7897`。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：GitHub 与开发工具加速分流技巧", path: "blog/developer-github-npm-proxy/index.html" },
      { label: "macOS 排障：开启 TUN 后局域网或 DNS 异常", path: "guides/macos-tun-dns-fix/index.html" }
    ],
    sources: ["Git Config 与 curl 环境变量官方文档"]
  },
  {
    slug: "macos-surge-basic",
    platformGroup: "macOS",
    title: "macOS Surge 基础入门教程 - 机场订阅接入、增强模式与规则抓包 | 一毛机场",
    desc: "帮助 Mac 进阶用户快速上手 Surge 桌面版，包含远程托管配置导入、增强模式（Enhanced Mode）与请求详情查看。",
    h1: "macOS 教程：Surge 配置文件导入与增强模式基础",
    kw: "Surge Mac教程 Surge机场配置 增强模式",
    summary:
      "Surge for Mac 是 macOS 上性能与网络调试功能极强的付费工具，核心优势在于稳定的增强模式（类 TUN 全局接管）以及可视化的实时请求日志诊断。",
    sections: [
      {
        heading: "一、导入托管配置（Managed Profile）",
        paragraphs: [
          "若服务商提供 Surge 专用订阅地址，打开 Surge 主菜单选择“从 URL 安装配置”，即可自动保持节点列表与远端同步。"
        ]
      },
      {
        heading: "二、开启增强模式解决 CLI 与虚拟网卡需求",
        paragraphs: [
          "在 Surge 菜单勾选“增强模式（Enhanced Mode）”并按提示输入管理员密码后，Surge 将创建虚拟网卡接口接管系统全部出站流量，无需再手工配置终端代理变量。"
        ]
      }
    ],
    relatedLinks: [
      { label: "macOS 教程：Clash Verge Rev 免费开源方案", path: "guides/macos/index.html" },
      { label: "教程：订阅转换原理与安全使用指南", path: "guides/subconverter-local/index.html" }
    ],
    sources: ["Surge 官方用户手册（manual.nssurge.com）"]
  },
  {
    slug: "macos-tun-dns-fix",
    platformGroup: "macOS",
    title: "macOS TUN 模式排障教程 - 解决局域网访问异常与 DNS 无法解析 | 一毛机场",
    desc: "排查 Mac 开启客户端 TUN 模式后无法连接公司内网域名、NAS 设备或退出后 DNS 解析失灵的具体步骤。",
    h1: "macOS 排障教程：开启 TUN 模式后的局域网与 DNS 修复",
    kw: "Mac TUN模式断网 macOS DNS异常修复",
    summary:
      "macOS 开启 TUN 虚拟网卡后如果强行接管了局域网网段或修改了系统 DNS，可能导致访问公司内网或路由器管理页面失败，通常通过排除私有 IP 段与刷新系统 DNS 即可解决。",
    sections: [
      {
        heading: "一、确认跳过私有网络与局域网域名",
        paragraphs: [
          "在客户端设置中检查是否开启了“绕过局域网地址（Skip Proxy / Bypass LAN）”，确保 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 及 `.local` 域名直连。"
        ]
      },
      {
        heading: "二、刷新 macOS DNS 缓存与检查网络接口",
        paragraphs: [
          "退出客户端后若网页打不开，打开“系统设置 -> 网络 -> 当前 Wi-Fi -> 详细信息 -> DNS”，清理残留的 `198.18.0.2` 等虚拟 DNS，并在终端运行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：为什么开启代理后本地 NAS 或打印机连不上", path: "blog/lan-nas-printer-proxy-fix/index.html" },
      { label: "知识百科：TUN 模式与 DNS 泄露防护", path: "glossary/tun-mode-dns-leak/index.html" }
    ],
    sources: ["Apple macOS mDNSResponder 与网络接口管理说明"]
  },

  // ==================== Linux 与软路由 (5) ====================
  {
    slug: "linux-clash-mihomo",
    platformGroup: "Linux",
    title: "Linux 运行 Mihomo 教程 - 命令行守护进程与面板管理 | 一毛机场",
    desc: "在 Ubuntu / Debian / Arch Linux 上下载 Mihomo（Clash Meta）二进制文件、配置 systemd 服务并通过网页控制面板切换节点。",
    h1: "Linux 教程：使用 Mihomo 守护进程与 Web 面板管理节点",
    kw: "Linux梯子教程 Ubuntu Clash配置 Mihomo systemd",
    summary:
      "Linux 桌面与服务器环境可以通过轻量二进制内核 Mihomo 配合 systemd 开机自启，并使用外部控制面板（如 Metacubexd）在浏览器中直观切换机场节点。",
    sections: [
      {
        heading: "一、下载二进制文件与配置文件",
        paragraphs: [
          "从 Mihomo 官方发布页获取对应 `linux-amd64` 或 `linux-arm64` 压缩包，解压后重命名为 `mihomo` 放入 `/usr/local/bin/` 并赋予执行权限（`chmod +x`）。",
          "在 `/etc/mihomo/` 目录放置你的 `config.yaml` 订阅配置文件，确认配置文件内包含 `external-controller: 127.0.0.1:9090` 以便面板控制。"
        ]
      },
      {
        heading: "二、注册 systemd 后台服务",
        paragraphs: [
          "创建 `/etc/systemd/system/mihomo.service`，设置 `ExecStart=/usr/local/bin/mihomo -d /etc/mihomo`，然后执行 `systemctl enable --now mihomo` 即可常驻后台稳定运行。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Linux 教程：Docker 与服务器配置代理端口", path: "guides/linux-docker-proxy/index.html" },
      { label: "文章：什么是 Mihomo 内核及其生态优势", path: "blog/what-is-mihomo-core/index.html" }
    ],
    sources: ["MetaCubeX/mihomo Linux 部署参考文档"]
  },
  {
    slug: "linux-docker-proxy",
    platformGroup: "Linux",
    title: "Linux 与 Docker 代理配置教程 - 拉取镜像与 apt/curl 加速设置 | 一毛机场",
    desc: "讲解在 Linux 环境下为 Docker daemon 配置 HTTP_PROXY、解决拉取海外镜像超时以及区分宿主机与容器网络出口的方法。",
    h1: "Linux 教程：Docker 拉取镜像与系统命令行代理配置",
    kw: "Docker代理设置 Linux配置HTTP代理 拉取镜像加速",
    summary:
      "Docker 拉取镜像是由 `dockerd` 守护进程执行的，单纯在终端执行 `export http_proxy` 不会对 `docker pull` 生效，必须为 Docker 的 systemd 服务单独注入代理环境变量。",
    sections: [
      {
        heading: "一、为 dockerd 服务配置代理",
        paragraphs: [
          "创建 `/etc/systemd/system/docker.service.d/http-proxy.conf`，写入 `[Service]` 段落并配置 `Environment=\"HTTP_PROXY=http://127.0.0.1:7890\"`、`\"HTTPS_PROXY=http://127.0.0.1:7890\"` 与 `\"NO_PROXY=localhost,127.0.0.1\"`。",
          "保存后依次运行 `sudo systemctl daemon-reload` 和 `sudo systemctl restart docker` 即可生效。"
        ]
      },
      {
        heading: "二、注意容器内部访问宿主机端口",
        paragraphs: [
          "如果希望容器内应用也共用代理，代理程序需允许局域网接入，并且避免将代理写死为仅监听 `127.0.0.1`。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Linux 教程：Mihomo 守护进程配置", path: "guides/linux-clash-mihomo/index.html" },
      { label: "macOS 教程：终端与 Git 走代理配置", path: "guides/macos-terminal-git-proxy/index.html" }
    ],
    sources: ["Docker 官方 Daemon Proxy 文档（docs.docker.com）"]
  },
  {
    slug: "openwrt-openclash",
    platformGroup: "软路由",
    title: "OpenWrt OpenClash 教程 - 订阅导入、Meta 内核切换与 Fake-IP 设置 | 一毛机场",
    desc: "详细讲解 OpenWrt 软路由下 OpenClash 的基础部署要点，包含订阅更新、切换 Mihomo 内核、绕过大陆 IP 与 DNS 防泄露设置。",
    h1: "OpenWrt 教程：OpenClash 订阅管理与 Fake-IP 模式",
    kw: "OpenClash教程 软路由机场设置 Fake-IP",
    summary:
      "在 OpenWrt 软路由配置 OpenClash 可以让家中全部设备无感联网，核心要点是选对兼容 VLESS/Hysteria2 的 Meta 内核，并妥善配置 DNS 防止国内视频流量误入代理。",
    sections: [
      {
        heading: "一、切换兼容最新协议的内核",
        paragraphs: [
          "进入 OpenClash“插件设置 -> 版本更新”，确保已安装最新的 Clash Meta（Mihomo）内核，否则导入微风网络、隐形人或暮光网络中的 VLESS / Hysteria2 节点时会报错无法启动。"
        ]
      },
      {
        heading: "二、配置订阅并勾选大陆绕过",
        paragraphs: [
          "在“配置订阅”添加机场链接并设置每天定时更新。在“插件设置 -> 模式设置”选择“Fake-IP（增强）模式”，同时开启“仅允许常用端口流量”或检查内网设备直连白名单，防止家中 NAS BT 下载耗尽机场月流量。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：Fake-IP 与 Redir-Host 模式有什么区别", path: "blog/fakeip-vs-redir-host/index.html" },
      { label: "文章：为什么下载 BT 必须配置直连规则", path: "blog/bt-p2p-direct-rule-warning/index.html" }
    ],
    sources: ["vernesong/OpenClash Wiki 说明"]
  },
  {
    slug: "openwrt-passwall",
    platformGroup: "软路由",
    title: "OpenWrt PassWall 教程 - 节点订阅、分流规则与双核协同入门 | 一毛机场",
    desc: "讲解在 OpenWrt 路由器使用 PassWall 插件导入机场通用订阅、设置 Xray/sing-box 节点分流以及降低路由器内存占用的方法。",
    h1: "OpenWrt 教程：PassWall 订阅导入与规则分流设置",
    kw: "PassWall教程 OpenWrt机场 路由器节点配置",
    summary:
      "相比 OpenClash，PassWall 界面更偏向节点列表与规则列表分离式配置，对小内存硬路由或习惯直接导入 V2Ray/Base64 订阅的用户非常友好。",
    sections: [
      {
        heading: "一、添加节点订阅并手动更新",
        paragraphs: [
          "进入 PassWall“节点订阅 -> 添加”，填入机场提供的 V2Ray / 通用订阅地址，勾选“自动更新订阅”并点击“手动订阅”，节点列表内便会出现各地区线路。"
        ]
      },
      {
        heading: "二、设置“中国列表以外”分流与规则更新",
        paragraphs: [
          "在“基本设置 -> 主要”选定默认 TCP/UDP 节点，并将 TCP 默认代理模式设为“中国列表以外”，同时在“规则管理”定期更新大陆白名单与 GeoIP/GeoSite 数据。"
        ]
      }
    ],
    relatedLinks: [
      { label: "OpenWrt 教程：OpenClash 订阅与 Fake-IP", path: "guides/openwrt-openclash/index.html" },
      { label: "知识百科：GeoIP 与 GeoSite 数据库作用", path: "blog/geoip-geosite-rules-explained/index.html" }
    ],
    sources: ["OpenWrt PassWall 社区文档参考"]
  },
  {
    slug: "router-lan-sharing",
    platformGroup: "软路由",
    title: "局域网共享代理教程 - 让电视盒子、Switch 与 PS5 通过电脑连机场 | 一毛机场",
    desc: "手把手教你在 Windows 或 Mac 代理软件中开启“允许局域网连接”，让智能电视、Apple TV、Switch 或 PS5 共用电脑上的机场节点。",
    h1: "局域网共享教程：让游戏机与电视盒子通过电脑走代理",
    kw: "允许局域网连接 Switch代理设置 PS5代理 电视盒子梯子",
    summary:
      "游戏机和部分电视系统无法直接安装代理软件，只要在同一局域网的电脑客户端开启“允许局域网连接（Allow LAN）”，并在游戏机网络设置填入电脑内网 IP 和端口即可共用。",
    sections: [
      {
        heading: "一、开启客户端局域网访问并查看电脑内网 IP",
        paragraphs: [
          "在 Clash Verge Rev 设置中打开“允许局域网连接（Allow LAN）”，记住混合端口（如 `7897`）。随后在电脑网络详情查看当前内网 IPv4 地址（例如 `192.168.1.105`），并在电脑防火墙放行该端口入站请求。"
        ]
      },
      {
        heading: "二、在游戏机或电视端填入 HTTP 代理信息",
        paragraphs: [
          "进入 Switch、PS5 或电视的 Wi-Fi 高级设置，将代理服务器设置为“启用”，地址填写电脑内网 IP（`192.168.1.105`），端口填写 `7897` 即可测试连接。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：电视盒子（Apple TV / Android TV）看流媒体接入对比", path: "blog/tv-box-streaming-proxy-guide/index.html" },
      { label: "文章：机场节点能替代专业游戏加速器吗", path: "blog/airport-vs-game-booster/index.html" }
    ],
    sources: ["HTTP/SOCKS5 局域网代理端口通用配置说明"]
  },

  // ==================== 通用内核与进阶排障 (4) ====================
  {
    slug: "sing-box",
    platformGroup: "通用与排障",
    title: "sing-box 通用内核教程 - 多协议兼容与配置文件结构入门 | 一毛机场",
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
      { label: "Android 教程：Hiddify (sing-box 内核) 上手", path: "guides/android-hiddify/index.html" },
      { label: "知识百科：VLESS、Trojan 与 Hysteria2 协议对比", path: "glossary/vless-trojan-hysteria2/index.html" }
    ],
    sources: ["SagerNet/sing-box 官方文档（sing-box.sagernet.org）"]
  },
  {
    slug: "subconverter-local",
    platformGroup: "通用与排障",
    title: "订阅格式转换与隐私安全教程 - V2Ray 转 Clash 与本地转换注意 | 一毛机场",
    desc: "解决机场仅提供单一订阅格式导致客户端无法导入的问题，讲解常见订阅格式差异及为什么要谨慎使用陌生公共在线转换网站。",
    h1: "订阅转换教程：格式不兼容怎么处理及隐私注意",
    kw: "订阅转换教程 V2Ray转Clash 订阅链接安全",
    summary:
      "当手头的机场只提供 Base64 节点链接而你的软件需要 Clash YAML 或 sing-box JSON 时，就需要订阅转换。涉及隐私安全时，优先选择机场后台原生格式或本地自建转换，避免随意把带个人 Token 的链接粘贴进不明在线转换器。",
    sections: [
      {
        heading: "一、先检查机场后台是否已提供多格式链接",
        paragraphs: [
          "目前微风网络、暮光网络、飞猫云、隐形人等常见机场的控制面板通常内置“复制 Clash 订阅”、“复制 Shadowrocket 订阅”和“复制 sing-box 订阅”多个按钮，优先直接使用原生订阅最安全。"
        ]
      },
      {
        heading: "二、必须转换时的安全注意事项",
        paragraphs: [
          "把个人订阅 URL 提交给第三方公共后端，意味着该转换服务器能看见你的所有节点地址与鉴权凭据。如需自定义规则分组转换，建议在本地电脑或自有服务器上运行开源 `subconverter`。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：机场订阅链接泄露了怎么处理", path: "blog/subscription-link-leaked-fix/index.html" },
      { label: "知识百科：订阅链接与 Clash 规则分流原理", path: "glossary/clash-subscription/index.html" }
    ],
    sources: ["tindy2013/subconverter 开源项目说明"]
  },
  {
    slug: "clash-mixin-override",
    platformGroup: "通用与排障",
    title: "Clash / Mihomo 规则覆写教程 - 自定义域名直连或强制走代理 | 一毛机场",
    desc: "教你在 Clash Verge Rev 中使用全局扩展覆写（Merge / Script），解决机场每次更新订阅后自定义分流规则被覆盖重置的痛点。",
    h1: "进阶教程：Clash / Mihomo 全局覆写自定义分流规则",
    kw: "Clash覆写教程 Mihomo Merge配置 自定义分流规则",
    summary:
      "直接编辑导入后的订阅 YAML 文件，在下次机场更新节点时会被全部覆盖。正确做法是在 Clash Verge Rev 的“覆写（Profiles -> 全局扩展配置）”里附加你的专属规则。",
    sections: [
      {
        heading: "一、为什么不能直接改原订阅文件",
        paragraphs: [
          "订阅每次刷新都会从远端重新覆盖本地文件，因此直接修改订阅内容属于“临时修改”。通过 Merge 或 JavaScript 扩展脚本注入的规则会在每次配置激活时自动叠加到最新节点列表上。"
        ]
      },
      {
        heading: "二、常用规则追加示例",
        paragraphs: [
          "若希望特定公司内网域名直连，或让某海外工具域名强制走指定策略组，只需在 Merge 配置文件中利用 `+rules` 前置插入诸如 `DOMAIN-SUFFIX,example.com,DIRECT` 的规则条目即可。"
        ]
      }
    ],
    relatedLinks: [
      { label: "Windows 教程：Clash Nyanpasu 内核与覆写", path: "guides/windows-clash-nyanpasu/index.html" },
      { label: "文章：为什么国内网站不应该走代理节点", path: "blog/why-domestic-sites-need-direct/index.html" }
    ],
    sources: ["Clash Verge Rev Merge & Script 官方示例"]
  },
  {
    slug: "proxy-troubleshooting",
    platformGroup: "通用与排障",
    title: "机场节点无法联网全套排障教程 - 系统时间、证书与 DNS 逐项排查 | 一毛机场",
    desc: "遇到订阅更新失败、全部节点超时（Timeout）或网页提示证书无效时，按照本教程 5 步快速定位是本地网络、系统时间还是订阅失效问题。",
    h1: "通用排障教程：节点全部超时与连接异常 5 步排查法",
    kw: "机场节点全部超时 订阅更新失败 系统时间误差 排障教程",
    summary:
      "遇到全部节点同时变红超时，别急着怀疑机场停服，先检查本地设备系统时间误差（超过 90 秒会导致 TLS/Trojan/VMess 握手失败）、订阅是否过期以及客户端内核版本。",
    sections: [
      {
        heading: "步骤 1：核对电脑/手机系统时间与时区",
        paragraphs: [
          "Trojan、VLESS 与部分加密协议高度依赖精准时间戳，如果双系统切换或主板电池问题导致系统时间偏差超过 1–2 分钟，全站节点都会连接失败。开启系统“自动设置时间”并立即同步。"
        ]
      },
      {
        heading: "步骤 2：核对套餐剩余流量与到期日期",
        paragraphs: [
          "登录机场官网控制面板，查看当月流量是否已用尽、套餐是否过期，或者是否因多设备并发超限被临时封锁。"
        ]
      },
      {
        heading: "步骤 3–5：更新订阅、测试直连网络与重启内核",
        paragraphs: [
          "先关闭代理确认本地宽带本身正常上网；接着在客户端手动点击“更新订阅”获取最新节点域名与端口；最后检查防火墙或其它 VPN 软件是否冲突，重启客户端核心。"
        ]
      }
    ],
    relatedLinks: [
      { label: "文章：机场控制台打不开或订阅拉取失败怎么办", path: "blog/airport-panel-subscription-fail/index.html" },
      { label: "Windows 教程：关闭代理后断网修复方法", path: "guides/windows-system-proxy-fix/index.html" }
    ],
    sources: ["TLS / V2Ray / Mihomo 客户端常见报错排查汇总"]
  }
];
