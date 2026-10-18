---
batch: 8
storyId: S8
title: Continuity product interface refinement
executionFit: fits-one-run
relativeEffort: 1.1
status: completed
blockedBy: [S5, S6, S7]
demoBoundary: The full Continuity flow remains understandable and operable across 1440/1024/390, both languages, both themes, and full/reduced/static motion, with equivalent information and no visual-system rewrite.
---

# 第 08 批：产品界面、响应式与可访问性精修

## 本批结果

在不重做 AUREN 视觉系统的前提下，把第 05–07 批的功能界面提升为稳定产品体验。重点不是“更炫”，而是阶段、选择、交接、边界、结果和本地控制在所有状态下都清楚、可信、可操作。

## 前置条件

- 功能、状态、持久化、My AUREN 与 AI adapter 已通过各自验收。
- 开始前对 Home、Journey、Network、My AUREN 记录 1440/1024/390、双主题基线截图。
- 阅读 `design/visual-references/` 的 18 张当前参考图；只提取排版、留白、几何、文档感和色彩关系，不复制其他品牌资产或页面。

## 范围

### 必须完成

1. 完成 Journey Rail、Decision Row、Boundary Panel、Handover Ledger、Journey Brief、Resume Card、State Marker、Change Summary、Local Data Controls 的一致视觉语法。
2. 对所有 workflow 状态做布局和文案层级：loading、empty、draft、review、planned、active、completed、error、corrupt、unavailable、delete/clear confirm。
3. 完成 1440 / 1024 / 390 响应式，不隐藏主信息、不横向溢出、不依赖 hover。
4. 完成中英文排版，长英文和紧凑中文都不破坏 rail、ledger 和控制区。
5. 完成 Moon White / Orbital Night 对比度、边界、focus 和图像状态。
6. Full / Reduced / Static 信息等价；动效只表达状态变化与交接。
7. 完成键盘、语义结构、aria-live、错误关联、focus management 和无脚本只读体验。

### 明确不做

- 不改变 reducer、composer、storage、adapter 语义来迁就样式。
- 不全面拆分或重写 `globals.css`；只迁移本批实际触及的 Journey 样式。
- 不增加 3D、粒子、滚动劫持、大面积玻璃卡、霓虹渐变、假仪表和无意义 loading。
- 不新增产品页面、第二场景或后端。

## 设计原则

1. **Document first**：结果像公共基础设施 Brief 与责任记录，不像票证或消费订单。
2. **Causality visible**：用户能在一屏内看见“我选择了什么 → 改变了什么”。
3. **Boundary persistent**：模拟边界在关键决策处重复出现，但不靠大量 badge 制造噪音。
4. **Calm hierarchy**：使用现有低饱和、高留白、细线和工业几何；不提升曝光掩盖层级问题。
5. **Motion as meaning**：只有阶段推进、责任交接、结果生成使用动效；Reduced/Static 使用位置、编号和文字保持同义。

## 有序任务

1. **状态与视觉审计**：逐状态截图，建立问题清单，按信息缺失、操作阻塞、响应式、可访问性、纯装饰排序。
2. **统一 primitives**：收敛 spacing、type scale、state colors、borders、focus ring、disabled/error/success 语义；仍使用现有设计 token。
3. **精修 Journey flow**：rail、decision、review、ledger、brief 和返回修改在三视口保持因果顺序。
4. **精修 My AUREN 与 context**：Resume Card / Local Data Controls 不变成 dashboard；Network context 不伪装运营状态。
5. **完成主题和动效**：双主题对比度与图像、Full/Reduced/Static 逻辑、取消动画后的 focus 和内容位置。
6. **完成可访问性与 no-JS**：键盘全流程、焦点转移、aria-live、错误摘要、field description、静态说明。
7. **视觉与 DOM 回归**：代表性截图、横向溢出、控制台、失败图片、语言/主题/动效矩阵；只修本批发现的问题。

## 响应式重点

### 1440

- Rail 与当前内容可并列，但主阅读列不能过宽。
- Ledger 可展示 input / output / responsibility 三列，不做密集数据表。

