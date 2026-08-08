# AUREN 网站内容与行为结构

Updated: 2026-08-08

## 1. 用户心智路径

```text
进入首页
→ 立即理解 AUREN 是公共基础设施原型
→ 选择浏览方式
   ├─ 想看场景或任务：Explore
   ├─ 想了解未来能力：Services
   ├─ 想理解系统连接：Network
   ├─ 想判断组织是否可信：Company
   ├─ 想阅读观点和研究：Journal
   └─ 已有目标但不知道栏目：AI 路由
→ 在详情页完成阅读，并沿当前栏目的单一下一步继续
```

V1 的五个一级栏目都属于公开展示层：`探索场景 → 了解服务概念 → 理解系统 → 判断组织是否可信 → 阅读观点`。它们不承载账户、预订、支付或用户数据操作。Book Transit 和 My AUREN 是 V2 功能入口；当前只保留概念预览，不扩展 CRUD、账户管理或真实业务流程。

### 栏目内容契约

相同主题可以在多个栏目出现，但必须回答不同问题：

| 栏目 | 唯一问题 | 详情页必须包含 | 不得包含 |
|---|---|---|---|
| Explore | 一个人会看到和经历什么？ | 场景、尺度、体验重点、相关能力与节点 | 服务可用性、运营能力、假设施状态 |
| Services | 系统如何支持一个具体需求？ | 用户需要、概念流程、V1 边界、相关场景与依赖 | 真实预订、账户、支付、医疗或物流承诺 |
| Network | 哪些系统必须连接，责任在哪里交接？ | 节点角色、输入输出、接口、依赖、限制 | 面向用户的服务销售或重复场景叙事 |
| Company | 什么原则与审查机制约束系统？ | 原则、实际机制、边界、验证方式 | 假组织规模、假合作、假招聘或现实权力声明 |
| Journal | 为什么形成这些判断？ | 编辑论证、研究背景、来源与对应结构化页面 | 实时任务跟踪、产品说明副本、虚构发布历史 |

详情页结束时只提供一个明确下一步，并优先留在当前栏目中。跨栏目的不同视角不再作为并列主操作；用户需要切换视角时使用固定导航。每个栏目浏览到末尾后，才允许进入信息层级中的下一个栏目。

### 跳转规则

```text
栏目目录 → 栏目详情 01 → 详情 02 → … → 栏目完成
```

- Journey 是一张完整的五阶段说明页，阶段本身不跳转。
- Explore、Services、Network、Company 的详情只向本栏目下一页推进。
- Journal 文章和事实记录阅读完成后返回各自目录，不反向跳回结构化页面。
- “返回目录”是明确的返回操作，不与“下一步”混排。
- 固定导航允许用户主动切换栏目，但正文 CTA 不制造往返循环。

## 2. 首页 `/`

首页只建立整体认知，不承担完整目录职责。

| 顺序 | 区块 | 回答的问题 | 主要出口 |
|---|---|---|---|
| 01 | Hero + AI Route | AUREN 是什么；我可以从哪里开始 | AI 推荐路线、向下滚动 |
| 02 | Reveal | 地月服务为什么需要一条连续路径 | Definition |
| 03 | Definition | 过去、现在、未来如何连接 | Archive、Missions |
| 04 | Earth–Moon Path | 地球到月球经过哪些主要节点 | Journey、Network |
| 05 | Human Journey | 普通人的过程是什么 | Prepare → Live 五阶段 |
| 06 | Service System | AUREN 涉及哪些未来服务 | Transit、Identity、Habitat、Logistics |
| 07 | Network | AUREN 在组织与设施之间扮演什么角色 | Network |
| 08 | Safety & Trust | 为什么这套系统值得信任 | Company / Safety |
| 09 | Final CTA | 下一步做什么 | Journey、Network、Company |

## 3. Explore `/explore`

Explore 负责“体验和记录”，不负责销售服务。

