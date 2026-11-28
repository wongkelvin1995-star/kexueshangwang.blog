---
title: "TCP、UDP在网络连接中的区别"
slug: "tcp-vs-udp"
description: "对比传输层两大核心协议 TCP 与 UDP 的工作机制，说明它们在网页浏览、4K流媒体、QUIC（HTTP/3）、语音会议与在线游戏中的不同作用。"
category: "网络原理"
categorySlug: "network"
tags: ["TCP", "UDP", "网络协议", "网络原理"]
primaryKeyword: "TCP与UDP的区别"
relatedKeywords: ["UDP转发", "游戏延迟"]
author: "科学上网编辑部"
publishedAt: "2026-11-24"
updatedAt: "2026-11-27"
verificationStatus: "技术资料核验"
evidenceType: "IETF RFC 9293 (TCP) 与 RFC 768 (UDP)"
sources:
  - label: "IETF RFC 9293 (TCP)"
    url: "https://datatracker.ietf.org/doc/html/rfc9293"
  - label: "IETF RFC 768 (UDP)"
    url: "https://datatracker.ietf.org/doc/html/rfc768"
relatedArticles: ["dns-resolution-basics", "latency-bandwidth-jitter-loss", "app-connection-issues"]
draft: false
---

## 核心问题与简明回答

在查看代理客户端日志或节点说明时，经常能看到“支持 UDP 转发”或“基于 UDP 的传输协议”等表述。

简明回答：**TCP 是面向连接、强调数据完整与顺序可靠的传输协议，适合网页浏览与文件下载；UDP 是无连接、低开销的传输协议，常用于实时语音视频通话、在线游戏、传统 DNS 查询以及现代 HTTP/3（QUIC）协议。**

## 一、TCP 与 UDP 核心机制对比

| 特性 | TCP（传输控制协议） | UDP（用户数据报协议） |
|---|---|---|
| **连接方式** | 面向连接（需三次握手建立会话） | 无连接（直接发送数据报） |
| **可靠性** | 严格确认、丢包重传、按序到达 | 不保证重传与顺序（由上层应用自行决定） |
| **传输延迟** | 握手与重传机制可能增加等待耗时 | 头部开销极小，实时性高 |
| **典型应用** | HTTPS 网页、Git、邮件、大文件下载 | 在线游戏、Zoom 语音视频、HTTP/3 (QUIC) |

## 二、为什么代理工具中常提到“UDP 支持”？

1. **现代网页已广泛启用 HTTP/3 (QUIC)**：YouTube、Google 等平台默认尝试通过 UDP 443 端口建立 QUIC 连接。如果代理节点或本地网络阻断了 UDP 转发，浏览器通常需要等待超时后才回退到 TCP，表现为“打开缓慢或视频起播卡顿”。
2. **实时通话与联机游戏依赖 UDP**：语音会议与联机游戏宁可丢失极个别数据包也不愿等待重传卡死。如果服务商未开启 UDP 转发，游戏大厅可能直接无法匹配。
3. **运营商策略差异**：部分移动网络或公共 Wi-Fi 会对长距离高并发 UDP 流量进行限速（QoS），此时反而基于 TCP/TLS 的传输更稳定。

## 总结

TCP 求稳、UDP 求快。在日常使用中，确认客户端与服务端均正常支持 TCP 与 UDP，有助于兼顾网页加载稳定性与实时应用体验。
