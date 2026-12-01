# Bing Webmaster Tools 操作指南（yimaojichang.world）

本文档说明在网站部署上线至 `https://yimaojichang.world` 后，如何配置与使用 **Bing Webmaster Tools（必应站长工具）**。凡涉及账号登录、DNS 验证与第三方授权的步骤，均需人工在浏览器中操作完成。

## 1. 网站添加与所有权验证（需人工登录）

1. 使用微软账号登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)。
2. 点击 **Add a site**，输入正式域名：`https://yimaojichang.world`。
3. 选择以下任一方式完成所有权验证（推荐 DNS 或 Cloudflare 自动集成）：
   - **方法 A（DNS TXT/CNAME 验证，推荐）**：在域名 DNS 解析（如 Cloudflare DNS）添加 Bing 提供的 CNAME 或 TXT 记录，等待生效后点击 Verify。
   - **方法 B（XML 文件验证）**：下载 Bing 提供的 `BingSiteAuth.xml` 放至网站根目录并推送上线后点击 Verify。
   - **方法 C（Google Search Console 导入）**：若已在 GSC 完成验证，可直接授权导入。

## 2. Sitemap 提交与核验

1. 进入左侧菜单 **Sitemaps** -> **Submit sitemap**。
2. 依次或优先提交主索引地址：
   - `https://yimaojichang.world/sitemap-index.xml`
   - `https://yimaojichang.world/sitemap.xml`
3. 确认返回状态为 `Success`，并核对发现的 URL 数量与实际发布页面一致（404 与 noindex 页面已被排除）。

## 3. IndexNow 配置与验证

本项目已在根目录放置 IndexNow 验证密钥文件：
- 密钥文件：`https://yimaojichang.world/e8b4c2a19d7f46b38c10a5e2d74f9b31.txt`
- 配置文件：`indexnow.config.json`

上线后验证步骤：
1. 在浏览器访问 `https://yimaojichang.world/e8b4c2a19d7f46b38c10a5e2d74f9b31.txt`，确认返回 HTTP 200 且内容为 `e8b4c2a19d7f46b38c10a5e2d74f9b31`。
2. 仅在**新增页面**或**实质更新页面**上线后运行：
   - 推送变更页面：`npm run indexnow`
   - 推送单个 URL：`npm run indexnow -- --url https://yimaojichang.world/blog/how-to-choose-airport/`
   - 试运行检查（不发网络请求）：`npm run indexnow -- --dry-run`
3. 在 Bing Webmaster Tools -> **IndexNow** 面板查看提交记录与 HTTP 状态。
   - **重要提示**：IndexNow 返回 `200 OK` 或 `202 Accepted` 仅代表必应已接收通知，**不代表页面已被收录或获得排名**。

## 4. URL Inspection（URL 检查工具）

1. 在 Bing Webmaster Tools 打开 **URL Inspection**，输入重点页面（如首页、`https://yimaojichang.world/recommend/budget/`、`https://yimaojichang.world/compare/`）。
2. 检查 **Live URL** 抓取结果，确认：
   - Canonical 指向正确正式 URL；
   - Title、Meta Description、H1 可被无 JS 正常读取；
   - 结构化数据（Organization / WebSite / BreadcrumbList / Article）无报错。

## 5. Search Performance（搜索表现）

- 每周查看 **Search Performance** 报表，重点跟踪主攻关键词（`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`）的展示量（Impressions）、点击量（Clicks）与平均排名变化，对照 `docs/keyword-map.csv` 排查是否存在页面意图重叠。

## 6. Index Coverage（索引覆盖率）

- 在 **Site Explorer / Index Coverage** 中关注：
  - `Indexed` 数量变化；
  - 是否出现 `Excluded`（如 Canonical 冲突、软 404、重复页面）；
  - 确保 `404.html` 未被纳入 Sitemap。

## 7. Crawl Issues（抓取问题排查）

- 定期查看 **Reports & Data -> Crawl Information**：
  - 检查 4xx/5xx 状态码；
  - 检查 `robots.txt` 是否误封锁 `css/style.css` 或 `js/*.js`；
  - 若发现死链，先在本地运行 `npm run check:links` 定位修复并重新提交。
