---
title: "Shadowsocks协议的技术特点"
slug: "shadowsocks-protocol"
description: "解析 Shadowsocks（SS）代理协议的起源、AEAD 加密套件演进、跨平台极高兼容性以及在现代网络环境下的安全边界。"
category: "网络原理"
categorySlug: "network"
tags: ["Shadowsocks", "SS协议", "代理协议", "网络原理"]
primaryKeyword: "SS科学上网协议"
relatedKeywords: ["Shadowsocks协议", "AEAD加密"]
author: "科学上网编辑部"
publishedAt: "2026-11-27"
updatedAt: "2026-11-27"
verificationStatus: "技术资料核验"
evidenceType: "Shadowsocks 开源协议规范整理"
relatedArticles: ["vless-protocol", "trojan-protocol", "client-provider-compatibility"]
draft: false
---

## 核心问题与简明回答

Shadowsocks（常简称 SS）是最早流行、至今仍广泛出现在各类客户端与服务商配置中的轻量级代理协议。

简明回答：**Shadowsocks 是一种基于 SOCKS5 演进的无状态轻量加密代理协议，协议头开销极小，几乎兼容全部桌面、手机与路由器客户端；现代使用中应确保采用 AEAD 加密套件（如 `aes-256-gcm` 或 `chacha20-ietf-poly1305`），并淘汰早期无认证加密方式。**

## 一、技术特点与适用边界

- **极低的传输开销**：数据包结构简洁，对嵌入式设备与老旧路由器 CPU 非常友好。
- **广泛的生态支持**：Clash、Mihomo、Shadowrocket、v2rayN、sing-box 均原生支持。
- **安全边界**：早期非 AEAD 算法存在已知重放与密文篡改风险，应避免继续使用；在强特征检测环境下，纯直连 SS 往往不如配合 TLS 伪装或专线中转稳定。
