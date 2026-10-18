---
batch: 4
storyId: S4
title: Versioned local continuity
executionFit: fits-one-run
relativeEffort: 1.0
blockedBy: [S2, S3]
status: completed
completedAt: 2026-08-24
demoBoundary: A validated Journey survives a simulated full-page reload, old or damaged records degrade safely, and export/delete operate only on allow-listed local data.
---

# 第 04 批：本设备连续性与安全恢复

## 本批结果

建立静态站点下的真实连续性：完整页面导航、刷新和重新进入后，Journey 从版本化本地存储恢复。存储损坏、版本过旧或字段越界时安全降级；用户可导出和删除，且不存在账户或云同步暗示。

## 前置条件

- 第 02–03 批的 session、event、plan、result schema 已稳定并有测试。
- 当前 `StaticLink` 使用原生完整页面导航，因此内存 Context 不能作为持久真相。
- 当前 localStorage 只有语言与主题偏好；Journey 必须使用独立 namespace。

## 范围

### 必须完成

1. 定义 store envelope、`schemaVersion`、record allow-list 和 decode/validate 边界。
2. 实现 storage port 与 browser localStorage adapter；测试使用 in-memory adapter。
3. 实现 save/load/list/delete/clear、v1 migration、invalid data quarantine/reset 策略。
4. 实现安全 JSON export；import 仅在 `PLAN.md` 的 COULD 范围，默认不做。
5. 提供最小 client store / hook，让后续 UI 能订阅恢复状态，但不把 Context 作为真相来源。
6. 验证语言、主题和 URL query 不重建或改写业务 session。
7. 测试无 AI 原始文本、无翻译字符串、无未知字段进入持久化结果。

### 明确不做

- 不实现云同步、账户、登录、IndexedDB、Service Worker 或远端 API。
- 不实现 My AUREN 完整页面；只提供它将调用的存储能力。
- 不保存 UI 展开状态、动画状态或派生进度百分比。
- 不接收任意 JSON import，避免扩大攻击面和本批范围。

## 推荐文件边界

```text
src/lib/journey/storage.ts
src/lib/journey/migrations.ts
src/lib/journey/serialization.ts
src/components/providers/journey-provider.tsx   # 仅薄投影，可选
src/lib/journey/use-journey-store.ts             # 或等价 client hook
tests/unit/journey-storage.test.ts
```

## 存储契约

建议使用独立 key，例如：

```text
auren-continuity-v1
```

Envelope 至少包含：

```text
schemaVersion
sessions[]
activeSessionId | null
updatedAt
```

`updatedAt` 由 storage 边界写入，不参与领域 reducer 的确定性比较。Session 内只允许第 02–03 批明确列出的字段。

## 有序任务

1. **定义威胁与 allow-list 测试**：列出必须拒绝的自由文本、敏感字段、未知 ID、超大数组、循环/不可序列化输入和损坏 JSON。
2. **实现 serialization/validation**：解析结果先验证后进入领域；不能用 TypeScript cast 代替运行时校验。
3. **实现 storage port 与 adapter**：领域代码依赖接口，不直接访问 `window.localStorage`；浏览器不可用或 quota error 时返回可解释降级。
4. **实现版本与 migration**：至少覆盖当前 v1、未来版本拒绝、一个旧 fixture 的迁移或明确 reset；migration 必须有测试。
5. **实现本地操作**：save/load/list/delete/clear/export，删除后再次读取确实为空。
6. **增加薄 client 集成**：处理 hydration、loading、ready、unavailable、corrupt/reset 状态；不持久化 Provider 的临时 UI state。
7. **跨刷新证明与收尾**：使用单测模拟重新实例化 adapter，并做最小浏览器 storage/reload 检查。

## 安全与隐私不变量

- 只保存枚举、stable IDs、布尔确认、结构化 events/plan/result。
- AI 原始输入、姓名、联系方式、身份、健康、证件、支付和现实日期字段必须被拒绝或剥离。
- URL 只允许 `scenario / template / intent` 等非敏感 ID，不保存 session 内容。
- Export 文件名和内容明确标记 `SIMULATED`、`LOCAL DEVICE DATA`、schemaVersion。
- 读取损坏数据时不崩溃页面、不覆盖原始 key 后假装迁移成功；用户能选择删除/reset。

## 验收

- [x] 保存后创建新的 store 实例仍能读取相同 session。
- [x] 完整页面 reload 后 active session ID 与 reducer state 一致。
- [x] 旧 fixture 迁移结果可预测；未来 schema 被安全拒绝。
- [x] 损坏 JSON、缺失字段、未知 ID、过大列表和 storage quota error 有测试。
- [x] Delete / clear 后底层 key 与内存投影同步清除。
- [x] Export 只含 allow-listed 字段并持续展示模拟边界。
- [x] 语言和主题切换不改变 session 的 ID、事件或状态。
- [x] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 演示方式

创建一个 `planned` fixture，保存、销毁 store、重新实例化并恢复；随后注入损坏数据展示 safe reset 状态；最后导出并删除，证明再次加载为空。

不要为了演示先建立 My AUREN dashboard。

## 完成记录

- 使用独立 `auren-continuity-v1` namespace；envelope 与 session 均在运行时按精确 allow-list 解码，并通过 event replay 核对确定性状态。
- v1 为当前格式；受控 v0 fixture 可迁移。未来版本、损坏 JSON 与逻辑不一致数据进入 `corrupt` 状态，原始值保留至用户主动 reset。
- `JourneyStoragePort` 隔离领域与浏览器 API；in-memory 与 localStorage adapter 共用 save/load/list/delete/clear/export 行为。
- `JourneyProvider` 与 `useJourneyStore` 只订阅 storage snapshot，不把 Context 作为持久真相，也不增加可见 UI 或账户暗示。
- 17 项 storage 单测及真实静态页浏览器 smoke 覆盖刷新恢复、偏好隔离和损坏数据保留；完整回归为 65 项单测。

## 交接给第 05 批

交接稳定的 hook/adapter API、hydration 状态、错误状态和用户可调用的保存操作。第 05 批 UI 不得直接读写 localStorage，也不得在组件内复制 migration 或 validation。

## 推荐提交边界

```text
feat(journey-store): add versioned local continuity
```
