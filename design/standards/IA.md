# AUREN Information Architecture

## 1. 信息架构原则

AUREN 不按照内部系统名称直接堆叠栏目。

站点应按照用户认知路径组织：

> 看懂品牌 → 探索场景 → 使用服务 → 理解系统 → 信任组织

一级导航控制在少量、稳定和可理解的范围内。

---

## 2. 一级导航

```text
Home
Explore
Services
Network
Company
Journal
```

右侧功能区：

```text
Book Transit
My AUREN
Language
```

V1 中：

- `Book Transit` 为模拟体验。
- `My AUREN` 可以暂时作为预留入口。
- `Language` 支持中文和英文。
- 未完成页面可以显示明确的 Concept / Coming Later 状态，但不能成为死链接。

---

## 3. Home

首页只负责完成四件事：

1. AUREN 是什么。
2. AUREN 提供什么。
3. AUREN 的地月系统如何连接。
4. 用户下一步可以做什么。

首页不是：

- 历史任务列表
- 新闻页面
- 技术资料库
- 全部服务目录
- 复杂仪表盘
- 公司介绍全集

首页内容采用连续滚动体验。

首页核心内容：

```text
Hero
AUREN Definition
Earth–Moon Path
Human Journey
Service Overview
Network Overview
Safety & Trust
Final CTA
```

---

## 4. Explore

Explore 是品牌体验、场景探索和人类探索记录入口。

```text
Explore
├── Experience
│   ├── Earth Gateway
│   ├── Lunar Transit
│   ├── Lunar Station Bravo
│   ├── Habitat Life
│   ├── Vehicles
│   └── Future Destinations
│
└── Records
    ├── Exploration Archive
    └── Mission Tracking
```

### Experience

承担沉浸式空间体验。

重点是：

- 场景
- 尺度
- 旅程
- 航天器
- 基础设施
- 月球生活

### Exploration Archive

记录具有代表性的地外空间与天体探索任务。

V1 可以精选：

- 重要月球任务
- 重要火星任务
- 外太阳系任务
- 关键载人任务
- 具有科学或工程意义的失败任务

每个任务只需包含：

- 名称
- 所属机构
- 目的地
- 时间
- 一句话目标
- 一句话成果或影响
- 关键节点
- 来源

不建立独立人物百科。

### Mission Tracking

跟进已经获得官方确认的任务。

统一状态：

```text
PROPOSED
APPROVED
IN DEVELOPMENT
SCHEDULED
LAUNCHED
IN TRANSIT
OPERATIONAL
EXTENDED
COMPLETED
FAILED
CANCELLED
```

过去和现在不是首页核心，只承担记录和跟进职责。

---

## 5. Services

Services 是面向用户的核心业务区。

```text
Services
├── Transit
│   ├── Routes
│   ├── Schedule
│   ├── Vehicles
│   ├── Cabin Classes
│   └── Booking
│
├── Habitat
│   ├── Residential
│   ├── Health
│   ├── Education
│   ├── Research
│   ├── Food
│   └── Recreation
│
├── Identity
│   ├── AUREN ID
│   ├── Passage
│   ├── Access Levels
│   └── Document Services
│
└── Logistics
    ├── Cargo
    ├── Supply Chain
    └── Tracking
```

V1 不需要完整实现这些服务。

首页只按照用户旅程自然带出相关能力，不按照部门做大型卡片矩阵。

---

## 6. Network

Network 解释整个地月系统如何连接。

```text
Network
├── Overview
├── Earth Gateway
├── Transit Corridor
├── L1 Station
├── Lunar Orbit
├── Lunar Station Bravo
├── Infrastructure
└── Roadmap
```

Infrastructure 下沉到 Network：

```text
Infrastructure
├── Navigation
├── Communication
├── Energy
├── Computing
├── AI
├── Emergency
└── Medical
```

Network 不重复介绍每个产品。

它负责解释：

- 节点关系
- 路径关系
- 基础设施关系
- 不同组织如何协作
- 系统如何扩展

---

## 7. Company

Company 用于建立组织信任。

```text
Company
├── Mission
├── Philosophy
├── Governance
├── Safety
├── Sustainability
├── Standards
├── Careers
└── Brand
```

它回答：

- AUREN 为什么存在
- AUREN 如何保持中立
- 谁参与治理
- 如何保证安全
- 如何避免成为垄断者
- 如何处理用户权利和数据
- 如何建立长期公共信任

V1 首页只展示四项核心原则，不展开完整治理体系。

---

## 8. Journal

```text
Journal
├── Missions
├── Engineering
├── Habitat
├── Research
├── System Updates
└── Stories
```

Journal 是内容发布体系。

探索档案和任务跟进属于结构化记录，不应完全等同于 Journal 文章。

---

## 9. My AUREN

长期结构：

```text
My AUREN
├── Dashboard
├── Trips
├── Documents
├── Identity
├── Habitat
├── Health
└── Settings
```

V1 可只保留入口，不实现真实账户系统。

未来需要登录的内容：

- 个性化模拟旅程
- AUREN ID
- 票证与文档
- 保存进度
- 专业权限
- 讨论、提案和众包项目
- 真实服务

当前公开内容：

- 探索档案
- 任务跟进
- 首页体验
- 网络概览
- 服务概念
- 基础模拟流程

---

## 10. AI 服务入口

AI 不是单独的聊天页面，而是网站的服务调度入口。

用户可以输入：

- 我想体验一次月球旅行。
- 我想了解月球长期居住。
- 我需要执行科研任务。
- 我想运输一批设备。
- 我只是想看看地月网络。

系统识别：

- 用户目标
- 用户类型
- 当前知识水平
- 需要的服务模块
- 是否需要进一步确认

然后推荐一条页面路线。

V1 使用前端规则匹配即可，不需要真实大模型。

AI 推荐路线后必须让用户选择：

```text
开始旅程
调整路线
直接查看结果
```

不得未经确认强制跳转。

---

## 11. 首页与独立页面边界

适合向下滚动：

- 品牌核心表达
- 地月路径
- 主要旅程阶段
- 核心服务概览
- Network 概览
- 安全与信任
- 主要行动入口

适合跳出首页：

- 探索档案
- 当前任务
- 完整服务说明
- 技术参数
- 专业资料
- Company
- Journal
- 完整 AI 流程
- My AUREN
- 复杂表单和业务操作

原则：

> 首页负责建立整体认知，导航负责进入专题深度。
