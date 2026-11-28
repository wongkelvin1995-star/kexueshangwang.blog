---
title: "Clash Verge客户端功能及兼容性指南"
slug: "clash-verge"
description: "介绍跨平台桌面客户端 Clash Verge（含 Rev 维护分支）的功能特性、内置 Mihomo 内核兼容性、系统代理与 TUN 服务模式权限说明。"
category: "使用教程"
categorySlug: "tutorials"
tags: ["Clash Verge", "Windows", "macOS", "Linux"]
primaryKeyword: "Clash Verge科学上网"
relatedKeywords: ["Clash Verge Rev", "桌面客户端"]
author: "科学上网编辑部"
publishedAt: "2026-11-27"
updatedAt: "2026-11-27"
operatingSystem: "Windows / macOS / Linux"
verificationStatus: "技术资料核验"
evidenceType: "开源项目文档整理"
sources:
  - label: "Clash Verge Rev GitHub 开源仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
relatedArticles: ["clash-guide", "clash-meta", "windows-proxy-basics", "macos-network-permissions"]
draft: false
---

## 核心问题与简明回答

在原版 Clash for Windows 停止维护后，桌面端用户最常寻找替代方案。

简明回答：**Clash Verge（当前主要由开源社区分支 Clash Verge Rev 持续维护）是一款支持 Windows、macOS 与 Linux 的跨平台图形化代理客户端，内置现代 Mihomo 内核，支持 VLESS、Trojan、Hysteria2 等协议与 TUN 服务模式，但不提供 iOS/Android 移动版本，也不附带任何节点服务。**

## 一、核心功能与系统支持

- **跨平台支持**：提供 Windows（x64/arm64）、macOS（Apple Silicon/Intel）及 Linux 安装包。
- **内置核心**：默认集成活跃维护的 Mihomo（Clash.Meta）内核，可解析现代订阅配置。
- **代理模式**：支持常规系统代理与需要系统服务授权的 TUN 虚拟网卡模式。

## 二、权限与常见注意事项

1. **认准唯一开源仓库**：务必从 GitHub 官方仓库 Releases 页面下载，避免点击高仿中文站点。
2. **TUN 服务模式**：在 Windows 或 macOS 开启 TUN 模式接管命令行流量时，需按界面指引安装或授权系统服务权限。
3. **订阅兼容**：服务商需提供标准的 Clash/Mihomo YAML 格式订阅链接。

## 总结

Clash Verge Rev 是目前桌面端生态成熟度较高的开源客户端之一，使用时坚持从官方仓库更新并保护好本地配置文件即可。
