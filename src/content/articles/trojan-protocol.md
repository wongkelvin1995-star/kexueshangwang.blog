---
title: "Trojan协议基础知识及安全边界"
slug: "trojan-protocol"
description: "解析 Trojan 代理协议如何借助标准 HTTPS/TLS 通道进行传输封装、对服务端域名证书的依赖以及客户端兼容条件。"
category: "网络原理"
categorySlug: "network"
tags: ["Trojan", "TLS", "代理协议", "网络原理"]
primaryKeyword: "Trojan科学上网协议"
relatedKeywords: ["Trojan协议", "TLS加密"]
author: "科学上网编辑部"
publishedAt: "2026-11-27"
updatedAt: "2026-11-27"
verificationStatus: "技术资料核验"
evidenceType: "Trojan 协议公开规范整理"
relatedArticles: ["shadowsocks-protocol", "vless-protocol", "client-provider-compatibility"]
draft: false
---

## 核心问题与简明回答

Trojan 是目前机场服务商与自建节点中最常见的传输协议之一。

简明回答：**Trojan 协议直接工作在标准 TLS 1.2/1.3 加密通道之上，通过密码哈希进行轻量身份校验，使外部观察者看到的流量特征高度接近正常的 HTTPS 网页访问，且无需重复加密。**

## 一、技术特点与使用注意

- **依赖有效 TLS 证书**：服务端需要绑定真实域名与有效 SSL/TLS 证书；客户端若关闭“跳过证书验证（skip-cert-verify）”能防止中间人攻击。
- **主流客户端广泛兼容**：Mihomo（Clash Meta）、Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均原生支持 Trojan 协议。
- **安全边界**：Trojan 保护的是客户端到代理节点之间的传输，仍需配合目标网站的 HTTPS 与良好账号习惯保护端到端隐私。
