# AUREN Agent Instructions

## 1. 当前项目

AUREN 是一个连接探索档案、当前任务与未来跨世界服务概念的长期品牌原型。

当前工作树为 `Lunar System 2.0 RC` 发布候选，生产部署仍保持外部门槛；它是一套基于 Next.js 的双语、响应式、概念型前端体验，不是已经投入运营的地月运输、居住、身份、物流或基础设施平台。

## 2. 当前事实来源

开始开发前按以下顺序检查：

1. 本文件。
2. 当前页面、组件、配置、内容模型和样式代码。
3. `public/assets/` 中的网站运行时素材。
4. `design/visual-references/` 中保留的视觉参考图。
5. 现有路由、链接、响应式规则和动效实现。

`design/visual-references/` 只提供视觉语言参考，不是产品需求、页面清单或必须逐项实现的规范。项目不再维护独立的 design 标准文档或 HTML 原型；不要从已删除文件、旧提交或历史讨论中恢复需求。

## 3. 当前产品范围

当前网站已经包含：

- Moon White 与 Orbital Night 主题状态。
- 中英文界面和可分享语言参数。
- 首页品牌表达、AI 规则路由入口和主要内容区块。
- Explore、Services、Network、Company、Journal、Journey 与 My AUREN 页面。
- 探索档案、当前任务和未来服务概念的明确区分。
- 桌面端、平板端和移动端布局。
- Reduced Motion 与静态降级。
- Sites 静态发布结构。

当前版本不提供：

- 真实地月预订、支付或运输。
- 真实账户、身份认证或健康数据处理。
- 真实居住、物流、医疗或救援服务。
- 后端 AI Agent。
- 实时任务自动更新。
- 现实机构接入或合作声明。

所有未来服务继续使用 `INTERACTIVE CONCEPT`、`SIMULATED SERVICE` 或 `CONCEPTUAL` 等明确标记。不得编造运营状态、遥测数据、合作关系或现实能力。

## 4. 工程原则

- 先理解现有代码和素材，再制定最小修改方案。
- 只修改任务需要的内容，保留现有架构与视觉语言。
- 不为展示技术能力增加复杂框架、后端或超出当前范围的功能。
- 配置、路由、双语内容和共享组件优先集中维护。
- 不删除视觉参考或运行素材，除非已经确认具体文件没有用途且用户明确授权。
- 现有代码是当前实现事实；新增需求以用户最新明确指令为准。

## 5. 视觉边界

整体体验保持：

- 克制
- 可信
- 向前
- 月球尺度
- 公共基础设施感
- 航天工业几何
- 清晰的中英文排版

避免紫蓝 AI 渐变、高饱和霓虹、赛博朋克、游戏 HUD、假遥测、滚动劫持、强制长动画、大量玻璃卡片、模板化 SaaS 卡片和无意义粒子。

视觉修改应参考 `design/visual-references/`，但不得直接复制其他品牌的 Logo、页面或视觉资产。

## 6. 内容与真实性

- 历史记录必须有可靠来源。
- 当前任务只使用可确认的信息并保留更新时间。
- 未来服务始终以概念或模拟语气表达。
- 中英文事实保持一致，品牌文案允许自然本地化。
- 不宣称绝对安全、零风险、真实运力或未确认合作。

结构化探索内容以 `src/content/records.ts` 为准；界面文案以 `src/lib/i18n.ts` 及当前页面内容为准。

## 7. 验收

主要修改后至少执行：

```text
npm run typecheck
npm run build
```

涉及路由、交互、本地存储或静态打包的改动还必须执行 `npm run verify`：它把 Atlas 检查、单元与契约测试、Continuity 契约校验、Playwright E2E 和知识一致性检查串成同一条门禁。

并检查：

- 1440px 桌面端
- 1024px 平板端
- 390px 移动端
- 中英文
- Moon White 与 Orbital Night
- Reduced Motion
- 导航、返回和刷新
- AI 输入与路线结果
- 横向溢出、图片失败和控制台错误

静态 Sites 发布还需要确认 `dist/client`、`dist/server/index.js` 和 `dist/.openai/hosting.json` 完整，并使用已推送的完整 commit SHA。

## 8. 发布与清理

`.openai/hosting.json` 绑定现有 AUREN Foundation Demo，不要创建新的 Sites 项目。

`.next/`、`out/` 和 `dist/` 是可重新生成目录，完成发布验证后可以清理，`npm run clean` 会统一清除这些可重建目录。不要把 `node_modules/`、`public/assets/`、`design/visual-references/`、`.git/` 或托管配置当作垃圾文件删除。

每次开发任务结束前都必须执行一次项目清理：检查主目录和各级目录，删除本次或过去迭代留下且已确认无用的构建产物、测试输出、截图、日志、缓存、临时备份、空目录和失效引用。先核对引用、用途、可重建性与当前 Git 改动，不得删除仍在使用的源码、配置、测试、文档、运行素材、视觉参考、知识索引或用户改动。若构建产物本身是本次明确交付物，应保留到交付或发布验证完成，再执行清理。

## 9. Project Atlas 与 Graphify

Project Atlas 位于 `docs/project-atlas/`，负责产品语义、功能状态、事实入口和任务进度，是随仓库提交的事实来源，必须随项目任务维护。

Graphify 是可选的本地分析工具，生成 `graphify-out/` 下的代码与文档关系和查询记忆。`graphify-out/` 不随仓库发布，可由 `npm run knowledge:update` 完全重建。未安装 graphify 时，`npm run knowledge:check` 跳过图谱步骤、只校验 Project Atlas，不会让门禁失败；已安装时图谱步骤照常执行。

每次 AUREN 对话或任务：

1. 开始前阅读 `docs/project-atlas/README.md` 与 `catalog.json`；已安装 graphify 时运行 `graphify reflect --if-stale`。
2. 代码库问题优先用 `graphify query/path/explain` 定位，再核对源码；不得只凭 Atlas 或图谱断言功能存在。
3. 结束前用 `node scripts/project-atlas.mjs log ...` 记录结果。
4. 源码、配置、文档或素材引用有变化时运行 `npm run knowledge:update`。
5. 已安装 graphify 时，用 `graphify save-result` 保存可复用结论；无论是否安装，最后都运行 `npm run knowledge:check`。

完整命令、参数与冲突优先级见 `docs/project-atlas/README.md`。除非用户明确禁止写入，否则分析型任务也应留下简洁 activity 与 Graphify memory；不把完整对话、敏感信息或大段输出写入索引。

### Graphify 工具规则

When graphify is installed, this project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships. The directory is generated locally and is not committed to the repository.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- If graphify is not installed, skip the graph commands silently: the Project Atlas and the source code remain the source of truth.
