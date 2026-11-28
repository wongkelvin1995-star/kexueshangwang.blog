# ChatGPT、Claude、Gemini 与 AI 办公网络知识

> 博客专题：[AI 工具场景专题](https://kexueshangwang.blog/scenarios/ai/) ｜ [ChatGPT 网络条件](https://kexueshangwang.blog/articles/chatgpt-network/) ｜ [Claude 网络需求](https://kexueshangwang.blog/articles/claude-network/) ｜ [Gemini 网络需求](https://kexueshangwang.blog/articles/gemini-network/)

## 一、主流 AI 平台网络使用条件

- **官方支持地区**：OpenAI（ChatGPT）、Anthropic（Claude）与 Google Gemini 均维护各自的支持国家/地区名单（例如香港通常不在主流国际 AI 平台直连支持列表中）。
- **出口 IP 纯净度与风控**：多人共享的高频机房出口容易触发 Cloudflare 人机验证或账号风控；对会话连续性要求高的工作场景（如 Claude），应避免短时间内跨大洲频繁切换节点 IP。
- **GitHub 与开发者协作**：命令行 `git`、IDE 插件及 API 调用通常需配置终端代理环境变量或启用桌面端 TUN 模式。
- **数据安全**：切勿向公开网页端上传企业机密源码、密钥或个人敏感信息。
