---
batch: 5
storyId: S5
title: First Lunar Visit vertical slice
executionFit: fits-one-run
relativeEffort: 1.1
blockedBy: [S1, S2, S3, S4]
status: completed
completedAt: 2026-08-24
demoBoundary: A user can manually configure First Lunar Visit, confirm the simulation boundary, review a changed plan, complete the deterministic flow, and receive a recoverable Journey Brief.
---

# 第 05 批：First Lunar Visit 首条完整纵切

## 本批结果

第一次把领域、状态、组合和存储连成用户可完成的产品流程。入口先只做非 AI 手动路径，避免把 UI 问题与 intent adapter 问题混在一起。完成后 `/journey` 不再只是五段说明，而能产生可复核的 Journey Brief，同时保持静态、双语和模拟边界。

## 前置条件

- 第 01–04 批所有 targeted tests 通过。
- Composer 已证明至少两个 profile 有结构差异。
- Storage hook 可区分 loading、ready、unavailable、corrupt/reset。
- 本批开始前必须截图记录当前 `/journey` 的 1440 / 1024 / 390、双主题基线，作为视觉保持参考。

## 用户路径

```text
/journey
→ 选择 First Lunar Visit
→ 选择 purpose / stay range / handoff preference / minimum disclosure
→ 阅读并确认 SIMULATED / non-operational 边界
→ 查看准备与责任变化
→ 生成确定性计划
→ 逐阶段完成或以最小演示模式完成
→ 获得 Journey Brief / Handover Record
→ 保存至本设备
```

## 范围

### 必须完成

1. 建立 Journey client experience shell，所有动作通过 commands/events，不直接改对象。
2. 实现手动场景入口、有限选择、边界确认、review、planned、in-progress、completed 与 result UI。
3. 至少一次选择明确改变计划结构，并通过 Change Summary 告知用户。
4. 建立首批 primitives：`SimulationBoundary`、`JourneyRail`、`JourneyDecision`、`ChangeSummary`、`JourneyBrief`。
5. 使用第 04 批 store 自动保存并在 reload 后恢复。
6. 保留五阶段公共说明，并为无 JavaScript 提供清晰只读内容和“交互不可用”说明。
7. 使用 scoped CSS，不全面修改 globals；完成基本键盘、焦点、双语、双主题和三视口检查。

### 明确不做

- 不接 AIRouter；AI 入口留到第 07 批。
- 不实现 My AUREN 列表、导出和删除 UI；结果页只提供清晰下一步链接。
- 不做异常、Cargo、账号、现实日期、价格、班次或资格。
- 不在本批完成最终动画与视觉精修；先保证状态可理解。

## 推荐文件边界

```text
src/app/journey/page.tsx
src/components/journey/journey-experience.tsx
src/components/journey/journey-rail.tsx
src/components/journey/journey-decision.tsx
src/components/journey/simulation-boundary.tsx
src/components/journey/change-summary.tsx
src/components/journey/journey-brief.tsx
src/components/journey/journey.module.css
src/lib/i18n.ts                         # 或 journey 专用 localized copy
```

组件可合并，但 Journey 工作流不能塞入现有 `ServiceDetail`。

## 设计方向

- 视觉语言是“公共基础设施文档 + wayfinding + responsibility ledger”，不是预订向导。
- Journey Rail 表达当前阶段和已完成状态，不展示虚假 ETA、票号、座位或实时进度。
- Decision Row 每屏只给少量高意义选项，并在选择后立即说明系统影响。
- Boundary Panel 在入口、review 和 result 三个关键面持续可见，不只在 footer 出现一次。
- Journey Brief 以文档和交接记录呈现，不设计成 boarding pass、wallet card 或票证。
- 动效只表达状态改变；本批可先用 CSS 状态，复杂动效留给第 08 批。

## 有序任务

