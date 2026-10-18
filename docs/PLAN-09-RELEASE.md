---
batch: 9
storyId: S9
title: System hardening, research gate, and Sites release
executionFit: fits-one-run
relativeEffort: 1.1
status: completed
blockedBy: [S1, S2, S3, S4, S5, S6, S7, S8]
demoBoundary: The release candidate passes unit, contract, E2E, full-route, static-package, privacy, and knowledge gates; research and production deployment are either completed with evidence or explicitly pending external authorization.
---

# 第 09 批：系统验收、研究门槛与发布

## 本批结果

把 Continuity 从“本机能演示”提升为可审计发布候选。此批不继续增加功能，专门封闭测试、真实性、隐私、静态导航、旧路由、内容一致性和 Sites 打包风险。

## 前置条件

- 第 01–08 批各自验收通过，UI 状态和领域接口已冻结。
- 当前 prompt 若未明确授权生产发布，本批只能完成 release candidate，不得自动部署。
- 生产发布必须使用已推送的完整 commit SHA 和现有 `.openai/hosting.json` 绑定项目。

## 范围

### 必须完成

1. 固化 unit / contract / E2E 命令并纳入统一 verification。
2. 覆盖完整 Journey、AI/手动同 schema、resume、reload、back/forward、language/theme、export/delete、corrupt storage。
3. 建立内容/契约 validators：stable ID、route、truth label、source/freshness、service/network relation、隐私 allow-list。
4. 回归全部现有公开路由、legacy redirects、图片、console、overflow、cold navigation。
5. 检查无脚本 fallback、Full/Reduced/Static、键盘与关键可访问性。
6. 验证 `dist/client`、`dist/server/index.js`、`dist/.openai/hosting.json = {}`。
7. 准备并执行或移交 5 人形成性测试；没有参与者时诚实标记 research gate pending。

### 明确不做

- 不新增第二场景、异常流程、分析 SDK、telemetry、后端或账户。
- 不因 E2E 难写而改变领域规则或退回 client-side `next/link` 导航。
- 不在没有明确授权和 pushed SHA 时部署。
- 不把自动测试通过等同于用户研究通过。

## 推荐测试结构

```text
tests/unit/
  domain-contracts.test.ts
  journey-reducer.test.ts
  journey-composer.test.ts
  journey-storage.test.ts
  intent-adapter.test.ts
tests/e2e/
  journey-manual.spec.ts
  journey-ai.spec.ts
  journey-continuity.spec.ts
  my-auren.spec.ts
  truth-privacy.spec.ts
  static-regression.spec.ts
playwright.config.ts
scripts/validate-continuity.mjs        # 仅在纯测试不足以覆盖内容 contract 时
```

## 有序任务

1. **建立 release baseline**：记录 commit、dirty state、Node/npm、route 数、现有测试；冻结待测版本，不混入新功能。
2. **补齐 contract/validator**：stable IDs、truth axes、内容来源、Network keys、route target、storage allow-list 与无敏感字段。
3. **补齐核心 E2E**：手动/AI、两 profile 差异、reload/resume、My AUREN、export/delete、corrupt/reset、back/forward。
4. **执行全站回归**：从 sitemap/生成结果发现路由，不硬编码旧计数；覆盖双语与代表视口、legacy redirects、cold native navigation。
5. **执行体验/隐私 gate**：双主题、三动效、键盘、no-JS、URL/storage/history/export 检查和模拟边界断言。
6. **构建发布候选与研究包**：完整 verify、Sites 三产物、形成性测试脚本与记录模板；修复只限 release blockers。
7. **作出诚实发布结论**：Engineering / Research / Release 三层分别标记；若授权且研究门槛满足，再按现有 Sites 流程保存版本和部署。

## 核心 E2E 场景

### E2E-01 手动完整 Journey

```text
manual start → minimal handoff → boundary confirm → review → complete → brief
```

断言 plan 结构、SIMULATED 边界和完成结果。

### E2E-02 选择因果性

分别生成 minimal 与 guided profile，断言 handover / service / step 的结构差异和 Change Summary，不使用截图文字差异代替领域断言。

### E2E-03 连续性

配置中 reload、完整导航至 Network、back/forward、切换语言与主题、关闭并重新打开页面；session ID、事件和当前阶段不变。

### E2E-04 AI 统一入口与隐私

输入包含可识别测试短语的 travel intent，进入同一 flow；随后检查 URL、history、localStorage、export 和页面日志均无原始短语。

### E2E-05 My AUREN 控制

