---
batch: 6
storyId: S6
title: My AUREN local Journey center
executionFit: fits-one-run
relativeEffort: 1.0
blockedBy: [S4, S5]
status: completed
completedAt: 2026-08-24
demoBoundary: A user can leave the Journey, return through My AUREN, resume or review it, export the simulated record, delete one session, and clear all local Journey data.
---

# 第 06 批：My AUREN 本设备状态中心

## 本批结果

把当前“未来个人层”边界页升级为本设备 Journey 控制中心。它不是账户 dashboard：没有登录、头像、云同步或行为画像，只提供继续、复核、导出、删除和本地数据说明。

## 前置条件

- 第 05 批能创建和完成 Journey Brief。
- 第 04 批 list/delete/clear/export API、corrupt/unavailable 状态已测试。
- 所有 session projection 来自 store + selectors，不重新从页面文案推断。

## 范围

### 必须完成

1. 重新定义 `/my-auren` 当前能力文案：`LOCAL DEVICE / SIMULATED`，明确不创建账户。
2. 展示 active、completed 和需要恢复处理的 session；空状态保持有意义。
3. 支持 resume、review result、export、delete one、clear all。
4. 删除操作具有明确确认、结果反馈和真实底层删除验证。
5. 损坏或过期数据提供解释、reset 和不会丢失整个页面的降级。
6. Journey 完成页与全站可发现入口能进入 My AUREN；完整页面导航后状态一致。
7. 提供 `ResumeCard`、`LocalDataControls` 与最小状态标记，使用 scoped CSS。

### 明确不做

- 不添加登录、账户、个人资料、云端历史、权限管理或跨设备同步。
- 不做通用 dashboard 指标、完成率分析、通知或推荐。
- 不保存导出记录、下载历史或用户行为。
- 不导入外部 JSON；只导出当前 allow-listed 模拟数据。

## 推荐文件边界

```text
src/app/my-auren/page.tsx
src/components/journey/resume-card.tsx
src/components/journey/local-data-controls.tsx
src/components/journey/state-marker.tsx
src/components/journey/my-auren.module.css
src/app/journey/page.tsx                  # 只补稳定入口/返回链接
src/components/layout/nav.tsx             # 仅在确需增强可发现性时
```

## 信息架构

建议顺序：

```text
Local-only boundary
→ Active Journey
→ Completed / reviewable records
→ Data controls
→ What is not stored
→ Existing conceptual identity/governance links
```

不要以四列统计卡片或账户侧栏组织页面。

## 有序任务

1. **列出 My AUREN 状态**：loading、unavailable、empty、active、completed、corrupt、delete-confirm、clear-confirm、export-failure。
2. **实现 session projections**：卡片只读取 stable selectors；显示场景、当前阶段、最近本地更新时间和模拟状态。
3. **实现 resume/review**：通过静态 `/journey` 路由和 active session ID 恢复；不在 URL 放 session 内容。
4. **实现 export**：下载 allow-listed JSON 或打印友好 Brief，文件和页面持续标记 simulated/local-only。
5. **实现 delete/clear**：确认范围清晰；删除后 store、UI 和重新加载结果一致；支持取消。
6. **处理错误与空状态**：损坏数据可 reset；storage unavailable 时保留只读说明，不显示成功假象。
7. **验证导航与无障碍**：Journey ↔ My AUREN、reload、back/forward、键盘对话流程、三视口与双语。

## 文案边界

必须避免：

- “Your account”“Profile”“Cloud history”“Verified identity”。
- 暗示数据已同步、加密托管或由 AUREN 运营团队处理。
- 把 concept permissions 写成已授予的现实权限。

必须表达：

- 数据只在当前浏览器/设备。
- 清除浏览器数据会失去 Journey。
- 导出是用户主动控制的模拟记录。
- 删除不可从 AUREN 服务器恢复，因为没有服务器副本。

## 验收

- [x] 空状态不会制造账户预期，并能开始手动 Journey。
- [x] active session 可从 My AUREN 继续到原阶段。
- [x] completed session 可复核同一 Journey Brief。
- [x] export 内容与第 04 批 allow-list 一致，无原始 AI 输入或敏感字段。
- [x] 删除单条后其他 session 保留；clear all 后 reload 仍为空。
- [x] corrupt/unavailable 状态可理解、可 reset，不产生控制台错误。
- [x] Back/forward、语言、主题切换不破坏业务状态。
- [x] 1440/1024/390、双语、双主题、键盘流程通过。
- [x] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 演示方式

准备一条 active 与一条 completed session：从 My AUREN 继续 active、返回复核 completed、导出 completed、删除 active、clear all，最后 reload 证明为空。

## 交接给第 08 / 09 批

交接所有本地数据操作的可访问名称、确认流程和状态。第 08 批只精修表达，不改变删除语义；第 09 批对真实底层清除和 export privacy 做 E2E。

## 完成记录

- `/my-auren` 已成为 `LOCAL DEVICE / SIMULATED` 控制面，呈现 active、completed、其他记录与有意义空状态，不提供登录、个人资料或云同步暗示。
- `ResumeCard`、`StateMarker`、`LocalDataControls` 直接订阅 JourneyStore snapshot；resume/review 先设置 active ID，再执行完整页面导航。
- Export 使用第 04 批 allow-list；delete one、clear all、corrupt reset 与 unavailable fallback 均使用现有 store API，没有页面级 localStorage 复制逻辑。
- 浏览器演示建立一条 active 与一条 completed 记录，覆盖 review/resume、back/forward、下载内容、Esc 取消、单条删除、全部清除后 reload、偏好隔离、损坏值保留至 reset，以及 1024/390 双语主题状态。
- 稳定交接名称为 `open-completed`、`open-in_progress`、`export-journeys`、`delete-*`、`clear-journeys`、`reset-corrupt`；第 08 批只能精修表达，不改变删除范围。

## 推荐提交边界

```text
feat(my-auren): add local journey controls
```
