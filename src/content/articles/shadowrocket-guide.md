---
title: "Shadowrocket客户端选择、权限与安全指南"
slug: "shadowrocket-guide"
description: "详解 iOS/iPadOS 主流代理工具 Shadowrocket（俗称小火箭）的官方获取方式、NEPacketTunnelProvider 权限、协议兼容性与账号安全边界。"
category: "使用教程"
categorySlug: "tutorials"
tags: ["Shadowrocket", "小火箭", "iOS", "iPhone"]
primaryKeyword: "Shadowrocket科学上网"
relatedKeywords: ["小火箭科学上网教程", "iPhone科学上网"]
author: "科学上网编辑部"
publishedAt: "2026-11-26"
updatedAt: "2026-11-27"
operatingSystem: "iOS / iPadOS / macOS (Apple Silicon)"
verificationStatus: "技术资料核验"
evidenceType: "App Store 与 iOS 网络扩展机制"
relatedArticles: ["ios-network-profile", "client-provider-compatibility", "subscription-guide"]
draft: false
---

## 核心问题与简明回答

在 iPhone 和 iPad 用户群体中，Shadowrocket（中文俗称“小火箭”）是最常见的规则代理客户端之一，但新手常在购买、账号登录与使用边界上踩坑。

简明回答：**Shadowrocket 是一款仅通过非中国大陆区 App Store 付费下载的 iOS 规则代理客户端，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等多种协议。App 本身不包含任何免费或付费节点，购买前务必保护好个人 Apple ID 与 iCloud 安全，切勿在系统设置中登录他人共享账号。**

## 一、核心功能与兼容性特点

- **适用设备**：iPhone（iOS）、iPad（iPadOS），以及搭载 M 系列芯片的 Apple Silicon Mac（通过 App Store 兼容运行）。
- **协议支持**：持续维护更新，兼容主流轻量及现代加密协议（SS、VMess、VLESS、Trojan、Hysteria2、WireGuard、SOCKS5 等）。
- **分流能力**：支持配置、代理、直连三种基础路由模式，并支持导入规则配置文件与本地脚本。

## 二、权限机制与安全注意事项

1. **VPN 描述文件授权**：首次连接时，iOS 会请求授权添加标准个人 VPN 配置（基于苹果 `NEPacketTunnelProvider` 框架）。同一时间系统仅能激活一个 VPN 配置。
2. **严禁登录他人 iCloud**：由于国区 App Store 未上架，切勿贪图方便在手机“设置”顶部的 iCloud 登录网购或网友分享的他人 Apple ID，否则对方可通过“查找我的 iPhone”远程锁机勒索。
3. **认准正版开发者**：App Store 中存在名称或图标近似的仿冒付费应用，下载前应核对应用英文全称 `Shadowrocket` 及历史版本更新记录。

## 三、常见问题排查

- **导入订阅后节点为空**：检查服务商是否提供通用订阅或小火箭专用订阅链接，确认链接前后无多余空格。
- **锁屏后断连**：核查是否开启了“按需连接”或检查本地 Wi-Fi/蜂窝网络切换稳定性。

## 总结

Shadowrocket 是一款成熟度较高的 iOS 客户端，安全使用的核心在于**正规渠道自行购入、隔离主账号风险、配合兼容的合法订阅服务**。
