# Contributing to AUREN

AUREN 是一个双语、响应式的地月系统概念前端原型。贡献前请先阅读
[AGENTS.md](AGENTS.md)（项目范围与工程约束）和
[docs/repository-policy.md](docs/repository-policy.md)（仓库内容与排除规则）。

## 环境

- Node.js 24 或更高版本，npm 12 或更高版本。
- `npm ci` 安装依赖（首次运行或 lockfile 变更后）。
- Graphify CLI 是可选的：未安装时知识门禁只校验 Project Atlas，不会失败。
- 运行 E2E 需要 Chromium：`npx playwright install chromium`。

## 提交前必须通过的门禁

```text
npm run typecheck
npm run test:unit:ci
npm run build
npm run verify
```

`npm run verify` 是唯一权威命令，依次执行 Atlas 检查、类型检查、单元与契约测试、
静态构建、Continuity 契约校验、Playwright E2E 和知识一致性检查。

## 提交约定

- 一次提交只做一件事：领域模型、内容、界面、测试、文档与构建改动不要混在一起。
- 提交信息沿用仓库现有格式：`feat(scope): ...`、`fix(scope): ...`、
  `docs: ...`、`chore(tooling): ...`、`test(scope): ...`。
- 不提交 `.next/`、`out/`、`dist/`、`output/`、`node_modules/` 等可重建目录；收尾清理执行 `npm run clean`。
- 不把可推送内容写进提交信息或文档中的本地绝对路径。
- 不提交密钥、令牌、真实账户数据或环境变量文件；排除规则见 [docs/repository-policy.md](docs/repository-policy.md)。

## 内容与真实性

- 历史与任务记录必须有可靠来源，并保留 `updatedAt` 与来源链接。
- 未来服务一律使用 `INTERACTIVE CONCEPT`、`SIMULATED SERVICE`、`CONCEPTUAL` 标记。
- 不宣称绝对安全、零风险、真实运力或未确认的合作关系。
- 中英文事实保持一致。

## 知识索引

修改源码、配置、文档或素材引用后：

```text
npm run knowledge:update
npm run knowledge:check
```

Project Atlas 是入库的事实来源；Graphify 是可选的本地分析工具，未安装时相关步骤会被
跳过而不会让门禁失败。

## 报告问题

请说明复现步骤、预期与实际结果、视口宽度、界面语言和主题状态。
界面类问题请附上截图；Journey 相关问题请同时说明本地存储是否被清除过。
