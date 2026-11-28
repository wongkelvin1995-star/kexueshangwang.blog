# Windows 11 / Windows 10 科学上网指南

> 博客栏目：[Windows 设备指南](https://kexueshangwang.blog/devices/windows/) ｜ [Windows 系统代理与应用内代理区别](https://kexueshangwang.blog/articles/windows-proxy-basics/)

## 一、Windows 代理工作模式

- **系统代理（WinINet）**：Chrome、Edge 等浏览器自动读取系统代理端口；普通用户权限即可启用。
- **应用内独立代理**：Git、npm、VS Code、Telegram 等软件可在应用设置中单独配置本地 SOCKS/HTTP 端口。
- **TUN 虚拟网卡模式**：从网卡层接管全部桌面应用与命令行终端流量，通常需要管理员权限或安装系统服务。

## 二、安全与排障要点

1. 认准 GitHub 官方仓库下载 Clash Verge Rev、v2rayN 或 sing-box，拒绝第三方修改包。
2. 客户端异常退出后若全网断连，前往“设置 → 网络和 Internet → 代理”关闭残留的手动代理开关。
