---
title: "Clash Meta与代理核心知识"
slug: "clash-meta"
description: "解释 Clash Meta（现已更名为 Mihomo）作为底层代理核心（Core）与图形界面客户端的区别，以及其对现代传输协议的支持情况。"
category: "网络原理"
categorySlug: "network"
tags: ["Clash Meta", "Mihomo", "代理核心", "协议支持"]
primaryKeyword: "Clash Meta科学上网"
relatedKeywords: ["Mihomo内核", "代理核心"]
author: "科学上网编辑部"
publishedAt: "2026-11-27"
updatedAt: "2026-11-27"
verificationStatus: "技术资料核验"
evidenceType: "MetaCubeX Mihomo 官方文档整理"
sources:
  - label: "MetaCubeX / Mihomo GitHub 仓库"
    url: "https://github.com/MetaCubeX/mihomo"
relatedArticles: ["clash-guide", "clash-verge", "client-provider-compatibility"]
draft: false
---

## 核心问题与简明回答

很多用户分不清“Clash Meta（Mihomo）”和“Clash Verge”到底是不是同一个软件。

简明回答：**Clash Meta（现已更名为 Mihomo）是一个开源的底层代理核心（Core），负责实际的协议握手、加密转发与规则路由；而 Clash Verge 等软件是包裹在它外层的图形界面（GUI）。**

## 一、核心支持的主要协议

相比早期已归档的原版 Clash 内核，Mihomo 内核大幅扩展了协议生态：
- 经典协议：Shadowsocks、VMess、Trojan、SOCKS5、HTTP
- 现代传输与协议：VLESS（含 XTLS/Reality 特性）、Hysteria / Hysteria2、TUIC、WireGuard

## 二、为什么内核版本很重要？

如果你的服务商在订阅配置中下发了 `VLESS` 或 `Hysteria2` 节点，而你的图形客户端内置的内核版本过旧，就会出现“导入订阅报错”或“部分节点无法显示”。保持 GUI 客户端或核心版本同步更新，是确保兼容性的关键。
