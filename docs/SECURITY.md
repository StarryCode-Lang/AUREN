# Security Policy

## Supported versions

AUREN 目前处于 `Lunar System 2.0 RC` 发布候选阶段，只维护 `main` 分支上的最新版本。
历史标签不提供安全修复。

## Reporting a vulnerability

请不要在公开 Issue 中报告安全问题。使用该仓库的 **Security** 标签页下的
**Report a vulnerability** 提交私密漏洞报告：

```text
https://github.com/StarryCode-Lang/AUREN/security/advisories/new
```

请在报告中说明受影响版本、复现步骤、影响范围和已知的缓解方式。

## 适用范围说明

AUREN 是一个概念型前端原型，不处理真实身份、支付、健康或运输数据，也不连接现实服务。
如果某个问题只是模拟体验的表达不够清楚，属于产品与文档反馈，请直接开 Issue，
不必走私密漏洞通道。

## 已知的信任边界

- Journey 与 My AUREN 的数据只保存在访问者浏览器的本地存储中。
- AI 入口是确定性的关键词路由，不调用外部模型服务。
- 仓库不包含任何密钥、令牌或环境变量文件。
