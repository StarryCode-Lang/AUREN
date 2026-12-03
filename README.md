# AUREN

[![CI](https://github.com/StarryCode-Lang/AUREN/actions/workflows/ci.yml/badge.svg)](https://github.com/StarryCode-Lang/AUREN/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24-3C873A.svg)](https://nodejs.org)

AUREN 是一个连接探索档案、当前任务与未来跨世界服务概念的公共基础设施原型。当前发布候选为
`Lunar System 2.0 RC`（`2.0.0-rc.1`）：一套基于 Next.js 的双语、响应式、概念型前端体验。

> **AUREN is a bilingual, responsive, conceptual frontend** that links an exploration archive, current
> missions and future cross-world service concepts. It is a prototype, not an operating lunar
> transport, habitat, identity, logistics or infrastructure platform.

## 能力边界

| 提供 | 不提供 |
| --- | --- |
| Moon White / Orbital Night 双主题 | 真实地月预订、支付、班次或运力 |
| 中文 / English 双语界面与可分享语言参数 | 真实账户、登录、身份认证或健康数据处理 |
| 首页 AI 规则路由入口（确定性分类，非生成式） | 后端 AI Agent、LLM 或自由生成的服务计划 |
| Explore 探索档案与当前任务记录（带来源与更新时间） | 实时任务抓取、外部数据自动接入 |
| Services / Network 概念服务与关系 | 真实居住、物流、医疗或救援服务 |
| 确定性 First Lunar Visit Journey 与责任交接 | 现实遥测、运营控制台或未确认的机构合作 |
| 本设备版本化恢复 / 导出 / 删除 | 跨设备同步、后端数据库 |

所有未来服务一律标记为 `INTERACTIVE CONCEPT`、`SIMULATED SERVICE` 或 `CONCEPTUAL`。

## 当前能力

- Moon White 与 Orbital Night 主题状态。
- 中文与英文界面，`?lang=` 可分享语言参数。
- 首页品牌表达、AI 规则路由入口与主要内容区块。
- Explore、Services、Network、Company、Journal、Journey 与 My AUREN 页面。
- 探索档案、当前任务和未来服务概念的明确区分。
- 桌面端、平板端和移动端布局。
- Reduced Motion 与静态降级。
- OpenAI Sites 静态发布结构与纯本地运行。

## 快速开始

需要 Node.js 24 或更高版本。

```text
npm ci
npm run dev
```

开发服务器默认监听 `http://127.0.0.1:3000`。

### 不依赖托管服务的本地运行

Windows 上可双击根目录的 `start-local.cmd`；或在项目目录运行：

```text
npm run local
```

该命令重新生成静态站点并启动本地服务器（`http://127.0.0.1:4173`）。源码未变化且 `dist/client`
已存在时可用 `npm run local:serve` 直接启动现有成品。Journey 与 My AUREN 数据始终只保存在
当前浏览器的本地存储中。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run test:unit:ci` | 单元与契约测试 |
| `npm run build` | 静态构建并生成 Sites 包 |
| `npm run validate:continuity` | Continuity 契约校验 |
| `npm run test:e2e` | Playwright 端到端测试 |
| `npm run verify` | **权威门禁**：Atlas、类型、单测、构建、契约、E2E、知识一致性 |
| `npm run clean` | 清除可重新生成的构建、测试与分析产物 |
| `npm run knowledge:update` | 同步 Project Atlas 与（可选的）知识图谱 |
| `npm run knowledge:check` | 校验知识索引一致性 |

## 仓库结构

```text
src/app/          Next.js 页面、路由与全局样式
src/components/   页面组件、布局、全局 Provider、动效和 UI 原语
src/content/      记录、栏目、服务、Journey 与页面关系内容
src/lib/          系统配置、国际化、路由、领域与 Journey 引擎
public/assets/    网站运行时视觉素材
docs/             规划、Project Atlas、发布与研究记录
scripts/          构建、校验、知识同步与清理脚本
tests/            单元、契约、浏览器与 E2E 测试
design/           视觉参考图（本地保留，不随仓库发布）
```

## 文档索引

| 文档 | 内容 |
| --- | --- |
| [AGENTS.md](AGENTS.md) | 项目范围、工程约束与验收规则 |
| [docs/PLAN.md](docs/PLAN.md) | Lunar System 2.0 Continuity 的产品设计与范围 |
| [docs/PLAN-EXECUTION-INDEX.md](docs/PLAN-EXECUTION-INDEX.md) | 九批执行拆分与依赖顺序 |
| [docs/project-atlas/README.md](docs/project-atlas/README.md) | Project Atlas 协议与架构决定 |
| [docs/release/continuity-verification-ledger.md](docs/release/continuity-verification-ledger.md) | 需求到证据的验收台账 |
| [docs/release/continuity-release-candidate.md](docs/release/continuity-release-candidate.md) | 发布候选状态与外部门槛 |
| [docs/research/continuity-formative-test-script.md](docs/research/continuity-formative-test-script.md) | 形成性测试脚本 |
| [docs/repository-policy.md](docs/repository-policy.md) | 仓库纳入与排除内容、敏感信息边界、发布分层 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献流程与提交约定 |
| [CHANGELOG.md](CHANGELOG.md) | 版本变更记录 |
| [SECURITY.md](SECURITY.md) | 漏洞报告方式与信任边界 |

## 知识索引

Project Atlas 位于 `docs/project-atlas/`，记录功能语义、状态、事实入口和任务进度，是入库的
事实来源。Graphify 是**可选的本地分析工具**，用于生成代码与文档关系；未安装时相关步骤会被
跳过而不会让门禁失败。详见 [docs/project-atlas/README.md](docs/project-atlas/README.md)。

## 验证与门禁

`npm run verify` 是唯一权威命令，依次执行：

```text
Atlas 检查 → 类型检查 → 单元与契约测试 → 静态构建 → Continuity 契约校验 → E2E → 知识一致性
```

发布候选还必须在 1440px / 1024px / 390px、中英文、Moon White 与 Orbital Night、Reduced Motion
下检查横向溢出、图片失败与控制台错误。

## 发布状态

工程验证已完成；形成性用户研究（0/5 参与者）与生产部署授权仍未完成。源码发布到 GitHub 不等于
生产部署已获授权，详见 [docs/repository-policy.md](docs/repository-policy.md) 的发布分层表。

## 许可证

[MIT](LICENSE)
