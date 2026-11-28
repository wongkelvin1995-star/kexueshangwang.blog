# iPhone / iPad (iOS) 科学上网与安全指南

> 博客栏目：[iPhone / iOS 设备指南](https://kexueshangwang.blog/devices/ios/) ｜ [iPhone 网络配置文件知识](https://kexueshangwang.blog/articles/ios-network-profile/)

## 一、iOS 机制与安全底线

- **系统扩展机制**：iOS 通过 `NEPacketTunnelProvider` 在沙盒内运行代理应用，同一时间仅允许激活一个个人 VPN 配置。
- **正规商店分发**：通过非中国大陆区 App Store 购买或下载客户端（如 Shadowrocket 等），拒绝来源不明的企业级签名或网页下载的全局根证书 / MDM 描述文件。
- **Apple ID 安全**：不在手机“设置 → iCloud”登录他人共享账号，防止设备被远程锁定。
