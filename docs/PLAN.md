# AUREN Next Major Version Proposal

## 1. Executive Decision

推荐版本：

**AUREN Lunar System 2.0 — Continuity**

一句话目标：

> AUREN 2.0 的目标不是增加更多页面，而是把一个用户意图转化为可操作、可完成、可恢复，并且始终明确为模拟的连续地月服务旅程。

这是一次明确的能力跨越：

```text
L1 — Interactive Presentation
↓
L2 — Simulated Product Workflow
+
支撑连续性所必需的 L3-lite — Local Persistent State
```

它不是账户版本、后端版本或 LLM 版本。

完成后，AUREN 将第一次拥有：

```text
Intent
→ Configuration
→ State transition
→ Service handover
→ Result
→ Resume / Next action
```

而不再只是多个设计精良页面之间的导航。

---

## 2. Current Baseline

### AUREN 现在是什么

AUREN 当前是一套高完成度、双语、响应式的地月公共基础设施概念与知识体验。

它已经能：

- 可信地解释 AUREN 的长期方向。
- 区分历史档案、当前任务和未来服务概念。
- 建立 Moon White / Orbital Night 的稳定品牌语言。
- 让用户探索地月系统、服务和基础设施关系。
- 根据意图推荐一条浏览路线。
- 在静态 Sites 架构下稳定运行。

它还不能：

- 接受目标并生成业务状态。
- 让服务产生可辨认的输出。
- 在 Journey、Services、Network 和 My AUREN 间传递上下文。
- 让用户完成或恢复一次旅程。
- 提供任何现实运输、身份、居住或物流能力。

### 已实现、部分实现、概念化与缺失

| 分类        | 当前事实                                                     |
| ----------- | ------------------------------------------------------------ |
| Implemented | Home、Explore、Company、Journal；44 个公开 sitemap 路由；5 个 legacy redirect；双语 URL、主题、响应式、动效与 Reduced Motion；Explore 记录和来源；静态 Sites 打包；Atlas 与 Graphify |
| Partial     | AI Router、RouteGuide、Journey 五阶段模型、内容状态体系、Services/Network 关系、静态 fallback |
| Conceptual  | Transit、Identity、Habitat、Logistics、Network 节点、My AUREN、未来地月服务体系 |
| Missing     | JourneySession、状态转换、服务组合、业务结果、跨页恢复、My AUREN 状态中心、工作流测试、正交真实性模型 |

### 能力层级

| 模块                         |           当前层级 | 实际能力                                     |
| ---------------------------- | -----------------: | -------------------------------------------- |
| Explore / Records / Missions |              L0–L1 | 可交互浏览的有来源内容                       |
| Language / Theme / Motion    | L1；偏好为 L3-lite | UI 偏好持久化，不是产品状态                  |
| AI Router                    |                 L1 | 关键词 intent matcher + navigation assistant |
| Services                     |              L0–L1 | 服务说明和静态 blueprint                     |
| Network                      |              L0–L1 | 概念关系图与节点说明                         |
| Journey                      |              L0–L1 | 五阶段静态说明                               |
| My AUREN                     |                 L0 | 明确保留的未来边界页                         |
| L4 / L5                      |             未实现 | 没有动态智能系统或现实外部集成               |

源码证据非常明确：

- Canonical Journey 只有阶段、标题和摘要：[journey.ts](D:/Desktop/AUREN/src/content/journey.ts:3)。
- Journey 页面声明“不是预订流程”，只渲染五段说明：[journey/page.tsx](D:/Desktop/AUREN/src/app/journey/page.tsx:13)。
- Service 模型只有 need、静态 stages、boundary 和 next：[service-pages.ts](D:/Desktop/AUREN/src/content/services.ts:3)。
- My AUREN 明确“不创建账户、不处理个人数据”：[my-auren/page.tsx](D:/Desktop/AUREN/src/app/my-auren/page.tsx:10)。
- 静态托管采用完整页面导航：[static-link.tsx](D:/Desktop/AUREN/src/components/ui/static-link.tsx:11)。

### 实际运行验证

本轮在当前工作树上完成了真实浏览器和生产构建检查：

- 44 个公开路由分别以中英文加载，共 88 次页面检查。
- 检查全部公开入口和 5 个 legacy redirect。
- 代表性覆盖 1440、1024、390 像素。
- 覆盖中英文、Moon White、Orbital Night、Full Motion、Reduced Motion。
- 32 组代表性页面状态均无横向溢出、图片失败、控制台错误或隐藏主内容。
- AI 实测能生成 cargo 等固定路线，但只把 `lang / intent / route` 写入 URL。
- `route` 参数没有消费者；刷新后恢复的只是 intent，不是 Journey。
- My AUREN 没有 session、动作或结果；本地存储只有语言和主题偏好。
- 无脚本静态 fallback 可读，但目前退回中文和 Moon White，不能提供交互式 Journey。
- `npm run verify` 通过，生成 53 个静态页面。
- `dist/client`、`dist/server/index.js`、`dist/.openai/hosting.json = {}` 完整。
- Graphify 为 380 nodes / 864 edges / 28 communities，无 import cycle；Atlas 已重新同步到相同计数。

