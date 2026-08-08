# AUREN Information Architecture

Updated: 2026-08-08

本文件是网站页面职责、内容边界、浏览顺序和路由关系的唯一文档来源。

## 1. 用户认知路径

```text
进入首页
→ 理解 AUREN 是公共基础设施原型
→ 选择浏览方式
   ├─ 场景与任务：Explore
   ├─ 未来能力：Services
   ├─ 系统连接：Network
   ├─ 组织原则：Company
   ├─ 观点研究：Journal
   └─ 不知道栏目：AI Route
→ 在详情页完成阅读，并沿当前栏目继续
```

一级导航保持为：

```text
Home / Explore / Services / Network / Company / Journal
```

右侧功能区：

```text
Book Transit / My AUREN / Theme / Language
```

Book Transit 和 My AUREN 当前只提供概念预览，不承载真实账户、预订、支付或用户数据操作。

## 2. 栏目内容契约

| 栏目 | 唯一问题 | 必须包含 | 不得包含 |
|---|---|---|---|
| Explore | 一个人会看到和经历什么？ | 场景、尺度、体验重点、记录入口 | 服务可用性、运营状态、假设施数据 |
| Services | 系统如何支持具体需求？ | 用户需要、概念流程、边界、依赖 | 真实预订、支付、身份或医疗承诺 |
| Network | 哪些系统必须连接？ | 节点、接口、交接、依赖、限制 | 重复服务销售或场景叙事 |
| Company | 什么原则约束系统？ | 原则、机制、边界、验证方式 | 假规模、假合作、现实权力声明 |
| Journal | 为什么形成这些判断？ | 编辑论证、研究背景、来源 | 实时任务跟踪或产品说明副本 |

详情页优先提供本栏目内的单一下一步；“返回目录”与“下一步”分开。固定导航负责跨栏目切换。

## 3. 首页 `/`

首页只建立整体认知，不承担完整目录职责。

| 顺序 | 区块 | 核心作用 | 主要出口 |
|---|---|---|---|
| 01 | Hero + AI Route | 品牌第一印象与需求入口 | AI 路线、向下滚动 |
| 02 | Reveal | 建立地月空间尺度 | Definition |
| 03 | Definition | 连接过去、现在、未来 | Archive、Missions |
| 04 | Earth–Moon Path | 理解主要节点 | Journey、Network |
| 05 | Human Journey | 理解人的五阶段过程 | Journey |
| 06 | Service System | 理解四类未来能力 | 四个 Services |
| 07 | Network | 理解 AUREN 的连接层角色 | Network |
| 08 | Safety & Trust | 理解可信原则 | Company / Safety |
| 09 | Final CTA | 选择下一步 | Journey、Network、Company |

Hero 使用居中对称结构：

```text
LUNAR SYSTEM / VERSION 1.0
跨越边界，无远弗届
Movement without boundaries
品牌说明
AI 输入 + 6 个快捷入口
Scroll
```

中英文标题是自然本地化关系，不在同一界面同时显示。

## 4. Explore `/explore`

```text
Explore
├─ Experience
│  ├─ Earth Gateway
│  ├─ Lunar Transit
│  ├─ Lunar Station Bravo
│  ├─ Habitat Life
│  ├─ Vehicles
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

Archive 只放已结束并审核的历史记录。Mission Tracking 只放有官方来源的当前或计划任务。状态命名统一遵循 `CONTENT.md`。

## 5. Services `/services`

所有服务保持 `CONCEPTUAL` 或 `SIMULATED`。

| 顺序 | 页面 | 作用 | 下一步 |
|---|---|---|---|
| 01 | Transit | 地月运输路线预览 | Identity |
| 02 | Identity | 用户可控的身份与通行设计 | Habitat |
| 03 | Habitat | 居住、健康、食物、工作与导向研究 | Logistics |
| 04 | Logistics | 货运、供应和月面分发概念 | Network |

Services 解释“能力如何服务用户”；Explore 解释“场景看起来和体验起来是什么样”。

## 6. Journey `/journey`

顶层旅程模型只有一套：

```text
Prepare → Depart → Transit → Arrive → Live
```

身份、健康、文件、行李和通行属于阶段内子步骤，不建立另一套竞争模型。V1 页面只解释五阶段，不创建账户、支付、资格判断、预约或现实旅行记录。

## 7. Network `/network`

```text
Earth Gateway
→ Transit Corridor
→ Earth–Moon L1
→ Lunar Orbit
→ Lunar Station Bravo
→ Network Roadmap
```

Infrastructure 是横向支撑层，包含导航、通信、能源、算力、AI、应急与医疗等未来接口研究。节点只表达概念关系，不代表现实设施、运力或实时状态。

## 8. Company 与 Journal

Company 建立组织信任，包含 Mission、Philosophy、Governance、Safety、Sustainability、Standards、Careers 和 Brand。

Journal 是观点与研究出版层。文章可以引用 Archive 和 Mission Tracking，但不能替代结构化记录。

## 9. AI Route

首页前端规则识别：

```text
travel / explore / research / cargo / habitat
professional / archive / missions / unknown
```

系统先展示理解结果，再由用户确认。URL 只保存 `lang`、`intent` 和 `route`，不保存用户原始输入。单步骤路线不制造多个相同目的地的伪选择。

## 10. 兼容地址

`/about`、`/transit`、`/habitat`、`/identity`、`/infrastructure` 只迁移历史链接，不进入导航或 sitemap。

## 11. 多世界扩展

当前激活系统由 `src/lib/auren-config.ts` 管理：

```text
systems
└─ lunar
   ├─ destination: moon
   ├─ basePath: /
   └─ enabled: true
```

共享层包含品牌、Company、Journal、语言、主题、用户权利与安全原则；系统层包含 Explore、Services、Network、Journey、视觉资产和路线模板。新系统只有在拥有独立内容包且 `enabled` 后才能进入界面。
