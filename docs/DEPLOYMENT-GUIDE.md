# 生产部署与上线运维指南

## 1. 本地构建与校验

```bash
# 重新解析 18 家品牌 MD（如资料有更新）
npm run import:brands

# 执行生产构建
npm run build

# 运行全量数据、推广链接与 HTML 校验
npm run validate:all
```

构建产物位于 `dist/` 目录，可直接部署至 Cloudflare Pages、Vercel、Netlify、Nginx 或任意静态托管平台。

## 2. 上线后 Bing SEO 必做操作

1. **HTTPS 与 301 重定向**：确保 `http://`、`www.kexueshangwang.blog` 与无尾斜杠路径统一 301 跳转至 `https://kexueshangwang.blog/.../`。
2. **404 状态码**：确保托管平台将 `/404.html` 映射为真实 HTTP `404` 状态码（而非 Soft 404）。
3. **Bing Webmaster Tools 验证**：上传真实 `BingSiteAuth.xml` 至 `public/` 后重新部署，并在 Bing 站长平台提交 `https://kexueshangwang.blog/sitemap.xml`。
4. **IndexNow 增量推送**：生成 IndexNow Key 并将 `<KEY>.txt` 放置于 `public/` 部署上线后，运行：
   ```bash
   INDEXNOW_KEY=<your-key> node scripts/submit-indexnow.mjs
   ```
