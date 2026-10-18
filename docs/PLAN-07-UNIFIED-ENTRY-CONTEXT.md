---
batch: 7
storyId: S7
title: Unified AI/manual entry and Journey context projections
executionFit: fits-one-run
relativeEffort: 1.0
status: completed
blockedBy: [S1, S2, S3, S4, S5]
demoBoundary: Travel intent and manual entry create the same JourneySession schema, raw input is discarded, and Network/Service surfaces explain the active plan without becoming operational dashboards.
---

# 第 07 批：统一入口与 Journey 上下文投影

## 本批结果

把 AIRouter 从“关键词 + 固定链接”升级为受约束的 Journey 入口，同时保留其对 Explore、Cargo、Habitat 等浏览意图的现有作用。AI 与手动入口只在起点不同，进入后共享同一 command、session、composer 和 store。Network / Service 只投影当前交接背景，不复制或篡改状态。

## 前置条件

- 第 05 批提供稳定的手动 `startJourney` / command 入口。
- 第 03 批 plan 能投影 serviceIds、networkNodeIds 与 handovers。
- 第 04 批明确禁止保存 AI 原始输入。
- 当前 `AIRouter.tsx` 混合分类、420ms 模拟、URL、导航和 UI；本批需要外科式拆分。

## 范围

### 必须完成

1. 保留确定性 `matchIntent`，新增 `intent → domain command / route recommendation` adapter。
2. Travel intent 只预填 `First Lunar Visit` 的公开 scenario/template ID，并进入与手动入口相同的 flow。
3. AIRouter 不再把 `route` query 当作伪状态；URL 只携带允许的 `lang / intent / scenario / template` ID。
4. 原始输入只存在于当前组件内存，提交完成或离开后不可从 storage、URL、history state 或 export 找到。
5. 非 Journey 浏览意图继续生成现有静态路线，不强迫全部进入 Journey。
6. Network 页面增加 active Journey 的只读 Handover context；至少一个相关 Service 页面可解释自己的当前作用并返回 Journey。
7. RouteGuide 与 JourneyRail 职责分开：RouteGuide 是浏览推荐，JourneyRail 是业务状态；不能同时声称流程进度。

### 明确不做

- 不引入 LLM、远端 AI、自由生成 plan、聊天历史或 prompt 存储。
- 不把 Cargo 做成第二完整 Journey。
- 不把 Network 改成实时控制台、地图模拟器或遥测页面。
- 不让 Service 页面直接 dispatch reducer events；动作仍在 Journey flow 内完成。

## 推荐文件边界

```text
src/lib/router.ts
src/lib/journey/intent-adapter.ts
src/components/ai/AIRouter.tsx
src/components/ai/route-guide.tsx
src/app/journey/page.tsx
src/app/network/page.tsx
src/components/journey/journey-context-card.tsx
src/components/content/service-detail.tsx          # 仅上下文插槽，若确需
tests/unit/intent-adapter.test.ts
```

## 有序任务

1. **写 adapter contract tests**：travel → start/prefill First Lunar Visit；其他 intent → static route；unknown → neutral choices。
2. **拆分 AIRouter 责任**：分类函数保持纯；adapter 产生受约束 command；组件只负责输入、确认和导航。
3. **移除伪状态**：清理无消费者或误导性的 `route` query；确保只使用 allow-listed ID，保留 `lang` 分享能力。
4. **接入统一 Journey 入口**：AI 预填与手动入口生成同一 schema，用户仍需确认边界与有后果选择。
5. **处理 RouteGuide**：Journey 活跃时不显示浏览路线为业务进度；关闭浏览推荐不影响 JourneySession。
6. **增加上下文投影**：Network 根据 plan handovers 显示概念节点和责任变化；Service 只显示与当前 plan 的关系和返回链接。
7. **隐私与跨页验证**：检查 URL、localStorage、history、export、reload、back/forward 和所有 intent 回归。

## AI 边界

- 处理文案不得暗示正在“计算真实路线”或“检查资格”。
- 如果保留短暂 processing 过渡，它只代表本地规则分类，并在 Reduced/Static 下即时或等价完成。
- Intent adapter 的输出必须可枚举、可测试、可拒绝；不能把原始字符串传入 composer。
- AI 不能自动完成 boundary confirmation，用户必须亲自确认。

## 上下文投影边界

- Network context 显示“当前模拟计划引用哪些节点、发生哪些责任交接”。
- 不显示设施 active、容量、延迟、告警、遥测或真实运营方。
- Service context 显示自己在 plan 中的解释性职责，不复制完整 Journey 控件。
- 无 active session 时，Network / Service 保持现有概念内容，不出现空 dashboard。

## 验收

- [x] AI travel 与手动 First Lunar Visit 的 session schema 和默认 command 相同。
- [x] 用户仍需完成参数选择和 boundary confirmation，AI 不替代决定。
- [x] 原始输入不在 URL、storage、history state、export 或日志中出现。
- [x] Cargo / research / habitat 等现有浏览路线仍可用，未知意图安全降级。
- [x] 关闭 RouteGuide 不删除 Journey；清除 Journey 不影响语言/主题。
- [x] Network context 与 plan handover 一致，且持续标记 conceptual/simulated。
- [x] 无 active Journey 时 Network、Service 页面仍完整可读。
- [x] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 完成记录（2026-08-24）

- AIRouter 使用确定性 adapter 输出白名单 intent/scenario/template；分类完成即丢弃原始输入，并移除 420ms 伪处理与 `route` query 伪状态。
- Travel 和手动入口都经 `startJourneySession` 生成相同 schema 与默认事件；AI 只预填公开 ID，不自动创建 session、确认边界或替用户选择。
- Network 和 Service 通过 `JourneyContextCard` 只读重组已附加 plan 的节点与 handover；无 active planned Journey 时不渲染空控制台。
- `RouteGuide` 只表示推荐浏览路线，活动 Journey 进入 planned / in-progress 后隐藏；关闭推荐不会触碰 Journey store。
- 证据：78 项单元测试、TypeScript、53 页静态构建，以及统一入口浏览器路径（AI/manual parity、完成 Journey、Cargo 静态路由、Network/Service 往返、URL/history/storage/export/log 隐私）全部通过。

## 浏览器路径

至少实测：

1. 首页输入 travel → 预填 Journey → 修改参数 → 完成。
2. 首页输入 cargo → 保持静态推荐路线，不创建 JourneySession。
3. 手动 `/journey` → 创建与 AI 同 schema 的 session。
4. active Journey → `/network` 查看 handover context → 返回 `/journey` 状态不丢。
5. 输入自由文本后检查 URL、localStorage 和 export 均不存在原文。

## 交接给第 08 / 09 批

第 08 批精修 AIRouter、Journey 与 Network context 的状态表达，但不改变 adapter 或 privacy contract。第 09 批将上述五条路径加入 E2E。

## 推荐提交边界

```text
feat(journey-entry): unify intent commands and context projections
```
