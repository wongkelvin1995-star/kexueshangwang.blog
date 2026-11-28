---
title: "DNS解析异常的检查方法"
slug: "dns-troubleshooting"
description: "提供 DNS 解析异常的分步检查方法，帮助区分域名无法解析、DNS 劫持/污染、浏览器 DoH 冲突以及本地 DNS 缓存残留。"
category: "问题排查"
categorySlug: "troubleshooting"
tags: ["DNS异常", "域名解析", "故障排查", "DoH"]
primaryKeyword: "DNS解析异常检查"
relatedKeywords: ["DNS故障排查", "网页打不开"]
author: "科学上网编辑部"
publishedAt: "2026-11-27"
updatedAt: "2026-11-27"
verificationStatus: "技术资料核验"
evidenceType: "DNS 排障标准流程整理"
relatedArticles: ["dns-resolution-basics", "connection-failure-checklist", "app-connection-issues"]
draft: false
---

## 核心问题与简明回答

当浏览器提示 `ERR_NAME_NOT_RESOLVED` 或 `DNS_PROBE_FINISHED_NXDOMAIN`，或者国内网站突然解析慢如蜗牛时，通常意味着 DNS 环节出现异常。

简明回答：**检查 DNS 异常应按四步走：先确认关闭代理后本地系统 DNS 是否恢复正常；再检查操作系统网络适配器是否残留无效手动 DNS（如 `127.0.0.1`）；接着排查浏览器自带“安全 DNS（DoH）”是否与客户端冲突；最后核对客户端内置 DNS 分流设置。**

## 一、四步排查清单

1. **检查系统网络适配器残留**：部分客户端异常退出后，可能将系统首选 DNS 留在 `127.0.0.1`，导致关闭软件后全网无法解析。需将其恢复为“自动获取 DNS”。
2. **核查浏览器安全 DNS（DoH）**：Chrome/Edge 默认或用户手动开启的“使用安全 DNS”可能会绕过系统代理直接向外部 DoH 服务器查询，引发超时或分流失效。
3. **刷新本地 DNS 缓存**：Windows 可在终端运行 `ipconfig /flushdns`，macOS 可重启 `mDNSResponder` 清除过期缓存。
4. **区分“解析失败”与“连接超时”**：若浏览器报错含 `NAME_NOT_RESOLVED` 属于 DNS 问题；若报错 `CONNECTION_TIMED_OUT` 则是 IP 已解析但后续网络通道不通。

## 总结

保持操作系统默认自动获取 DNS，由活跃维护的代理客户端统一接管分流解析，是减少 DNS 冲突最稳妥的做法。
