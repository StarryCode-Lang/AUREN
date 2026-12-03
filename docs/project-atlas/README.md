# AUREN Project Atlas

Project Atlas 是 AUREN 的轻量语义索引：帮助人和 Agent 判断“项目有什么、状态是什么、入口在哪里、最近做过什么”。它不复制源码，也不把生成图谱当作真实功能证明。

本目录只维护两个文件：

- `README.md`：稳定的全局大纲、规则和架构决定。
- `catalog.json`：Agent 可检索的功能目录、自动快照与任务记录。

事实冲突时，优先级为：当前代码与验证结果 → `catalog.json` 的人工语义。本机安装了 graphify 时，生成的代码关系只作辅助参考，不作为事实来源。

## 全局结构

```mermaid
flowchart TD
  Home["首页 / AI 规则路由"] --> Explore["Explore：档案与任务"]
  Home --> Services["Services：概念服务"]
  Home --> Network["Network：概念基础设施"]
  Home --> Company["Company"]
  Home --> Journal["Journal"]
  Home --> Journey["Journey"]
  Home --> MyAuren["My AUREN：模拟体验"]

  Shared["共享能力"] --> I18n["中英文"]
  Shared --> Theme["Moon White / Orbital Night"]
  Shared --> Motion["Full / Reduced / Static Motion"]
  Shared --> Static["Next.js 静态导出 / Sites"]

  Explore --> Current["已确认档案与当前任务"]
  Services --> Concept["CONCEPTUAL / SIMULATED"]
  Network --> Concept
  MyAuren --> Concept
```

```mermaid
flowchart LR
  Sources["代码、配置、内容"] --> Atlas["Project Atlas\n语义 / 状态 / 进度"]
  Sources --> Agent["Agent 开发上下文"]
  Atlas --> Agent
  Agent --> Verify["检查代码、类型和构建"]
  Verify --> Update["记录任务并同步索引"]
  Update --> Atlas
```

## 每次任务的固定协议

开始任何 AUREN 任务时：

1. 阅读本文件和 `catalog.json`。
2. 代码问题先用 `graphify query/path/explain` 缩小范围（本机已安装 graphify 时）；未安装则直接检索源码。
3. 仍以当前源码和验证结果确认功能是否真实存在，不仅依赖索引声明。

Project Atlas 是随仓库提交的唯一知识索引。Graphify 属于仓库之外的可选本地分析工具：本仓库不包含它的配置、Skill 或 `graphify-out/` 产物，知识门禁只校验 Project Atlas。

完成任何 AUREN 对话、分析或开发任务时：

1. 用 `node scripts/project-atlas.mjs log --type <类型> --summary "<结果>" --status <状态> --files <逗号分隔路径>` 追加一条简洁记录。
2. 若源码、配置、文档或素材引用发生变化，运行 `npm run knowledge:update`。
3. 运行 `npm run knowledge:check`。主要代码修改仍须按 `AGENTS.md` 完成类型、构建和界面验收。

`catalog.json` 的 `activity` 是项目级任务流水，不替代 Git 历史。

## 架构决定

采用“仓库原生 Atlas 单索引”，不引入外部知识平台，也不把生成产物发布进仓库。

- Atlas 维护代码无法自动判断的语义：已实现、概念、模拟、计划、废弃、真实性边界和验证状态。
- Graphify 属于仓库之外的本机工具：它的配置、Skill 与产物都不发布，也不参与门禁。
- 路由、内容、配置和关系继续以 `src/lib/` 中现有集中模块为事实来源；Atlas 只引用，不复制完整数据。
- 风险是索引可能过期，因此 Agent 的收尾协议、`knowledge:check` 和 Git diff 共同形成同步门槛。
