---
batch: 1
storyId: S1
title: Baseline and domain contracts
executionFit: fits-one-run
relativeEffort: 1.0
blockedBy: []
status: completed
completedAt: 2026-08-13
demoBoundary: Stable IDs, truth descriptors, keyed network dependencies, and the unit-test command all pass without changing the V1 experience.
---

# 第 01 批：基础基线与领域契约

## 本批结果

建立 Continuity 的最小“语义地基”，但不做 Journey 交互 UI。完成后，后续状态机、组合器、存储和界面可以引用同一套稳定 ID 与真实性模型，Network 也不再依靠数组下标连接 Service。

## 启动前事实

- 当前工作树包含一次尚未独立收口的大规模 V1 目录整理；不得把它误当成本批新改动。
- `ContentStatus` 位于 `src/content/records.ts`，混合了生命周期、确定性和体验类型。
- `JourneyStageId` 位于 `src/content/journey.ts`。
- `ServicePage.slug` 在 `src/content/services.ts` 中以内联 union 表达。
- `src/app/network/page.tsx` 通过 `servicePages` 与本地字符串数组的相同下标表达依赖，服务排序后可能静默配错。
- `package.json` 有 Playwright 依赖，但没有正式单元测试命令。

## 范围

### 必须完成

1. 明确当前 V1 清理与本批改动的 diff 边界；若基线尚未提交，至少保留精确文件归属，不覆盖或回滚用户改动。
2. 建立轻量单元测试基础，推荐 `Vitest`，提供 `test:unit` 与非 watch 的 CI 命令。
3. 新增稳定领域类型：`ServiceId`、`JourneyStageId`、`NetworkNodeId`、`ScenarioId`、`JourneyRouteId`。
4. 新增正交真实性描述：provenance、lifecycle、certainty、experience、operational status，以及面向 UI 的主标签投影。
5. 将共享 `LocalizedText` 移出 records 领域；允许旧模块短期 re-export，避免无关的大范围迁移。
6. 把 Service → Network 依赖改为以 `ServiceId` 为键的关系，并增加完整性 validator。
7. 加入 contract tests：ID 唯一、关系引用有效、中英文标签齐全、SIMULATED 必为 non-operational。

### 明确不做

- 不创建 `JourneySession`、reducer 或 localStorage。
- 不改变 Journey、My AUREN、AIRouter 的用户流程。
- 不重写全部记录数据或全部状态 badge。
- 不新增后端、API、session route 或视觉系统。

## 推荐文件边界

```text
src/lib/domain/localized.ts
src/lib/domain/ids.ts
src/lib/domain/truth.ts
src/lib/domain/validators.ts
tests/unit/domain-contracts.test.ts
vitest.config.ts
```

按最小改动更新：

```text
src/content/records.ts
src/content/journey.ts
src/content/services.ts
src/content/relations.ts
src/app/network/page.tsx
package.json
```

文件名可依据当前源码微调，但不得把 Journey 运行状态塞回 `records.ts`。

## 有序任务

1. **冻结基线**：记录 `git status --short`、当前 HEAD、现有 `npm run verify` / `knowledge:check` 结果；将前序整理和本批目标分组。
2. **建立测试入口**：增加最少依赖和配置，证明一个纯 TypeScript contract test 可运行；不引入 jsdom，浏览器行为留给 Playwright。
3. **定义 stable IDs 与 localized seam**：集中 union/常量，避免通过数组位置或显示字符串识别实体；现有调用方使用显式导入或兼容 re-export。
4. **定义 truth axes**：为事实、计划、概念和模拟建立可组合类型；提供主显示状态映射，但不一次性替换全站 UI。
5. **修复 Network 关系**：以 `Record<ServiceId, readonly NetworkNodeId[]>` 或等价键控结构替代下标数组；Network 页面按 `service.slug` 读取。
6. **补齐 validators 与 tests**：覆盖重复 ID、缺失引用、缺失双语、错误真实性组合和服务重排不影响依赖。
7. **回归和知识同步**：运行单测、类型、构建、代表性 Network 页面检查，以及统一 Atlas/Graphify 收尾。