### 1024

- 避免把桌面双列机械压缩；责任说明可转为分段结构。
- 触控目标、导航与 Journey 控制不互相遮挡。

### 390

- Rail 转为纵向或紧凑阶段摘要，当前阶段仍明确。
- Decision 选项、确认和返回修改单列排列。
- Ledger 按 handover 单元堆叠，不能横向滚动。
- Sticky 控件不得遮挡正文、浏览器地址栏或安全区。

## 可访问性重点

- 主阶段变化后焦点落到新状态标题，不跳回页面顶部或丢失。
- 错误与具体字段关联；不能只用颜色表达。
- `aria-live` 只播报关键状态，不重复整页内容。
- 删除/clear 确认使用可理解的范围和取消路径；Esc 行为一致。
- Reduced Motion 禁用大位移、parallax 和循环；Static 不执行 JS 动画但信息完整。
- no-JS 显示五阶段、真实性边界和交互不可用原因，不显示可操作假象。

## 验收矩阵

至少覆盖 12 组代表状态，而不是只截首页：

| 视口 | 语言 | 主题 | 动效 | 状态 |
| --- | --- | --- | --- | --- |
| 1440 | EN | White | Full | config / review / completed |
| 1440 | ZH | Night | Reduced | active / My AUREN |
| 1024 | EN | Night | Static | review / Network context |
| 1024 | ZH | White | Full | modify / completed |
| 390 | EN | White | Static | full flow / delete confirm |
| 390 | ZH | Night | Reduced | resume / export / corrupt reset |

每组检查：可见 H1、当前阶段、主动作、SIMULATED 边界、无 overflow、无坏图、无 console error、键盘路径。

## 验收

- [x] 用户不依赖颜色或动画也能判断当前阶段和下一步。
- [x] 用户能明确指出一个选择改变了哪个 handover / plan item。
- [x] 所有关键面都能判断这不是预订或现实服务。
- [x] 1440/1024/390 无横向溢出或遮挡，长文案不截断。
- [x] 双主题对比度和 focus 清晰，未通过提高整体曝光掩盖问题。
- [x] Full/Reduced/Static 的内容、顺序和操作能力等价。
- [x] 键盘可完成 Journey、resume、export、delete/clear。
- [x] no-JS 只读 fallback 完整且不呈现半工作表单。
- [x] `npm run test:unit`、`npm run typecheck`、`npm run build`、`npm run knowledge:check` 通过。

## 完成记录（2026-08-24）

- 审阅全部 18 张视觉参考，只采用公共文档层级、细线几何、方向关系、留白与低饱和色彩；未复制票证、身份、设施、运力或遥测表达。
- 统一 Journey / My AUREN / context primitives，补齐中英文 stage、step、artifact、responsibility label，长文案在三视口均不截断。
- 状态标题在每次合法推进后接收焦点；boundary 错误通过 `aria-invalid` / `aria-describedby` 关联字段；删除与清除 alertdialog 支持 Esc、Tab 循环和触发器焦点恢复。
- focus ring 提升为 2px，并对两主题验证正文与主要动作至少 4.5:1；Full 只使用 6px 状态进入位移，Reduced/Static 无动画且内容顺序、操作能力不变。
- no-JS 解除语言初始化遮罩，隐藏无法工作的本地交互 shell，同时显示五阶段、真实性边界和中英双语不可用原因。
- `output/continuity-final/` 生成 21 个代表状态截图/结构检查；自动矩阵覆盖 1440/1024/390、EN/ZH、两主题、Full/Reduced/Static、键盘全流程、resume/export/delete/clear、error/draft/planned/corrupt/unavailable/loading、无脚本、overflow、坏图与运行时错误。
- 78 项单元测试、TypeScript、53 页静态构建，以及 PLAN 04–07 四套浏览器回归均通过。

## 交接给第 09 批

冻结 UI 状态名、可访问名称、关键截图视图和 data-testid 策略。第 09 批只做硬化和发布阻塞修复，不再自由调整产品结构或进行视觉重做。

## 推荐提交边界

```text
style(journey): refine continuity interface states
```
