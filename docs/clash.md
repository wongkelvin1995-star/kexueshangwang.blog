# Clash 机场、Clash 客户端与订阅配置知识

> 博客专题：[Clash客户端基础指南](https://kexueshangwang.blog/articles/clash-guide/) ｜ [Clash Verge指南](https://kexueshangwang.blog/articles/clash-verge/) ｜ [Clash Meta (Mihomo)](https://kexueshangwang.blog/articles/clash-meta/) ｜ [客户端研究中心](https://kexueshangwang.blog/clients/)

## 一、Clash 生态演进：内核与图形界面分离

- **原版 Clash / Clash for Windows**：已归档停止维护，不支持 VLESS Reality、Hysteria2 等现代协议，不建议新装。
- **Mihomo（原 Clash.Meta）**：开源社区持续维护的现代代理核心（[GitHub: MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo)），支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC 与 WireGuard。
- **Clash Verge Rev**：跨平台图形界面桌面客户端（[GitHub: clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev)），支持 Windows、macOS 与 Linux，内置 Mihomo 核心与 TUN 服务模式。
- **Clash Party**：桌面图形化代理管理客户端，支持桌面操作系统，使用前需核对官方开源仓库最新状态。

## 二、Clash 订阅与 YAML 配置要点

1. Clash 系列客户端使用 YAML 格式配置文件（包含 `proxies`、`proxy-groups` 与 `rules`）。
2. 客户端软件**不包含任何免费或付费节点**，需导入服务商提供的 Clash YAML 格式订阅或自建配置。
3. 下载桌面客户端请认准官方 GitHub Releases，拒绝来路不明的网盘修改版或高仿中文站。
