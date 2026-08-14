---
batch: 2
storyId: S2
title: Deterministic Journey state engine
executionFit: fits-one-run
relativeEffort: 1.0
blockedBy: [S1]
status: completed
completedAt: 2026-08-14
demoBoundary: A pure event sequence creates and advances a JourneySession deterministically, while invalid transitions return typed failures.
---

# 第 02 批：Journey 状态引擎

## 本批结果

把静态五阶段叙事变成可测试的产品状态核心。完成后无需任何 React 或 localStorage，就能用同一事件序列得到相同 `JourneySession`，并明确知道哪些动作合法、为什么被拒绝、下一步是什么。

## 前置条件

- 第 01 批 ID、truth、localized 与单测入口已通过。
- `JOURNEY_STAGES` 仍是 `prepare → depart → transit → arrive → live` 的 canonical 公共阶段。
- 本批不读取 UI 文案决定状态，不使用数组索引标识阶段。

## 范围

### 必须完成

1. 定义 `JourneySessionV1`、`JourneyPlan` 引用、`JourneyStepState`、`JourneyEvent`、`JourneyCommand` 和 typed error。
2. 定义 First Lunar Visit 的最少输入形状，但不实现服务组合内容。
3. 实现纯 reducer / transition 函数和显式合法状态图。
4. 支持至少 `draft → configured → ready_for_review → planned → in_progress → completed`；archive/delete 由后续本地控制处理。
5. 事件日志保留 stable IDs、枚举和时间戳；时间、session ID 由调用方注入以保持测试确定性。
6. 非法转换不静默修正，不依赖 UI 禁用来保证合法性。
7. 用表驱动 contract tests 覆盖合法、非法、重复和重放。

### 明确不做

- 不写 localStorage adapter 或 React Provider。
- 不生成具体 Transit profile、Handover Ledger 或 Journey Brief。
- 不改 Journey 页面视觉。
- 不实现随机分支、异常运营、现实资格或身份检查。

## 推荐文件边界

```text
src/lib/journey/model.ts
src/lib/journey/commands.ts
src/lib/journey/reducer.ts
src/lib/journey/selectors.ts
tests/unit/journey-reducer.test.ts
```

如果 `commands.ts` 太小可并入 `model.ts`，但 reducer、持久化和 UI 投影必须保持分离。

## 建议状态与事件

状态名可以在实现时小幅调整，但语义必须稳定：

```text
draft
configured
ready_for_review
planned
in_progress
completed
```

最少事件：

```text
SESSION_CREATED
SCENARIO_SELECTED
PARAMETERS_UPDATED
BOUNDARY_CONFIRMED
PLAN_ATTACHED
JOURNEY_STARTED
STAGE_COMPLETED
JOURNEY_COMPLETED
SESSION_REOPENED
```

`PLAN_ATTACHED` 只接收第 03 批将提供的 plan contract；本批可以用最小 fixture 验证转换，不提前实现 composer。

## 有序任务

1. **写状态图与不变量测试**：先用测试列出合法边和禁止边，避免 reducer 随 UI 逐步长成隐式状态机。
2. **定义版本化模型**：Session 含 schemaVersion、sessionId、scenarioId、status、parameters、confirmations、currentStageId、event log 与可选 plan/result 引用。
3. **实现 commands/events**：command 负责表达意图，event 表达已发生事实；不让 UI 直接改 session 对象。
4. **实现纯 reducer**：返回成功状态或 typed failure；不访问时间、随机数、window、storage、语言或主题。
5. **实现 selectors**：当前阶段、可用动作、完成度和下一步由 selector 投影，不持久化重复派生字段。
6. **补齐测试**：同序列确定性、非法跳阶段、重复事件幂等策略、五阶段顺序、完成后修改策略、事件重放。
7. **验证与同步**：运行单测、类型、构建并记录稳定 API，停止在领域演示边界。

## 关键设计决定

- Reducer 输入必须包含当前 state 与 event；创建 ID、时间戳的 factory 接收注入的 `now` / `createId`。
- 对同一事件重复应用的策略必须显式：幂等事件保持不变，非幂等重复返回错误；不能各处行为不同。
- 参数只允许枚举值，例如 stay range、handoff preference、disclosure preference；不接受自由文本。
- `currentStageId` 必须来自第 01 批 canonical ID，不得存 index。
- 业务状态与 truth descriptor 正交：一个 session 可以是 `planned`，同时整个体验仍是 `simulated + non-operational`。

## 验收

- [x] 完整合法事件序列得到 `completed` session。
- [x] 相同初始状态和事件序列深度相等，且无随机字段漂移。
- [x] 不能从 `draft` 直接完成，不能跳过 boundary confirmation。
- [x] 不能用不存在的 stage/service/scenario ID 构造合法事件。
- [x] 五阶段完成顺序由 canonical stage contract 验证。
- [x] Reducer、selectors 和 tests 不导入 React、Next、window 或 storage。
- [x] 测试覆盖成功与失败分支，不只覆盖 happy path。
- [x] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 演示方式

使用一个测试或只读调试脚本展示：

```text
create → select scenario → set parameters → confirm boundary → attach fixture plan
→ start → complete 5 stages → complete journey
```

同时展示一个被拒绝的 `draft → completed` 转换及其 typed reason。不要为演示创建临时产品页面。

## 交接给第 03 批

第 03 批应只实现 `JourneyPlan`、handover 与 result 的确定性生成，并通过 `PLAN_ATTACHED` 接入。它不得直接修改 reducer 内部字段或在 composer 中复制状态转换规则。

## 推荐提交边界

```text
feat(journey-state): add deterministic session reducer
```

## 完成记录（2026-08-14）

### 稳定接口

- 版本化 session、最少 First Lunar Visit 参数、plan/result 引用、command、event 与 typed error：`src/lib/journey/model.ts`。
- command → event 工厂和单一 dispatch 入口：`src/lib/journey/commands.ts`；时间与事件 ID 由调用方注入。
- 纯 transition、显式 status graph、显式五阶段 graph 与 event replay：`src/lib/journey/reducer.ts`。
- 当前阶段、完成度、可用动作与下一动作投影：`src/lib/journey/selectors.ts`。
- 第 03 批只需生成满足 `JourneyPlanReference` 的确定性 plan，再通过 `ATTACH_PLAN` 接入；不得写入 session 内部字段。

### 已固定策略

- exact event ID replay 返回原 session 且标记 `replayed: true`；相同 ID 对应不同内容返回 `EVENT_ID_CONFLICT`。
- 新事件重复执行非幂等动作返回 typed failure，不做静默修正。
- 完成后参数与计划不可直接修改；`SESSION_REOPENED` 返回 `ready_for_review`，清除旧 plan/result 并重置阶段，保留已确认的模拟边界与输入。
- `currentStageId` 始终保存 canonical ID；`prepare → depart → transit → arrive → live` 使用显式 ID graph 推进，不保存数组索引。

### 验证证据

- 28 个 unit/contract tests 通过，其中 14 个为 Journey reducer tests，覆盖完整序列、非法边、boundary 前置、未知 scenario/service/stage、阶段跳跃、重复、冲突、确定性 replay 与 reopen。
- `npm run typecheck` 通过。
- `npm run build` 通过并生成 53 个静态页面；本批未修改 React 页面、localStorage、Provider 或 Journey 视觉。
- `dist/client`、`dist/server/index.js` 与 `dist/.openai/hosting.json` 进入发布前验收。