active + completed 两条记录；resume、review、export、delete one、clear all、reload，验证底层存储与 UI 一致。

### E2E-06 损坏数据

注入 damaged / old / future schema，页面不崩溃，提供 safe reset，且不把损坏数据展示为真实 Journey。

### E2E-07 静态与无脚本

生产静态包下 cold open、native navigation、legacy redirect、禁用 JS；主内容可读、交互不可用提示明确、无 `_rsc` HTML 误投递。

## 全站回归规则

- 从 `src/app/sitemap.ts` 或生成的 sitemap 获取公开 URL；当前 `PLAN.md` 的 44 条是基线，不作为永远不变的硬编码常数。
- 每条公开路由至少检查 200、可见主标题、无横向溢出、无失败图片、无 page/console error。
- 对中英文都做公开路由加载；代表性核心页再覆盖双主题与三视口。
- 5 个 legacy redirect 必须保持目标内容与语言参数，不恢复已删除的旧页面实现。
- 至少做 20 次随机顺序 cold navigation，继续验证 `StaticLink` 与静态 worker。

## 形成性测试门槛

Agent 可以准备脚本、观察表和结果归纳，但不能虚构参与者。至少 5 名用户中至少 4 人必须能：

1. 正确回答这不是现实预订。
2. 指出自己的一个选择改变了什么。
3. 找到当前阶段和下一步。
4. 离开后从 My AUREN 恢复 Journey。

同时记录以下停止信号：

- 用户主要把结果称为票、订单或预订。
- 用户找不到选择与 handover 的因果关系。
- 用户误以为 My AUREN 是云账户。
- 用户无法解释 Network context 与现实运营状态的区别。

若没有真实参与者或结果未达标，`Research complete = false`，不得写“假设已验证”。

## 发布验收

### Engineering complete

- [x] 全部 unit / contract / E2E 通过。
- [x] `npm run verify` 与 `npm run knowledge:check` 通过。
- [x] 全公开路由、legacy、cold navigation、静态/no-JS 通过。
- [x] 1440/1024/390、双语、双主题、Full/Reduced/Static 核心矩阵通过。
- [x] URL、storage、history、export 无原始 AI 输入和敏感字段。
- [x] `dist/client`、`dist/server/index.js`、`dist/.openai/hosting.json = {}` 完整。

### Research complete

- [ ] 5 名真实用户完成测试，至少 4 名达到四项理解标准。
- [ ] 反例、困惑和停止信号被保留，而非只记录成功。

### Release complete

- [x] 工作树和目标提交范围清楚。
- [ ] 使用已推送的完整 SHA 保存 Sites version。
- [ ] 复用现有 AUREN Foundation Demo，不创建新 Sites 项目。
- [ ] 用户明确授权生产部署。
- [ ] 部署状态成功，生产 URL 做 cold smoke test。

## 完成记录（2026-08-24）

- Engineering complete：`npm run verify` 一次通过 Atlas、TypeScript、78 项 unit/contract、53 页静态构建、Continuity validator、9 项 Playwright E2E 和 knowledge check。
- 全站回归从生成 sitemap 发现 44 条公开路由，完成中英文 88 次加载、5 条 legacy × 2 语言、20 次确定性乱序 cold navigation，并验证 Sites worker 的 clean HTML 与 `_rsc` 文本响应。
- 21 个代表状态覆盖 1440/1024/390、EN/ZH、Moon White/Orbital Night、Full/Reduced/Static、键盘、对比度、no-JS、overflow、图片和运行时错误；隐私测试确认 URL、history、storage、export 不含原始 AI 输入或敏感字段。
- `dist/client`、`dist/server/index.js` 与精确的 `dist/.openai/hosting.json = {}` 已由 validator 和 worker 测试共同验证。
- 形成性研究包已完整移交，但真实参与者仍为 0/5，所以 Research 保持 pending；没有虚构参与者或理解结果。
- 当前候选工作树范围已记录，但用户未授权 commit、push、Sites version 或生产部署；candidate SHA 为空，Release 保持 pending，未把基线 SHA 冒充候选 SHA。

## 阻塞处理

- 自动测试失败：修复本批回归，不降低断言。
- 用户研究缺失：交付 Engineering complete，Research pending。
- 未获部署授权：交付 release candidate，Release pending。
- Sites 保存/部署失败：保留准确版本、SHA、错误和未完成状态，不声称发布成功。

## 推荐提交边界

```text
test(journey): harden continuity truth and static release
```

发布动作不应制造额外功能提交；如有 release blocker 修复，使用独立、可审查的小提交。
