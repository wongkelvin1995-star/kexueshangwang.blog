# 网络故障分层排查指南

> 交互式诊断工具：[Network Doctor 网络问题诊断中心](https://kexueshangwang.blog/troubleshooting/)

## 五层排查顺序

1. **本地基础网络**：关闭代理确认本地 Wi-Fi / 有线网能否正常打开国内常规网页。
2. **系统日期与时间**：确保设备开启自动同步时间，避免时间偏差导致 TLS/VLESS/Trojan 握手失败。
3. **多软件与端口冲突**：确认未同时运行多个代理软件、加速器或企业 VPN；检查系统代理端口残留。
4. **订阅与套餐状态**：核对服务商面板套餐是否过期、流量是否耗尽，并尝试重新同步订阅。
5. **DNS 与节点对照**：区分 `NAME_NOT_RESOLVED`（DNS 问题，参考 [DNS 异常检查](https://kexueshangwang.blog/articles/dns-troubleshooting/)）与 `TIMED_OUT`（通道问题），并切换其他地区节点对比。