## 技术约束

- stable ID 使用小写 kebab-case 字面量，只保存 ID，不保存本地化标题。
- Truth model 是内部正交数据；当前 UI 仍只显示一个主要状态，避免 badge 泛滥。
- `ContentStatus` 可作为现有内容兼容层继续存在，但新 Journey runtime 不得引用它作为状态。
- Validator 必须是纯函数或构建期脚本，不访问网络。
- 不为了“领域层”创建 class hierarchy、DI 容器或 schema 框架。

## 验收

- [x] `npm run test:unit -- --run` 或等价非 watch 命令通过。
- [x] ID 与 truth contract tests 对故意构造的非法输入会失败。
- [x] Service 排序不改变 Network dependency 的匹配结果。
- [x] Network 页面中英文内容与现有布局不变，无下标读取依赖。
- [x] `JourneyStageId`、`ServiceId`、`NetworkNodeId` 只有一个 canonical 定义入口。
- [x] `SIMULATED` 的领域描述明确为 non-operational，不能组合成现实可用状态。
- [x] `npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 建议浏览器抽检

- `/network?lang=en`
- `/network?lang=zh-CN`
- `/services/transit`
- `/journey`

只确认内容、链接和依赖说明未回归；本批没有新流程可演示。

## 交接给第 02 批

交接内容必须明确列出：canonical ID 导出、truth descriptor 类型、validator 入口、测试命令。第 02 批只能基于这些契约建立状态机，不得再创建第二套 ID 或真实性枚举。

## 推荐提交边界

```text
chore(baseline): close v1 cleanup and knowledge baseline   # 若用户明确授权且尚未完成
feat(journey-domain): define stable ids truth axes and contracts
```

不要把两者合成一个提交。

## 完成记录（2026-08-13）

### 基线边界

- 启动 HEAD：`040e4aba72dc4752d25f886d7aecbeb6e54d42fa`。
- 启动时已有大规模、未提交的 V1 目录整理；本批没有回滚、覆盖或提交这些既有改动。
- 启动基线 `npm run verify` 与 `npm run knowledge:check` 均通过，静态构建为 53 页。
- 本批新增文件：`src/lib/domain/*`、`tests/unit/domain-contracts.test.ts`、`vitest.config.ts`。
- 本批增量修改：`package.json`、`package-lock.json`、`src/content/records.ts`、`src/content/journey.ts`、`src/content/services.ts`、`src/content/sections.ts`、`src/content/relations.ts`、`src/app/network/page.tsx`。

### 第 02 批可依赖的 canonical 入口

- 稳定 ID 与字面量集合：`src/lib/domain/ids.ts`。
- 双语基础类型与运行时投影：`src/lib/domain/localized.ts`。
- 正交真实性轴、四类 preset、主标签投影：`src/lib/domain/truth.ts`。
- 纯 contract validators：`src/lib/domain/validators.ts`。
- Service → Network 键控关系：`SERVICE_NETWORK_DEPENDENCIES`，位于 `src/content/relations.ts`。
- 非 watch 测试命令：`npm run test:unit:ci`；兼容计划写法：`npm run test:unit -- --run`。

第 02 批必须从上述入口导入 `ScenarioId`、`JourneyRouteId` 和 `JourneyStageId`，不得创建第二套 ID 或把 `ContentStatus` 当作 Journey 运行状态。

### 验证证据

- 14 个 domain contract tests 通过，覆盖重复/非法 ID、双语缺失、未知关系引用、错误 truth 组合与 Service 重排。
- `npm run typecheck` 通过。
- `npm run build` 通过并生成 53 个静态页面。
- 1440、1024、390 三种宽度下，对英文/中文 Network、Transit Service 与 Journey 共完成 12 次静态运行时抽检：目标文案存在，无横向溢出、无控制台错误。
- `npm run knowledge:check` 在 Atlas 与 Graphify 同步后通过。
- 未创建提交、未推送、未部署。
