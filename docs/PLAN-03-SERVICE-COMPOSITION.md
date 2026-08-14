---
batch: 3
storyId: S3
title: Deterministic service composition and handovers
executionFit: fits-one-run
relativeEffort: 1.0
blockedBy: [S1, S2]
demoBoundary: Two allowed First Lunar Visit profiles produce structurally different, explainable plans, handover ledgers, and Journey Brief data with no random or generated facts.
---

# 第 03 批：确定性服务组合与交接

## 本批结果

让用户选择第一次产生真实的系统后果。完成后，同一个 First Lunar Visit 场景的不同 handoff 偏好会改变步骤、责任链或 Brief 结构，而不是只替换一段营销文案。

## 前置条件

- 第 02 批 reducer 和 `JourneyPlan` 接入 contract 已稳定。
- 第 01 批 `ServiceId`、`NetworkNodeId` 和 truth descriptors 是唯一 ID 来源。
- 当前 `src/content/services.ts` 仍是服务解释内容，不直接充当运行时编排器。

## 场景锁定

本批只实现：

**First Lunar Visit Orientation / 首次月球访问推演**

允许的非敏感参数：

- `purposeCategory`：只使用有限概念类别，不接受单位、职位或个人说明。
- `stayRange`：短期 / 轮换式区间。
- `handoffPreference`：更少交接 / 更充分导向。
- `disclosurePreference`：最小信息披露。

不得加入姓名、年龄、国籍、证件、健康、支付、现实日期或资格。

## 范围

### 必须完成

1. 定义 scenario definition、parameter options、service requirements、handover、plan step 和 result data contract。
2. 实现纯 `composeJourneyPlan(parameters)`。
3. “更少交接”与“更充分导向”至少在责任链数量、服务组合或阶段步骤上产生结构差异。
4. 生成可解释的 change summary，指出哪个选择改变了什么。
5. 生成 Journey Brief / Handover Record 所需的结构化数据，不在领域层生成本地化长文。
6. 所有输出持续绑定 `simulated + non-operational` truth descriptor。
7. 通过 fixture、snapshot/结构断言和不变量测试证明无随机、无现实能力暗示。

### 明确不做

- 不实现第二个完整 Cargo 场景。
- 不实现异常、延迟、资源告警、运营调度或实时 Network。
- 不写 UI、localStorage 或导出文件。
- 不根据 AI 自由文本生成计划。

## 推荐文件边界

```text
src/lib/journey/scenarios.ts
src/lib/journey/composer.ts
src/lib/journey/handover.ts
src/lib/journey/result.ts
tests/unit/journey-composer.test.ts
tests/fixtures/journey-profiles.ts
```

## 领域输出最少结构

```text
JourneyPlan
  scenarioId
  profileId
  steps[]
    stageId
    serviceIds[]
    networkNodeIds[]
    responsibilities[]
  handovers[]
    fromServiceId
    toServiceId
    atNodeId
    inputIds[]
    outputIds[]
    responsibilityChange
  changeSummary[]
  unresolvedItems[]
  truth
```

实际字段可精简，但不得用显示文本作为关系键。

## 有序任务

1. **先写对比验收 fixture**：定义 minimal-handoff 与 guided-handoff 两组输入及必须不同的结构结果。
2. **定义场景与选项**：所有 option 带 stable ID、本地化 label 引用和作用说明；领域层只保存 ID。
3. **实现 service requirements**：把 Identity readiness、Transit profile、Network handover 与五阶段关联，不声称现实服务存在。
4. **实现 composer**：纯函数、稳定排序、无随机、无当前时间；无效组合返回 typed error。
5. **实现 handover 与 result projection**：生成责任变化、选择影响、未解决事项和 Brief 数据。
6. **增加真实性与差异测试**：断言两 profile 不只是文字不同；禁止价格、班次、座位、资格、运营方等字段进入输出。
7. **接入 reducer contract 并验证**：计划能作为 `PLAN_ATTACHED` 事件进入 session；不触碰 UI 和 storage。

## 组合规则最低要求

- “更少交接”应减少责任转移点或合并导向步骤，并明确减少了哪些解释层。
- “更充分导向”应增加概念交接、准备说明或本地 orientation，不得伪造更多现实服务。
- stay range 可以改变阶段说明或 Habitat orientation 深度，但不得变成班期、价格或可用性。
- disclosure preference 只能改变模拟数据最小化策略说明，不能收集真实信息。
- change summary 必须由规则生成，可追溯到 option ID。

## 验收

- [ ] 两组参数生成不同的 steps / handovers / serviceIds 中至少一类结构。
- [ ] Change Summary 能指出具体选择及其结构影响。
- [ ] 相同输入始终生成深度相等的 plan/result。
- [ ] 输出不包含自由文本输入、当前时间、随机 ID 或现实运营字段。
- [ ] 每个 service/network/stage 引用都通过第 01 批 validator。
- [ ] 无效 option 与不兼容组合返回 typed failure。
- [ ] Plan 可通过 reducer 进入 `planned`，但 composer 不直接改 session。
- [ ] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 演示方式

以同一 scenario 对比两个 fixture，展示：

- 阶段数量或阶段内步骤差异。
- Handover Ledger 条目差异。
- Change Summary。
- 相同的 SIMULATED / non-operational 边界。

如果演示只能看见不同的句子，视为本批失败。

## 交接给第 04 批

交接 `JourneySessionV1` 的可持久化 allow-list、plan/result 的稳定字段和明确不可保存字段。第 04 批不得把领域对象不经验证地整体 `JSON.stringify` 后视为完成。

## 推荐提交边界

```text
feat(journey-composition): compose service handovers and brief data
```
