---
title: "Clash客户端基础知识、功能及使用指南"
slug: "clash-guide"
description: "梳理 Clash 代理生态的演进、原版内核与 Mihomo/Clash Verge 等衍生项目的区别、规则分流原理、系统权限及安全下载来源。"
category: "使用教程"
categorySlug: "tutorials"
tags: ["Clash", "Mihomo", "规则分流", "客户端教程"]
primaryKeyword: "Clash科学上网教程"
relatedKeywords: ["科学上网Clash推荐", "Clash客户端"]
author: "科学上网编辑部"
publishedAt: "2026-11-26"
updatedAt: "2026-11-27"
operatingSystem: "Windows / macOS / Linux / Android"
verificationStatus: "技术资料核验"
evidenceType: "开源项目文档与生态梳理"
relatedArticles: ["clash-verge", "clash-meta", "client-provider-compatibility", "subscription-guide"]
draft: false
---

## 核心问题与简明回答

“Clash”在中文网络社区几乎成了代理客户端的代名词，但很多人并不清楚原版 Clash 与 Clash Verge、Clash Meta（Mihomo）、Clash Party 之间的区别。

简明回答：**原版 Clash 开源内核已于早期归档停止维护；当前活跃生态由 Mihomo（原 Clash.Meta）等开源内核以及 Clash Verge Rev 等图形界面客户端延续。使用时需区分“内核”与“界面”，从官方开源仓库下载软件，并配合服务商提供的 YAML 格式订阅使用。**

## 一、Clash 生态中的核心概念区分

- **原版 Clash / Clash for Windows（已归档/停更）**：早期的规则代理内核与桌面客户端，目前已不再维护，不支持 VLESS Reality、Hysteria2 等新协议，存在已知旧版漏洞风险，不建议继续新装使用。
- **Mihomo（原 Clash.Meta）**：开源社区接续维护的现代代理核心，广泛支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC 等协议。
- **图形界面客户端（GUI）**：如 Clash Verge Rev、Clash Party 等，它们把 Mihomo 核心封装在可视化的界面中，方便用户导入订阅、切换节点与管理系统代理。

## 二、Clash 的核心工作机制

1. **规则分流（Rule-based Routing）**：通过 YAML 配置文件中的 `rules` 列表，按域名、IP 段（GeoIP）或进程名称决定流量走 `PROXY`（代理）、`DIRECT`（直连）还是 `REJECT`（拦截）。
2. **策略组（Proxy Groups）**：支持手动选择（select）、自动测速（url-test）与故障转移（fallback）等模式。
3. **运行模式**：提供系统代理（适用于浏览器）与 TUN 虚拟网卡模式（适用于命令行与全系统应用）。

## 三、使用与安全注意事项

- **客户端不包含节点**：软件本身仅是本地工具，需配合有效订阅配置才能联网。
- **认准官方 GitHub 仓库**：警惕搜索引擎中各种高仿中文下载站，避免下载被二次打包植入木马的安装包。
- **不公开配置文件**：导出的 YAML 配置包含全部节点密钥，分享排查时务必脱敏。

## 总结

选择 Clash 生态工具时，优先选用仍在活跃维护的 **Mihomo 内核衍生客户端**，并确保订阅格式与内核版本匹配。