1. **状态与屏幕清单**：先列出 empty/loading/draft/configured/review/planned/in-progress/completed/error/corrupt/no-JS，确认每个状态的主动作和边界信息。
2. **搭建 client shell**：从 store 恢复 session，使用 reducer dispatch；避免 hydration 时创建重复 session。
3. **实现入口与选择**：手动启动场景、有限参数和 disclosure 确认；每个控件有 label、description、focus 和 validation。
4. **实现 review 与 plan**：调用 composer，展示 change summary、责任变化、返回修改和确认计划。
5. **实现阶段与结果**：通过合法 events 推进，展示 Journey Rail、Handover Record、未解决事项和 Journey Brief。
6. **实现静态/无脚本边界**：静态五阶段说明始终可读；无 JS 时不展示可点击但无效的半工作表单。
7. **基础体验验证**：targeted unit + 手动入口 E2E smoke + 1440/1024/390、双语、双主题、reload。

## 关键交互规则

- 初次进入不应自动写入大量本地记录；用户明确开始场景后才创建 session。
- 修改已计划参数必须通过显式“返回修改”，使旧 plan 失效并重新生成。
- 页面 reload 后定位到恢复的当前阶段，不重新播放处理动画或丢失确认。
- 完成操作必须有清晰结果，不以跳转到静态 Service 页面代替。
- 不使用 420ms 人工等待模拟智能；状态生成是同步确定性的，可用简短过渡但不能伪装计算。

## 验收

- [x] 非 AI 用户可从空状态完成到 Journey Brief。
- [x] 用户至少进行一次有后果选择和一次明确边界确认。
- [x] 两个 handoff profile 在 UI 中显示可解释的结构差异。
- [x] reload 后恢复当前 session 和阶段；语言/主题切换不重建 session。
- [x] Journey Brief 显示 SIMULATED、non-operational、本设备边界和未解决事项。
- [x] 返回修改会使 plan 按新参数重新生成，不保留陈旧结果。
- [x] 无 JS 时五阶段说明可读，交互区明确不可用且没有半工作按钮。
- [x] 390px 无横向溢出，键盘可完成主要表单，焦点顺序合理。
- [x] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 浏览器矩阵

至少检查：

| 视口 | 语言 | 主题 | 动效 | 路径 |
| --- | --- | --- | --- | --- |
| 1440 | EN | Moon White | Full | 完整完成 |
| 1024 | ZH | Orbital Night | Reduced | 配置 → reload → 继续 |
| 390 | EN | Moon White | Static | 完整完成 |
| 390 | ZH | Orbital Night | Reduced | 返回修改 → 新结果 |

## 交接给第 06 / 07 批

- 第 06 批依赖 active/completed session selectors 与结果投影建立 My AUREN。
- 第 07 批依赖一个稳定 `startJourney(command)` 或等价入口把 AI 预填接入同一 flow。
- 交接时列出所有 UI 状态和仍未精修的视觉问题，避免后续把功能缺口当样式问题。

## 完成记录

- `/journey` 已连接 command → event → reducer → composer → versioned local store，从空状态可完成至 Journey Brief。
- `RETURNED_TO_CONFIGURATION` 是显式领域事件；复核、已计划或完成记录返回修改时会清除旧确认、计划、结果和阶段状态，再生成新结构。
- 首批 primitives 已实现：Journey Rail、Decision、Boundary、Change Summary、Handover Ledger 与 Journey Brief，公共五阶段和 no-JS 说明持续可读。
- 浏览器矩阵覆盖 1440/1024/390、双语、双主题、Full/Reduced/Static、配置中 reload、minimal/guided 结构差异、完整完成和修改后新结果。
- 稳定交接接口为 `startJourneySession`、`dispatchJourneyCommand`、`JourneyStore.saveSession` 和 storage snapshot；视觉细节继续由第 08 批统一精修。

## 推荐提交边界

```text
feat(journey-slice): ship first lunar visit vertical slice
```
