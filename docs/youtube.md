# YouTube 4K / 8K 高清视频网络需求

> 博客专题：[YouTube 及 4K 视频网络需求](https://kexueshangwang.blog/articles/youtube-network/) ｜ [流量估算指南](https://kexueshangwang.blog/articles/usage-traffic-estimate/)

## 一、带宽与流量消耗参考

| 视频清晰度 | 建议持续吞吐量 | 大致流量消耗（每小时） |
|---|---|---|
| **1080p HD** | 5–10 Mbps | 约 1.5–3 GB |
| **4K (2160p 60fps / HDR)** | 25–40 Mbps+ | 约 7–15 GB |
| **8K (4320p)** | 80–100 Mbps+ | 约 25–40 GB+ |

## 二、卡顿排查建议

- 在播放器右键打开“详细统计信息（Stats for nerds）”，观察 `Connection Speed` 与 `Buffer Health`。
- 若晚高峰起播缓慢，排查节点是否支持 UDP（QUIC/HTTP3）转发以及本地是否存在丢包拥塞。
