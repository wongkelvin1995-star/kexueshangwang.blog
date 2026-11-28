# IEPL、IPLC、BGP、CN2 与全球机场节点知识

> 博客专题：[网络原理中心](https://kexueshangwang.blog/network/) ｜ [专线技术研究](https://kexueshangwang.blog/topics/dedicated-lines/) ｜ [全球节点研究](https://kexueshangwang.blog/topics/nodes/)

## 一、常见线路与网络技术概念对比（非同一层级概念）

| 技术概念 | 所属层级 | 技术含义与边界说明 |
|---|---|---|
| **IEPL** | 运营商二层跨境专线 | 国际以太网专线；零售服务多为多人共享带宽池，普通用户难以验证物理独享 |
| **IPLC** | 运营商跨境专用电路 | 国际私有租用线路；传统点对点跨境专网概念 |
| **BGP** | 互联网自治系统路由协议 | 用于多线运营商智能选路（如国内多线 BGP 中转入口） |
| **CN2** | 电信精品承载网络 | 中国电信下一代承载网（如 CN2 GIA/GT），属于运营商公网优化链路 |
| **中转线路** | 应用/传输转发架构 | 先连接国内入口服务器再转发至海外落地节点 |
| **公网直连** | 基础互联网连接 | 本地运营商直接连向海外服务器，受晚高峰出口拥塞影响较大 |

## 二、全球七大常见节点地区

- **近邻低延迟**：[香港](https://kexueshangwang.blog/articles/hong-kong-nodes/)、[台湾](https://kexueshangwang.blog/articles/taiwan-nodes/)、[韩国](https://kexueshangwang.blog/articles/south-korea-nodes/)（需留意各自地区政策与三网路由差异）
- **亚太综合枢纽**：[日本](https://kexueshangwang.blog/articles/japan-nodes/)、[新加坡](https://kexueshangwang.blog/articles/singapore-nodes/)（兼顾容量与主流 AI 平台支持）
- **跨洋远距地区**：[美国](https://kexueshangwang.blog/articles/united-states-nodes/)（物理延迟通常 130ms+）、[欧洲](https://kexueshangwang.blog/articles/europe-nodes/)（物理延迟通常 180ms+），适合对应区域业务。
