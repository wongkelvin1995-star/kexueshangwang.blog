---
title: "DNS如何参与网络连接？"
slug: "dns-resolution-basics"
description: "从输入网址到建立 TCP 连接，通俗拆解 DNS 域名解析在网络连接中的作用，以及 DNS 污染、DNS 泄露与客户端接管机制的区别。"
category: "网络原理"
categorySlug: "network"
tags: ["DNS", "域名解析", "网络原理", "故障排查"]
primaryKeyword: "DNS如何参与网络连接"
relatedKeywords: ["DNS是什么", "DNS解析异常"]
author: "科学上网编辑部"
publishedAt: "2026-11-23"
updatedAt: "2026-11-27"
verificationStatus: "技术资料核验"
evidenceType: "IETF RFC 1035 与网络协议基础"
sources:
  - label: "IETF RFC 1035 (Domain Names)"
    url: "https://datatracker.ietf.org/doc/html/rfc1035"
relatedArticles: ["tcp-vs-udp", "node-route-protocol-subscription", "connection-failure-checklist"]
draft: false
---

## 核心问题与简明回答

很多用户遇到过“代理软件显示已连接，但网页打不开，或者国内网站反而变慢”的情况，这往往与 DNS（域名系统）有关。

简明回答：**DNS 负责将人类可读的域名（如 `example.com`）翻译为机器通信所需的 IP 地址。如果 DNS 返回了错误、被干扰或非最优的 IP 地址，后续连接就会失败或绕远路。代理客户端通常通过内置 DNS 模块接管解析，配合分流规则确保域名解析准确。**

## 一、一次完整的网页访问中 DNS 在哪一步工作？

1. 你在浏览器输入域名并按下回车。
2. 系统或浏览器向配置的 DNS 服务器发起查询请求，询问该域名对应的 IP 地址。
3. 拿到 IP 地址后，设备才会向该 IP 发起 TCP/TLS 握手并传输网页内容。

## 二、跨境网络中常见的三种 DNS 现象

### 1. DNS 解析异常或干扰
当本地明文 UDP 53 端口的 DNS 查询在传输途中收到伪造响应时，设备会拿到一个无法连通的错误 IP，从而导致连接超时。

### 2. DNS 泄露与 CDN 调度偏差
如果访问海外服务时使用了国内本地 DNS，或者访问国内服务时误用了海外 DNS，都会导致网站返回的 CDN 服务器地理位置不匹配，进而引发“国内网站变慢”或“海外服务地区识别异常”。

### 3. 客户端 DNS 接管（如 Fake-IP 与 Redir-Host）
现代规则客户端（如 Mihomo、sing-box）通常内置分流 DNS 引擎：
- **Redir-Host**：真实解析域名，按规则决定直连还是代理转发。
- **Fake-IP**：客户端先立即返回一个保留虚拟 IP 给本地应用，同时在底层保留域名与规则映射，减少一次本地等待解析的耗时，并避免本地 DNS 泄露。

## 三、排查 DNS 问题的实用建议

- 如果出现“所有网页都打不开，但能通过 IP 直接访问”，高度怀疑是 DNS 配置异常或浏览器自带的加密 DNS（DoH）与代理客户端冲突。
- 排查时可检查操作系统网络适配器是否残留了无效的手动 DNS 地址（如 `127.0.0.1`），并确认浏览器未与代理客户端产生双重解析冲突。

## 总结

DNS 是网络连接的第一道指路牌。理解 DNS 与代理分流的配合逻辑，能帮你迅速区分“域名解析失败”和“节点通道不通”两类完全不同的故障。