当前任务内容的官方来源抽检仍然成立：NASA 将 LRO 标记为 Active Mission；CNSA 在 2026 年 7 月 13 日确认嫦娥七号火箭与探测器进入文昌发射准备；ESA 在 2026 年 3 月确认 LUMIO 进入 Phase C，并将 2028 描述为潜在发射时间。[NASA LRO](https://science.nasa.gov/mission/lro/)、[CNSA 嫦娥七号](https://www.cnsa.gov.cn/n6758823/n6758838/c10762022/content.html)、[ESA LUMIO](https://www.esa.int/Enabling_Support/Space_Engineering_Technology/Shaping_the_Future/A_leap_forward_for_Lumio_Phase_C_officially_launched)

---

## 3. What Changed Since the Original Plan

Foundation / Lunar System 1.0 的主要目标已经完成：

- 品牌和视觉语言已经稳定。
- 页面与内容栏目已经形成。
- 双语、主题、响应式、动效和静态部署已落地。
- Explore、Services、Network、Journey、My AUREN 已经占据清晰位置。
- 最近的 Git 决策主动移除了跨栏目循环 CTA，并强化“pre-journey”边界。
- 已删除的旧 design standards 不再是需求来源，不应恢复。

旧 Plan 主要解决的是：

```text
AUREN 如何被看见
AUREN 如何被理解
地月系统如何被组织和表达
```

下一阶段需要解决的是：

```text
用户在 AUREN 中能做什么
动作如何改变状态
服务如何交接
结果如何保存和继续
```

继续扩充旧 Plan 只会增加内容密度，不会带来产品代际变化。

---

## 4. Current Product Bottleneck

### 1. 没有因果状态

Explore、Services、Network、Journey、My AUREN 存在信息关系，但没有业务关系。

用户的选择不会改变：

- 后续服务组合。
- 当前阶段。
- 责任交接。
- Journey 结果。
- My AUREN 状态。

当前真实体验仍然是：

```text
浏览多个设计精良的页面
```

### 2. 表达能力高于实际能力

`Book Transit`、`Start journey`、`View result`、`SIMULATED SERVICE` 会让用户期待动作和结果，但目前落点仍是说明页面。

尤其是 Transit 被标记为 SIMULATED，而实际能力仍为静态展示。标签越接近产品，真实性要求越高。

### 3. 没有连续性

完整页面导航是 Sites 可靠性边界，React Context 无法跨刷新成为真实来源。

现在只有语言、主题和部分 URL intent 能恢复。Journey、服务选择和结果全部消失。

---

## 5. Candidate Futures

### A. Continuity Journey

把一条地月 Journey 做成确定性、可恢复的模拟产品流程。

新能力：用户选择、状态转换、服务交接、结果、My AUREN 恢复。

### B. Personal AUREN First

先把 My AUREN 建成账户式个人空间、历史和偏好中心。

问题：当前没有值得保存的业务行为。先建个人中心会得到一个内容稀薄的 dashboard，并过早制造账户预期。

### C. Contextual AI Operating Layer

把 AI 从关键词路由升级为上下文代理和服务编排入口。

问题：当前没有稳定的 commands、state 或 service result。AI 只能用更自然的语言包装同一组静态链接。

### D. Living Lunar Knowledge System

优先建设动态任务、来源追踪、内容更新和知识系统。

优势：真实信息价值直接、可信。

问题：会把 AUREN 推向月球任务追踪产品，不能解决 Services、Journey 和 My AUREN 的结构性脱节。

### E. Multi-world Architecture

从 Lunar System 抽象为 Mars、Orbital、Earth–Moon 等通用多世界平台。

问题：当前只有 Lunar System 被真正验证。现在抽象会把未知业务固化为高成本架构。

Network Handover Lab 是有价值的方向，但它依赖 Journey event 和 handover 模型，因此更适合作为 Continuity 之后的版本，而不是独立先行。

---

## 6. Decision Matrix

`VH / H / M / L` 分别表示很高、高、中、低。复杂度和风险越低越好；不进行简单平均。

| 方向                        |  Vision | User Value | Coherence | Differentiation | Cognitive Gain | Foundation | Complexity |   Risk | Reversible |   Demo | Optionality |
| --------------------------- | ------: | ---------: | --------: | --------------: | -------------: | ---------: | ---------: | -----: | ---------: | -----: | ----------: |
| A. Continuity Journey       |      VH |          H |    **VH** |               H |         **VH** |     **VH** |        M–H |    M–H |          H | **VH** |      **VH** |
| B. Personal AUREN First     |       H |          M |         M |               M |              M |          H |          M |      H |          H |      M |           H |
| C. Contextual AI First      |      VH |          M |        H* |               H |              M |          M |         VH | **VH** |          M |     VH |           H |
| D. Living Lunar Knowledge   |       M |          H |       L–M |               M |              H |          H |          H |      H |          M |      M |           H |
| E. Multi-world Architecture | VH 叙事 |          L |         L |               M |              L |          L |         VH | **VH** |          L | H 表面 |      L 实际 |

真正决定版本选择的不是总分，而是四个硬门槛：

1. 是否产生用户动作、状态变化和可辨认结果。
2. 是否把现有模块连接为一个系统。
3. 是否在真实性边界内成立。
4. 是否适配静态架构、可小范围验证并容易撤回。

依赖关系也很明确：

- Personal AUREN 依赖先有 Journey state。
- Contextual AI 依赖先有可执行 domain commands。
- Network simulation 依赖 Journey events 和 handoffs。
- Multi-world 依赖至少一个完整世界模型已经被产品验证。

只有 Continuity 同时满足硬门槛，并为其他方向建立基础。

---

## 7. Recommended Version

### AUREN Lunar System 2.0 — Continuity

核心命题：

> 让用户在不产生任何现实交易或身份后果的前提下，操作并理解一次跨服务的地月公共基础设施旅程。

为什么现在：

- 信息架构和视觉基础已经稳定。
- Journey、Services、Network、My AUREN 已经有可连接的语义位置。
- 当前最大缺口不是内容，而是动作、状态与交接。
- 静态前端足以验证核心假设。
- 这一基础未来可以继续支持 My AUREN、Network Lab 和 AI，不会成为一次性实现。

为什么不是其他方向：

- 先做账户，会保存一个空壳。
- 先做 AI，会让语言能力掩盖产品能力缺失。
- 先做动态知识，会改变 AUREN 的产品主轴。
- 先做多世界，会在证据不足时固化抽象。

成功后的本质变化：

```text
AUREN 1.0：展示一种未来系统
AUREN 2.0：让用户在可信边界内操作一次未来系统
```

---

## 8. Product Thesis

要验证的最大假设：

> 用户会把“具有因果选择、状态接力、责任交接和清晰结果的模拟公共服务”视为理解跨世界系统的新能力，而不是虚构的旅行交易。

最强反论证：

> 没有真实班次、资格、交易和外部结果的 Journey，可能只是一个包装精美的假预订向导；保存虚构进度甚至可能比当前诚实的概念网站更弱。

因此，这个方向有一个明确的停止条件：

- 如果实现只是下一步按钮、进度条和漂亮票证，应取消。
- 如果用户选择不会改变服务组合、交接或结果，应取消。
- 如果测试用户不能立即判断它不是现实预订，应取消。
- 如果结果无法提升用户对地月系统的理解，应转向 Living Lunar Knowledge。

---

## 9. User Experience

### 当前体验

```text
发现 AUREN
→ 理解概念
→ 输入意图
→ 得到固定浏览路线
→ 阅读 Service / Network / Journey
→ 页面之间没有状态
→ My AUREN 为空
```

### 2.0 目标体验

```text
发现 AUREN
→ 表达目标或手动选择 Journey
→ 配置一个非敏感模拟场景
→ 确认准备与授权边界
→ 选择概念 Transit profile
→ 看到责任和服务交接
→ 完成模拟阶段
→ 获得 Journey Brief / Handover Record
→ 在 My AUREN 继续、复核、导出或删除
```

首个完整场景建议：

**First Lunar Visit Orientation / 首次月球访问推演**

用户只提供非敏感的概念参数，例如：

- 访问目的类别。
- 短期或轮换式停留区间。
- 更少交接或更充分导向的优先级。
- 最小信息披露偏好。

选择必须改变后续结果。例如：

- “更少交接”生成较短的责任链和更集中的抵达说明。
- “更充分导向”增加概念交接点、解释和本地准备步骤。

这些是模拟 profile，不是现实路线、班次或可用性。

### 产品界面语言

现有视觉系统足以扩展，但必须沿着“公共基础设施文档”而不是“SaaS dashboard”发展。

新增 primitives：

- Journey Rail：阶段和当前状态。
- Decision Row：少量高意义选择。
- Boundary Panel：模拟与现实边界。
- Handover Ledger：输入、输出和责任变化。
- Journey Brief：结果文档，而不是假票证。
- Resume Card：本设备 Journey 恢复入口。
- State Marker：阶段、确定性和体验状态。
- Change Summary：说明某个选择改变了什么。

动效只表达状态变化和交接；Reduced Motion 与 Static 模式必须保留同等信息。

---

## 10. Scope

### MUST

- 一条从 intent 到结果的完整模拟 Journey。
- AI 与非 AI 两个入口进入同一个 domain flow。
- 确定性 JourneySession、Plan、Step、Event 和 transition reducer。
- 至少一个用户选择真实改变服务组合、交接或结果。
- 本设备、版本化、可迁移、可清除的 Journey persistence。
- My AUREN 成为继续、复核、导出和删除 Journey 的状态中心。
- 正交真实性体系，并在所有关键页面持续展示 SIMULATED 边界。
- Reducer、storage、route、truth contract 和 E2E 测试。

### SHOULD

- Journey Brief 的打印或非敏感导出。
- 来源字段、内容 freshness 和状态一致性 validator。
- 一个可比较的第二分支，而不是第二套完整业务。
- Network 对当前 Journey handoff 的上下文解释。
- 无脚本时清晰的只读 Journey 说明和交互不可用提示。

### COULD

- Cargo Journey 作为第二场景。
- Handover replay 或异常分支。
- 用户主动导出的本地 JSON。
- 更详细的 Journey 结果比较。

### NOT NOW

- 真实后端、数据库、登录和跨设备同步。
- 真实身份、证件、健康信息或权限核验。
- 支付、价格、座位、班次、资格或预订。
- LLM、Agent backend 或自由生成的服务计划。
- 自动外部数据抓取。
- 现实遥测、运营控制台或告警。
- 未确认机构合作或设施状态。
- Multi-world 通用平台。
- 四项服务同时做成完整业务系统。
- 全站 CSS 重写、3D 重设计、游戏 HUD 或 SaaS dashboard。

---

## 11. Epics

### Epic 1 — Stable Domain & Truth Contract

- **Why：** 当前 `ContentStatus` 混合了生命周期、确定性和体验类型；服务关系也缺少共享稳定 ID。
- **User outcome：** 用户能清楚判断什么是真实记录、当前任务、计划、概念和模拟。
- **System outcome：** 建立稳定的 `JourneyStageId`、`ServiceId`、`NetworkNodeId`、truth axes 和 route IDs。
- **Main surfaces：** content、journey、service、network、i18n、validators。
- **Dependencies：** 无。
- **Acceptance：** 运行态状态不再复用内容真实性状态；中英文标签有 contract test；Network 关系不再按数组下标对齐。

### Epic 2 — Journey Core

- **Why：** 当前只有五段文案，没有状态或转换。
- **User outcome：** 每次动作都能看到当前阶段、发生了什么和下一步。
- **System outcome：** `JourneySession / JourneyPlan / JourneyStep / JourneyEvent` 与纯 transition reducer。
- **Main surfaces：** 新 journey domain 模块、canonical stages、unit tests。
- **Dependencies：** Epic 1。
- **Acceptance：** 合法转换确定、非法转换被拒绝；同一事件序列始终产生相同结果。

### Epic 3 — Deterministic Service Composition

- **Why：** 当前服务只是静态说明，彼此没有上下文。
- **User outcome：** 用户选择会改变准备、Transit profile、handoff 或结果。
- **System outcome：** 纯函数 scenario composer、service requirements、handover events 和 result generator。
- **Main surfaces：** Journey、Identity、Transit、Network relations、simulation definitions。
- **Dependencies：** Epic 1–2。
- **Acceptance：** 至少两种选择产生可解释、可测试且不同的计划；没有随机或生成式事实。

### Epic 4 — First Scenario Vertical Slice

- **Why：** 必须尽早验证整个版本假设，而不是先铺开十个页面。
- **User outcome：** 用户可以完成一次配置并获得 Journey Brief。
- **System outcome：** 第一条入口到结果的完整链路。
- **Main surfaces：** Home、Journey、Transit、Journey Brief。
- **Dependencies：** Epic 1–3。
- **Acceptance：** AI 与手动入口均可完成；选择产生差异；结果不是静态 CTA。

### Epic 5 — Continuity & My AUREN

- **Why：** Sites 使用完整页面导航，内存状态不能支撑连续 Journey。
- **User outcome：** 刷新、离开、返回后仍可继续，并能完全删除。
- **System outcome：** versioned local store、migration、reset、export、My AUREN session projection。
- **Main surfaces：** storage adapter、Journey、My AUREN、language/theme transitions。
- **Dependencies：** Epic 2、4。
- **Acceptance：** reload、back/forward、语言切换和完整页面导航不丢失状态；损坏数据安全降级。

### Epic 6 — Unified Entry & Product UI

- **Why：** AI 入口、RouteGuide 和页面表达目前互相独立。
- **User outcome：** 用户可以选择自然语言入口，也可以完全不使用 AI。
- **System outcome：** intent-to-command adapter、产品 flow primitives、清晰的责任和变化表达。
- **Main surfaces：** AIRouter、RouteGuide、Journey UI、CSS Modules、shared controls。
- **Dependencies：** Epic 2–5。
- **Acceptance：** AI 只预填或选择确定性 command；不保存原始输入；没有 AI 仍能完成全部流程。

### Epic 7 — Trust, Testing & Release

- **Why：** 当前有 Playwright 依赖但没有正式 E2E 套件；模拟能力越强，真实性和回归风险越高。
- **User outcome：** 各设备、语言、主题和动效状态下都能理解并完成流程。
- **System outcome：** contract tests、E2E、content validators、static package checks、Atlas/Graphify gate。
- **Main surfaces：** tests、build scripts、content model、Sites package、Project Atlas。
- **Dependencies：** 全部 Epic。
- **Acceptance：** 完成本提案第 16 节全部验收项。

---

## 12. First Vertical Slice

首个 10–20% vertical slice：

```text
Entry
Home AI travel intent
或 /journey 手动入口

→ User action
选择 “First Lunar Visit”
选择停留区间和 handoff 优先级
确认只使用非敏感模拟信息

→ State transition
JourneySession v1
draft → configured → ready_for_review → planned

→ Service
Identity readiness declaration
→ Transit profile selection
→ 概念 responsibility handoff

→ Result
五阶段 Journey Brief
+ 选择造成的变化
+ 未解决事项
+ 明确 SIMULATED 边界

→ Next action
保存至本设备 My AUREN
→ 继续 readiness
→ 返回修改
→ 导出
→ 删除
```

为什么先做它：

- 足够小，不需要真实后端。
- 同时验证 domain、state、composition、persistence、AI adapter 和结果界面。
- 可以独立演示。
- 不依赖真实运营数据。
- 后续 Identity、Transit、Habitat、Logistics 都可以沿同一事件模型扩展。

---

## 13. Architecture Changes

### 技术判断

| 能力                    | 结论          | 原因                                                         |
| ----------------------- | ------------- | ------------------------------------------------------------ |
| Domain model            | NEEDED NOW    | 没有共享 ID、commands、events 和正交 truth model 就无法形成 Journey |
| Journey/session state   | NEEDED NOW    | 版本核心能力                                                 |
| State persistence       | NEEDED NOW    | 仅本机、版本化、无敏感信息                                   |
| Route architecture      | NEEDED NOW    | 只增加 stable IDs、builders 和 contract；不重写 App Router   |
| Service orchestration   | NEEDED NOW    | 用户选择必须改变服务组合和结果                               |
| User context            | NEEDED NOW    | 仅保存 scenario 和非敏感偏好                                 |
| Simulation layer        | NEEDED NOW    | 将概念说明转成确定性行为                                     |
| Testing infrastructure  | NEEDED NOW    | reducer、migration 和跨刷新行为无法只靠 build 验证           |
| Data source abstraction | DEFER         | 当前本地内容足够；先验证产品价值                             |
| External data ingestion | DEFER         | 需要来源、freshness 和运营责任后再引入                       |
| Database                | DEFER         | 只有跨设备、真实账户价值被验证后才需要                       |
| Authentication          | DEFER         | 当前不应创建账户或真实身份容器                               |
| LLM                     | DEFER         | 先建立可执行 commands 和稳定结果                             |
| Telemetry               | DEFER         | 先用小规模可用性研究；之后再判断同意式分析                   |
| API layer               | NOT JUSTIFIED | 本版本没有服务端业务                                         |
| Server Actions          | NOT JUSTIFIED | 与静态 export 和本版本目标冲突                               |
| AI backend              | NOT JUSTIFIED | 只会增加生成风险和架构成本                                   |
| Agent system            | NOT JUSTIFIED | 当前没有现实工具、权限或外部动作可供代理执行                 |

### 后端结论

**下一版本还没有到引入真正后端的时间。**

最小正确架构是：

```text
Static Routes
+
Deterministic Domain Engine
+
Versioned Local Store
+
User-controlled Reset / Export
```

具体边界：

- Persistence：本地实现；远端同步 DEFER。
- Auth：DEFER。
- Database：DEFER。
- API / Server Actions：NOT JUSTIFIED。
- AI backend：NOT JUSTIFIED。
- External ingestion：DEFER。
- 真实服务集成：NOT JUSTIFIED。

当前配置明确使用 `output: "export"`：[next.config.ts](D:/Desktop/AUREN/next.config.ts:4)。因此不应设计未知的 `/journey/[sessionId]` 路径，也不应让 URL 携带原始输入或个人信息。

---

## 14. Route / Component / Data Impact

### Routes

保持：

- `/`
- `/journey`
- `/my-auren`
- `/services/*`
- `/network/*`

不新增运行时 session 路由。

URL 最多保存可分享、非敏感的 `scenario / template / intent` ID。真正的 session、events 和 completed steps 由本地 store 恢复。

### Domain 与数据

建议新增小型模块边界：

```text
src/lib/domain/
  localized.ts
  truth.ts
  ids.ts

src/lib/journey/
  model.ts
  reducer.ts
  scenarios.ts
  composer.ts
  storage.ts
  validators.ts
```

数据规则：

- Session 只保存 stable IDs，不保存翻译字符串。
- UI 在运行时本地化。
- 不持久化 AI 原始文本。
- 不保存身份、健康、支付或现实资格信息。
- Storage 带 `schemaVersion`、migration 和 reset。
- Network dependencies 改为 keyed relations。

当前 Network 用数组下标把依赖与 `servicePages` 对齐，服务重排会静默配错：[network/page.tsx](D:/Desktop/AUREN/src/app/network/page.tsx:34)、[network/page.tsx](D:/Desktop/AUREN/src/app/network/page.tsx:137)。这是下一版前应修复的实际约束。

### Components

保留并复用：

- `StaticLink`
- `PageHeader`
- `ConceptBadge`
- `AssetImage`
- Theme / language / motion providers
- EditorialDetail 和 ServiceDetail 静态内容模板

不要把工作流硬塞进现有 ServiceDetail。

新增 scoped product-flow components：

- JourneyRail
- JourneyDecision
- ServiceHandover
- ResponsibilitySummary
- SimulationBoundary
- JourneyBrief
- ResumeJourney
- LocalDataControls

### AI Router

当前 AIRouter 将分类、420ms 模拟、URL、导航和 UI 混在一个组件中：[AIRouter.tsx](D:/Desktop/AUREN/src/components/ai/AIRouter.tsx:24)。

下一版应拆成：

```text
Intent classifier
→ Intent-to-command adapter
→ Journey plan creation
→ UI projection
```

仍然保留确定性分类器。AI 是入口，不是状态真相来源。

### Truth model

当前 `ContentStatus` 把生命周期、确定性和体验类型混为一轴：[content.ts](D:/Desktop/AUREN/src/content/records.ts:3)。

用户界面继续使用六个主要表达：

| 显示状态        | 含义                                     |
| --------------- | ---------------------------------------- |
| FACT            | 有来源、可追溯的事实陈述                 |
| CURRENT MISSION | 当前任务记录，带 updatedAt 与 confidence |
| PLANNED         | 官方计划，但不保证发生                   |
| PROPOSED        | 有明确提出者的建议或未来方案             |
| CONCEPTUAL      | AUREN 的系统或服务概念                   |
| SIMULATED       | 可操作但不产生现实效果的体验             |

内部存储改为正交轴：

```text
Provenance
Lifecycle
Certainty
Experience
Operational status
```

例如：

```text
Official source
+ Planned
+ Confirmed as a plan
+ Informational

AUREN proposal
+ Proposed
+ Conceptual
+ Simulated experience
+ Non-operational
```

Source 模型后续应补充 publisher、publishedAt、accessedAt、claim mapping；未来概念补充 owner、version 和 reviewedAt。

### 稳定抽象与可继续存在的技术债

Graphify 的高连接节点 `useLang`、`t`、`localize`、`StaticLink` 多数是健康的横切 seam，不应因 degree 高而拆分。[GRAPH_REPORT.md](D:/Desktop/AUREN/graphify-out/GRAPH_REPORT.md:1)

可继续存在：

- 当前 App Router 路由结构。
- 原生 StaticLink。
- 多种现有静态详情模板。
- 旧页面仍使用 globals.css。

应局部处理：

- 新 Journey UI 使用 CSS Modules。
- 不全面拆分 2743 行的 [globals.css](D:/Desktop/AUREN/src/app/globals.css)。
- 将共享的 LocalizedText / truth vocabulary 从内容记录模块中提取。
- 修正 Atlas update 先于 Graphify update 导致的快照计数滞后；本轮已通过最后补跑 Atlas update 使其重新一致。

---

## 15. Development Order

### Phase 0 — Baseline and Contract

- 独立收口当前未提交的 design cleanup 与 Atlas/Graphify 工作。
- 修正 knowledge update/check 的计数同步门槛。
- 锁定第一个 scenario、真实性边界和 stable IDs。
- 不做 UI。

### Phase 1 — Domain Engine

- Truth axes。
- JourneySession / Plan / Event。
- Reducer。
- Scenario composer。
- Storage schema。
- Contract tests。

### Phase 2 — First Vertical Slice

- 手动入口。
- AI intent adapter。
- 最小配置。
- Identity readiness。
- Transit profile。
- Journey Brief。
- 最小 My AUREN resume。

### Phase 3 — Full Continuity

- 扩展 prepare / depart / transit / arrive / live。
- Handover ledger。
- 修改、继续、完成、归档、删除。
- Back/forward、reload、migration。

### Phase 4 — Product Interface Refinement

- Journey Rail。
- Decision、handover、result primitives。
- 中英文、主题、响应式、动效。
- 真实性和本地存储说明。
- 只在触及区域使用 scoped CSS。

### Phase 5 — Verification and Release

- Unit / contract / E2E。
- 内容 validator。
- 44 个现有公开路由回归。
- 静态 package 和 cold navigation。
- Atlas / Graphify 同步。
- Sites 发布验证。

---

## 16. Acceptance Criteria

### 产品能力

- AI 和非 AI 入口生成同一 JourneySession schema。
- 用户至少进行一次有后果的选择和一次明确确认。
- 至少一个选择改变后续 handoff、服务组合或 Journey Brief。
- 一条场景可以从入口走到明确结果。
- My AUREN 能继续、复核、导出和删除本设备 Journey。
- 用户完成后得到 Journey Brief / Handover Record，而不是只有跳转链接。

### 连续性

- 刷新后恢复相同 session。
- 完整页面导航后恢复相同 session。
- Back/forward 不破坏状态。
- 语言和主题切换不重建业务状态。
- 损坏或旧版本 storage 能安全迁移或重置。
- 清除操作可见、可理解且确实删除本地 Journey 数据。

### 真实性与隐私

- 每个关键面持续显示 SIMULATED。
- 用户能随时查看“这是什么 / 不是什么”。
- 不显示现实价格、班次、座位、资格、运营方、运力或安全保证。
- 不保存 AI 原始输入。
- 不保存真实身份、健康、支付或证件数据。
- URL 不包含自由文本或敏感信息。
- FACT / CURRENT MISSION / PLANNED / PROPOSED / CONCEPTUAL / SIMULATED 语义一致。

### 工程质量

- Reducer 和 composer 为纯函数并有 contract tests。
- Storage migration、invalid storage、reset 有测试。
- Stable route、stage、service 和 network IDs 有一致性测试。
- AI classifier 与 Journey engine 解耦。
- Native StaticLink 行为保持。
- `npm run verify` 和 `npm run knowledge:check` 通过。
- 生产构建继续生成完整静态页面。
- Sites 包继续包含三个必要产物。

### 体验质量

- 1440、1024、390 像素可完整完成流程。
- 中英文、Moon White、Orbital Night 均可完成。
- Full、Reduced、Static 状态信息等价。
- 键盘可达、焦点清晰、无横向溢出。
- 无控制台错误、失败图片或隐藏内容。
- 无脚本模式提供可读说明，而不是半工作的表单。

### 假设验证

至少进行 5 名用户的形成性测试，其中至少 4 人能够：

- 正确回答这不是现实预订。
- 指出自己的一个选择改变了什么。
- 找到当前阶段和下一步。
- 离开后从 My AUREN 恢复 Journey。

如果用户只能记住“像一张漂亮票证”，版本假设未通过。

---

## 17. Risks

| 风险                    | 早期信号                   | 缓解                                                       |
| ----------------------- | -------------------------- | ---------------------------------------------------------- |
| 变成假预订向导          | 用户询问价格、班次或座位   | 使用 Journey Brief 而非 ticket；持续展示模拟边界           |
| 选择没有真实意义        | 不同路径只改文案           | Composer contract 强制产生计划或 handoff 差异              |
| 状态机过度设计          | 大量抽象先于第一场景       | 只为首个 scenario 建模；第二用例出现后再泛化               |
| My AUREN 产生账户错觉   | 用户寻找登录、云同步       | 明确“仅本设备”；只提供继续、复核、导出、删除               |
| 本地数据损坏或隐私风险  | 无法恢复、意外保存自由文本 | Versioned schema、allow-list、migration、reset、无原始输入 |
| StaticLink 导致状态断裂 | 页面刷新后阶段回退         | Local store 是真相来源；Provider 只做投影缓存              |
| AI 过度承诺             | 语言输出超出确定性模型     | AI 只选择 command，不生成事实、路线或保证                  |
| 真实性标签越来越复杂    | 用户看不懂多个 badge       | UI 只显示一个主状态，必要信息在详情展开                    |
| 视觉变成 SaaS/HUD       | 卡片、指标和假遥测增多     | 使用文档、wayfinding 和 responsibility ledger 语言         |
| 内容过期                | 当前任务状态与来源日期失配 | freshness、source 和 status validators                     |

---

## 18. What We Deliberately Do Not Build

本版本明确不建设：

- 真实预订、支付、票价、可用性或运输运营。
- 真实账户、登录、身份验证或权限凭证。
- 健康、医疗、紧急救援或个人证件处理。
- 后端 API、Server Actions、数据库。
- 跨设备同步。
- LLM、Agent system 或生成式 Journey。
- 实时任务抓取和自动外部数据接入。
- 未经证实的机构、设施、运力或合作。
- 完整 Transit、Identity、Habitat、Logistics 四套业务。
- Mars 或通用 multi-world 产品。
- 运营控制台、假遥测、游戏化 HUD。
- 全站设计重写或 globals.css 大清理。
- 只为增加页面数量而增加的新栏目。

---

## 19. Version After This

### Following Version：Lunar System 2.x — Handover Network

在 Continuity 被验证后，最自然的下一步是：

- 增加 cargo 或 resident rotation 第二场景。
- 将 Journey events 投影到 Network handover。
- 引入异常、延迟、责任变化和恢复推演。
- 比较不同服务组合。
- 再判断是否存在跨设备同步和真实账户价值。

只有当用户确实反复回来管理 Journey，才重新评估 auth、database 和 remote persistence。

### Long-term Architecture

长期保持五项原则：

1. 先有确定性 domain commands，再让 AI 解释或编排。
2. 所有现实主张都与来源、时间和确定性绑定。
3. 用户 context 始终可见、可撤销、最小化。
4. 外部服务通过受约束 adapter 接入，不污染 Journey core。
5. 只有 Lunar System 的模型在多个场景中成立后，才抽象 multi-world protocol。

长期 AI 可以成为跨世界服务的人机接口，但它应运行在已验证的命令、权限和现实服务之上，而不是用自然语言制造能力。

---

## 20. Final Roadmap

```mermaid
flowchart TD
  A["NOW<br/>Lunar System 1.0<br/>可信的品牌、知识与概念系统"] -->
  B["NEXT MAJOR VERSION<br/>Lunar System 2.0 — Continuity<br/>一条可完成、可恢复的模拟 Journey"] -->
  C["FOLLOWING VERSION<br/>Handover Network<br/>第二场景、异常与跨服务责任流"] -->
  D["LONG-TERM AUREN<br/>用户控制的跨世界 context<br/>已验证服务 adapter + AI interface"]
```

### 如果明天开始开发

首先必须把当前已有、尚未提交的 design cleanup 与 Atlas/Graphify 基线独立收口，不能混入 2.0 功能提交。

随后，第一个真正的 2.0 commit series 应这样开始：

1. `feat(journey-domain): define stable ids, truth axes, session events and reducer`

   建立 `ServiceId / JourneyStageId / JourneySession / JourneyPlan / JourneyEvent`、真实性轴、合法转换和 contract tests。

2. `feat(journey-store): add versioned local persistence`

   增加 allow-listed 本地数据、migration、reset、export，并证明完整页面导航后能够恢复。

3. `feat(journey-slice): connect intent, readiness, transit choice and journey brief`

   完成 AI/手动入口到结果和 My AUREN 的首条 vertical slice。

4. `test(journey): verify continuity, truth boundaries and static export`

   覆盖 reload、back/forward、语言、主题、Reduced Motion、损坏 storage、无原始输入持久化和 Sites static package。

最明确的起点是：

> **先提交 domain contracts、纯 reducer 和 contract tests。**

原因是 Journey、Services、My AUREN、AI 和未来 Network Handover 都依赖同一套状态语义。先做 UI、dashboard、后端或 LLM，只会在没有产品真相来源时制造更多表面能力。

本轮没有修改任何产品代码。仅按项目协议更新了 Atlas 活动记录与 Graphify 可复用结论；最终 `knowledge:check`、typecheck、生产构建和 53 页静态导出均通过。当前工作树仍包含任务开始前已经存在的未提交设计清理与知识工具变更，开发前应先独立收口。