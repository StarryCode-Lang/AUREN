# Changelog

本项目使用语义化版本。当前发布候选为 `2.0.0-rc.1`（`Lunar System 2.0 RC`）。
工程验证证据见 [release/continuity-verification-ledger.md](release/continuity-verification-ledger.md)，
版本设计与范围见 [PLAN.md](PLAN.md)。

## [2.0.0-rc.1] - Lunar System 2.0 RC

### Added

- 确定性 First Lunar Visit Journey：领域契约、纯 reducer、服务组合与责任交接。
- 本机版本化连续性：迁移、恢复、导出、删除与损坏数据降级。
- My AUREN 本地 Journey 中心、统一 AI 与手动入口、只读上下文投影。
- 双语、双主题、Full / Reduced / Static Motion 与响应式产品界面。
- 单元与契约测试（78 项）、Playwright E2E、Continuity 契约校验与静态 Sites 打包。
- 公开仓库基建：MIT 许可证、GitHub Actions CI、`.editorconfig`、`docs/CONTRIBUTING.md`、
  `docs/CHANGELOG.md`、`docs/SECURITY.md`。
- `docs/repository-policy.md`：仓库纳入与排除内容、敏感信息边界、历史发布决定与发布分层。
- `docs/README.md`：文档目录索引。
- `scripts/clean.mjs`：一键清除可重新生成的构建、测试与分析产物。

### Changed

- 根目录精简：`mdx-components.tsx` 移入 `src/`，`start-local.cmd` 移入 `scripts/`，
  贡献指南、变更日志与安全策略移入 `docs/`；根目录只保留构建与工具链必需的配置。
- `.gitignore` 重整为依赖、构建、测试、环境、编辑器、工具状态、托管绑定与知识图谱八类规则。
- `.gitattributes` 统一文本文件为 LF，保留二进制素材与 Windows 批处理文件的换行策略。
- `docs/PLAN.md` 中的本机绝对路径改为仓库相对链接。
- 知识门禁收敛为单一索引：`npm run knowledge:update` 与 `npm run knowledge:check`
  直接驱动 Project Atlas，Graphify 退出仓库范围。
- GitHub Actions 升级到 `actions/checkout@v7` 与 `actions/setup-node@v7`，移除 Node.js 20 运行时弃用告警。
- 发布记录中的候选 SHA 修正为 CI 真正跑绿的提交 `27fc8c9`，并写明各次 Actions 运行的实际结论。

### Removed

- `.codex/`、`.openai/`、`.graphifyignore`、`skills-lock.json` 退出版本控制：
  Agent 工具状态、平台托管绑定与本机工具清单都不是产品源码。
- `scripts/knowledge.mjs`：知识门禁直接调用 `scripts/project-atlas.mjs`。
- 九批执行计划（`PLAN-01` 到 `PLAN-09`）与执行索引：全部完成后删除，避免过期计划被当作
  当前需求来源；结论保留在 `PLAN.md`、发布台账与 Atlas 活动记录中。

### Not included

- 真实预订、支付、账户、身份认证、健康数据处理、运输、居住或物流能力。
- 后端、AI Agent、实时任务抓取、现实遥测与机构合作声明。
- 形成性用户研究（0/5 参与者）与生产部署授权。
