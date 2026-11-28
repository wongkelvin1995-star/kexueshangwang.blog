# Steam 游戏下载、游戏更新与网络需求

> 博客专题：[游戏与下载场景专题](https://kexueshangwang.blog/scenarios/gaming/) ｜ [TCP 与 UDP 区别](https://kexueshangwang.blog/articles/tcp-vs-udp/)

## 一、大文件下载 vs 实时联机游戏

- **Steam 游戏下载与更新**：核心需求是**持续下行吞吐量**与**月度流量上限**。例如下载一款 80GB 的大型游戏，若走 `1x` 倍率节点即消耗 80GB 套餐额度；若误用 `2x` 倍率节点则会扣除 160GB。通常建议将 Steam 下载 CDN 规则保持直连（如本地直连可用），仅让商店社区或特定需求走代理。
- **实时联机游戏**：几乎不消耗大量流量，但高度依赖低延迟（RTT）、低抖动（Jitter）、零丢包及 Full-Cone NAT / UDP 转发能力。代理工具并不能保证一定降低游戏延迟或解除平台地区限制。
