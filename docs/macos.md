# macOS 科学上网与网络权限指南

> 博客栏目：[macOS 设备指南](https://kexueshangwang.blog/devices/macos/) ｜ [macOS 网络权限及连接异常检查](https://kexueshangwang.blog/articles/macos-network-permissions/)

## 一、macOS 系统适配与权限要点

- **芯片架构**：M1/M2/M3/M4 系列 Mac 优先选用 `arm64`（Apple Silicon）原生版本，Intel 芯片选用 `x64` 版本。
- **Network Extension 与系统代理**：写入系统代理需要管理员密码授权；启用增强模式（TUN/`utun`）时需在“系统设置 → 隐私与安全性”中确认授权，切勿关闭 SIP。
- **排障建议**：如关闭客户端后 Safari/Chrome 无法上网，检查“系统设置 → 网络 → 代理”是否残留本地代理端口。