```text
Explore
├─ Experience
│  ├─ Earth Gateway
│  ├─ Lunar Transit
│  ├─ Lunar Station Bravo
│  ├─ Habitat Life
│  └─ Vehicles
├─ Experience Boundary
│  └─ Future Destinations
└─ Records
   ├─ Exploration Archive
   │  ├─ Apollo 11
   │  ├─ Chang’e 4
   │  └─ Chandrayaan-3
   └─ Mission Tracking
      ├─ Lunar Reconnaissance Orbiter
      ├─ Chang’e 7
      └─ LUMIO
```

- Experience 是场景与尺度体验。
- Archive 只放已经结束并审核的历史记录。
- Mission Tracking 只放有官方来源的当前或计划任务。
- Future Destinations 是扩展边界，不属于历史记录或当前任务。

## 4. Services `/services`

Services 负责“未来能力概念”的轻量目录，全部保持 `CONCEPTUAL` 或 `SIMULATED`。它帮助用户按需求发现四类能力，不承担真实操作。

| 页面 | 内容 | 下一步 |
|---|---|---|
| Transit | 地月运输路线预览，不是实际班次或预订 | Identity |
| Identity | 用户可控的身份与通行设计，不签发证件 | Habitat |
| Habitat | 居住、健康、食物、工作和导向的公共服务研究 | Logistics |
| Logistics | 货运、供应和月面分发概念 | Network 概览 |

Services 与 Explore 的区别：前者解释“能力如何服务用户”，后者解释“场景看起来和体验起来是什么样”。

## 5. Network `/network`

Network 负责“系统之间如何连接”。它同时展示四类服务如何依赖同一组节点与共享基础设施，但服务关系层不再建立可点击的第二套浏览路径。

```text
Earth Gateway
→ Transit Corridor
→ Earth–Moon L1
→ Lunar Orbit
→ Lunar Station Bravo
→ Network Roadmap
```

Infrastructure 是 Network 的横向支撑层，包含导航、通信、能源、算力、AI、应急与医疗等未来接口研究。所有节点是概念关系，不代表现实设施、运力或实时状态。

## 6. Company `/company`

Company 负责建立组织信任：Mission、Philosophy、Governance、Safety、Sustainability、Standards、Careers 和 Brand。它不重复服务说明，也不把概念研究描述成正在运营的企业能力。

## 7. Journal `/journal`

Journal 是观点与研究出版层。目前包含：

- 共享接口为何是地月基础设施的起点
- 从月面地图到连续路径
- 如何描述一项尚未投入运营的服务

Journal 文章可以引用 Archive 和 Mission Tracking，但不能替代结构化记录。

## 8. 功能入口

### Book Transit `/journey`（V2）

未来用于五阶段旅程与预订操作。顶层模型固定为 `Prepare → Depart → Transit → Arrive → Live`；身份、健康、行李和通行属于阶段内子步骤，不另建相互冲突的旅程。V1 只保留不涉及账户、支付或现实预订的概念预览，不继续开发操作流程、CRUD 或用户状态。

### My AUREN `/my-auren`（V2）

仅为未来个人空间预留入口。V1 不提供登录、身份处理、用户管理和个人数据存储。

### AI Route

用户描述目标后，系统在前端匹配 travel、explore、research、cargo、habitat、professional、archive 或 missions；先展示理解结果，再由用户确认跳转。URL 只保存语言、意图和目标路线，不保存原始输入。进入推荐页面后显示克制的路线进度与下一步；用户可随时关闭，不建立账户或持久化旅程。

## 9. 兼容地址

`/about`、`/transit`、`/habitat`、`/identity`、`/infrastructure` 只负责把历史链接迁移到最终信息架构，不在导航或 sitemap 中形成第二套内容。

## 10. 多世界扩展接口

当前激活系统由 `src/lib/auren-config.ts` 管理：

```text
systems
└─ lunar
   ├─ destination: moon
   ├─ basePath: /
   └─ enabled: true
```

未来系统按以下边界扩展：

```text
共享层：品牌、Company、Journal、语言、主题、用户权利、安全原则
系统层：Explore、Services、Network、Journey、视觉资产、路线模板
```

新增系统必须拥有独立路径和内容包；只有 `enabled` 后才能进入切换器。当前不显示空的星球选择器，也不为尚未定义的目的地编造服务。
