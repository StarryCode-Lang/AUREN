# AUREN Project Atlas

Project Atlas 是 AUREN 的轻量语义索引：帮助人和 Agent 判断“项目有什么、状态是什么、入口在哪里、最近做过什么”。它不复制源码，也不把生成图谱当作真实功能证明。

本目录只维护两个文件：

- `README.md`：稳定的全局大纲、规则和架构决定。
- `catalog.json`：Agent 可检索的功能目录、自动快照与任务记录。

自动代码关系位于 `graphify-out/`。事实冲突时，优先级为：当前代码与验证结果 → `catalog.json` 的人工语义 → Graphify 生成关系。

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
  Sources --> Graphify["Graphify\n导入 / 调用 / 影响关系"]
  Atlas --> Agent["Agent 开发上下文"]
  Graphify --> Agent
  Agent --> Verify["检查代码、类型和构建"]
  Verify --> Update["记录任务并同步两套索引"]
  Update --> Atlas
  Update --> Graphify
```

## 每次任务的固定协议

开始任何 AUREN 任务时：

1. 阅读本文件和 `catalog.json`。
2. 已安装 graphify 时运行 `graphify reflect --if-stale`；代码问题先用 `graphify query/path/explain` 缩小范围。
3. 仍以当前源码和验证结果确认功能是否真实存在，不仅依赖索引声明。

Graphify 是可选的本地分析工具：`graphify-out/` 是本地生成产物，不随仓库发布，可由 `npm run knowledge:update` 重建。未安装 graphify 时知识门禁只校验 Project Atlas，不会失败。

完成任何 AUREN 对话、分析或开发任务时：

1. 用 `node scripts/project-atlas.mjs log --type <类型> --summary "<结果>" --status <状态> --files <逗号分隔路径>` 追加一条简洁记录。
2. 若源码、配置、文档或素材引用发生变化，运行 `npm run knowledge:update`；删除导致图谱明显缩小时，先确认删除是预期行为，再使用 `--force`。
3. 已安装 graphify 时，用 `graphify save-result --question "<任务>" --answer "<结论>" --type query --outcome useful` 保存本次可复用结论；若使用过图谱节点，同时传入 `--nodes`。
4. 运行 `npm run knowledge:check`。主要代码修改仍须按 `AGENTS.md` 完成类型、构建和界面验收。

`catalog.json` 的 `activity` 是项目级任务流水，不替代 Git 历史；Graphify 的 `memory/` 保存图谱查询经验，不替代 Atlas 的产品状态。

## 架构决定

采用“仓库原生 Atlas + Graphify 派生图谱”，而不引入外部知识平台。

- Atlas 维护代码无法自动判断的语义：已实现、概念、模拟、计划、废弃、真实性边界和验证状态。
- Graphify 只从仓库生成代码与文档关系，可随时重建，不成为唯一知识来源。
- 路由、内容、配置和关系继续以 `src/lib/` 中现有集中模块为事实来源；Atlas 只引用，不复制完整数据。
- 风险是索引可能过期，因此 Agent 的收尾协议、项目 Hook、`knowledge:check` 和 Git diff 共同形成同步门槛。
