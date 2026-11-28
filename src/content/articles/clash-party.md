---
title: "Clash Party客户端研究与使用条件"
slug: "clash-party"
description: "梳理 Clash Party 桌面代理客户端的项目定位、支持的操作系统、内核兼容性与下载来源核验要求。"
category: "使用教程"
categorySlug: "tutorials"
tags: ["Clash Party", "桌面客户端", "Mihomo"]
primaryKeyword: "Clash Party科学上网"
relatedKeywords: ["Clash客户端", "桌面代理工具"]
author: "科学上网编辑部"
publishedAt: "2026-11-27"
updatedAt: "2026-11-27"
operatingSystem: "Windows / macOS / Linux"
verificationStatus: "技术资料核验"
evidenceType: "开源客户端资料整理"
relatedArticles: ["clash-guide", "clash-verge", "clash-meta"]
draft: false
---

## 核心问题与简明回答

部分服务商教程中会提及 Clash Party 作为桌面端可选客户端。

简明回答：**Clash Party 是一款面向桌面平台（Windows、macOS、Linux）的图形化代理管理客户端，通常基于 Mihomo 等兼容核心运行。使用前需核对当前官方开源仓库的维护状态与安装包签名，且同样不提供移动端版本与内置节点。**

## 一、使用条件与兼容要点

- **支持系统**：主要覆盖桌面操作系统，不支持 iOS 与 Android。
- **订阅格式**：需服务商提供兼容 Clash/Mihomo 规范的 YAML 订阅。
- **权限需求**：监听本地代理端口、写入系统代理以及可选的 TUN 虚拟网卡权限。

## 二、安全提示

与所有桌面开源客户端一样，安装前应核查发布仓库的活跃度、Release 校验值与系统防火墙放行规则，不从非官方网盘下载未知打包版本。
