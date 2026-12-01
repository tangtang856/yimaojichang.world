# GitHub 与 Cloudflare Pages 部署指南

## 1. 本地验证与构建

本项目采用纯静态 HTML + 原生 CSS + 轻量原生 JS 架构，所有页面均使用严格相对路径，既支持本地直接双击 `index.html`（`file://` 协议）浏览，也支持标准静态托管部署。

执行完整质检与构建：

```bash
npm install
npm test
npm run build
```

- `npm test` 会依次运行：
  1. `scripts/audit-seo.ts`（检查 Title、Description、唯一 H1、Canonical、Robots、Schema、未替换变量与根绝对路径规范）
  2. `scripts/check-links.ts`（检查全站内链与资源路径有效性）
  3. `scripts/validate-content.ts`（检查空页、内容规范与 Sitemap 一致性）
- `npm run build` 会将干净的静态站点输出至 `dist/` 目录。

## 2. GitHub 仓库配置

关联远程仓：`https://github.com/tangtang856/yimaojichang.world`

```bash
git status
git branch -M main
git remote add origin https://github.com/tangtang856/yimaojichang.world.git
git push -u origin main
```

## 3. Cloudflare Pages 部署配置（需人工操作）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 授权并选择仓库 `tangtang856/yimaojichang.world`。
3. 填写构建配置：
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 保存并触发首次部署。
5. 部署完成后，在 **Custom domains** 绑定正式域名 `yimaojichang.world`（建议同步将 `www.yimaojichang.world` 301 重定向至主域名 `https://yimaojichang.world`，保证 Canonical 唯一）。
6. 开启 Cloudflare SSL/TLS（Full / Strict）与自动 HTTPS 重写。

## 4. 上线后检查与 IndexNow 推送

1. 访问 `https://yimaojichang.world/robots.txt` 与 `https://yimaojichang.world/sitemap-index.xml`，确认可正常读取。
2. 访问 `https://yimaojichang.world/e8b4c2a19d7f46b38c10a5e2d74f9b31.txt`，确认密钥返回正确。
3. 仅在新增或实质更新页面上线后执行 `npm run indexnow` 提交变更 URL（不要在每次构建时无差别提交全站 URL）。
