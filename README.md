这个工具从 iOS App 隐私报告中提取单个 App 或全部 App 的网络请求域名和 IP，生成代理工具分流规则。纯本地运行，不上传任何数据。

修正版说明：

- App 列表以 `networkActivity.bundleID` 为准，不再把 `accessor.identifier`（权限/传感器访问）误当成网络请求 App。
- 支持“全部 App”，可合并报告内所有 App 的域名/IP。
- 载入文件后会显示网络活动、权限访问、无效行和 App 数量；若报告不含网络活动，会明确提示。
- 兼容带 `domain`/`bundleID` 的常见 App Privacy Report NDJSON 记录。

可以直接复制到你自己的仓库一键部署到Cloudflare Pages
