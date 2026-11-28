# Bing 技术 SEO 审计报告

- **审计日期**：2026-11-27
- **正式域名**：`https://kexueshangwang.blog/`
- **架构模式**：Astro 静态站点生成（SSG），首屏与全部文章正文直接存在于初始 HTML 中，不依赖客户端 JS 渲染核心正文。

## 检查结果汇总

- **Title 与 Description**：全站每个可索引页面均配置独立 Title 与 Meta Description。
- **H1 与语义层级**：首页唯一主 `<h1>` 为“科学上网”；其余页面均设唯一明确 `<h1>` 及语义化 `<h2>`/`<h3>` 层级。
- **2026/2027 双年度策略**：当前正式主题为 2026；4 个 2027 储备关键词（003、024、044、064）仅保留在 `keyword-map.json`、`SEO-KEYWORD-MAP.csv` 与 `SEO-KEYWORD-MAP.md`，未写入首页 Title、H1 或年度测评正文。
- **Canonical 与语言标记**：全部页面输出 `<html lang="zh-CN">`、UTF-8、响应式 viewport 及 `https://kexueshangwang.blog/...` 绝对 Canonical。
- **Sitemap 与 Robots**：`public/robots.txt` 允许抓取并声明 `Sitemap: https://kexueshangwang.blog/sitemap.xml`；`sitemap.xml` 仅包含正式可索引页面，排除 `/search/`、`/tags/`、`/404.html`。
- **Noindex 策略**：`/search/`、`/tags/` 及 `/404.html` 均输出 `noindex, follow`。
- **结构化数据**：输出 `WebSite`（含 `SearchAction`）、`BreadcrumbList`、`Article` 与首页 `FAQPage` JSON-LD，内容与可见正文一致，无虚假评分或评论。
- **IndexNow 与 Bing Webmaster Tools**：已准备 `scripts/submit-indexnow.mjs`（内容哈希增量提交）；尚未获取正式服务器部署权限与 Bing 站长真实验证文件（`BingSiteAuth.xml`），需上线后完成验证与提交。
