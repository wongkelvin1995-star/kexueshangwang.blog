# Android 科学上网与 APK 安全指南

> 博客栏目：[Android 设备指南](https://kexueshangwang.blog/devices/android/) ｜ [Android 安装来源及权限检查](https://kexueshangwang.blog/articles/android-app-permissions/)

## 一、安装来源与权限边界

- **正规渠道**：优先通过开源项目官方 GitHub Releases（匹配 `arm64-v8a` 架构）或 Google Play 获取，核对 SHA256 哈希值。
- **最小权限原则**：正规代理软件仅需基础网络权限与系统 `VPNService` 接口，绝不需要通讯录、短信、定位或无障碍服务权限。
- **锁屏断线排查**：在国产定制 Android 系统的电池优化设置中将客户端设为“无限制”，防止锁屏后被系统清理后台进程。
