# AUREN AI Routing

## 1. 目标

AI 入口用于降低用户理解和操作门槛。

用户不需要先理解网站栏目，也不需要知道 Transit、Identity、Habitat 或 Logistics 分别在哪里。

用户只需说明自己准备做什么。

系统负责：

- 理解目标
- 识别用户类型
- 推荐路线
- 调整信息复杂度
- 连接对应页面和组件

V1 使用前端规则匹配，不依赖真实大模型。

---

## 2. 入口形式

AI 入口位于首页首屏。

中文占位：

> 告诉 AUREN，你准备做什么……

英文占位：

> Tell AUREN what you are preparing for…

快捷入口：

```text
体验月球旅行
探索月球
科研任务
运输设备
长期居住
专业入口
```

AI 入口不能设计成右下角客服气泡。

---

## 3. V1 支持的意图

```ts
type Intent =
  | "travel"
  | "explore"
  | "research"
  | "cargo"
  | "habitat"
  | "professional"
  | "archive"
  | "missions"
  | "unknown";
```

### travel

用户想：

- 去月球旅行
- 体验登月
- 规划地月行程
- 查看舱位
- 了解登乘流程

关键词示例：

```text
旅行
旅游
去月球
登月
航班
船票
舱位
出发
journey
travel
trip
moon flight
```

### explore

用户想：

- 随便看看
- 了解月球
- 了解 AUREN
- 查看地月网络
- 体验网页

关键词：

```text
看看
了解
探索
月球是什么样
地月网络
explore
discover
network
```

### research

用户想：

- 执行科研任务
- 访问实验室
- 携带科研设备
- 使用算力和数据服务

关键词：

```text
科研
研究
实验
科学任务
实验室
数据
算力
research
science
laboratory
computing
```

### cargo

用户想：

- 运输货物
- 发送设备
- 查看物流
- 追踪补给

关键词：

```text
货物
物流
设备运输
补给
追踪
cargo
logistics
supply
tracking
```

### habitat

用户想：

- 长期居住
- 查看月球生活
- 了解住宿、饮食或健康
- 申请居住空间

关键词：

```text
居住
生活
住在月球
住宿
食物
医疗
habitat
live
residential
health
```

### professional

用户是：

- 工程师
- 企业
- 航天机构
- 专业合作方
- 基础设施运营者

关键词：

```text
工程师
企业
机构
合作
接口
标准
API
专业
engineer
enterprise
partner
professional
```

### archive

用户想查看历史任务。

关键词：

```text
历史
过去
阿波罗
历史任务
探索档案
archive
history
Apollo
```

### missions

用户想查看当前任务。

关键词：

```text
当前任务
正在进行
最新任务
发射计划
任务进度
mission
active mission
launch
```

---

## 4. 路线模板

### Travel Route

```text
Journey Overview
→ Departure
→ Identity
→ Health Preparation
→ Cabin
→ Transit
→ Lunar Arrival
```

V1 不收集真实身份或健康信息。

所有内容标记：

```text
SIMULATED SERVICE
INTERACTIVE CONCEPT
```

### Explore Route

```text
AUREN Overview
→ Earth–Moon Path
→ Vehicles
→ Lunar Station
→ Habitat Life
→ Network Overview
```

### Research Route

```text
Mission Objective
→ Professional Access
→ Research Facility
→ Equipment
→ Data & Computing
→ Transit
→ Lunar Operations
```

V1 只展示概览，不进行真实机构认证。

### Cargo Route

```text
Cargo Type
→ Safety Class
→ Size & Mass
→ Route
→ Launch Window
→ Tracking
```

V1 使用示例数据。

### Habitat Route

```text
Stay Duration
→ Residential Module
→ Health
→ Food
→ Work & Research
→ Local Mobility
```

### Professional Route

```text
Organization
→ Use Case
→ Network
→ Standards
→ Infrastructure
→ Contact / Future Access
```

### Archive Route

直接跳转：

```text
Explore / Exploration Archive
```

### Missions Route

直接跳转：

```text
Explore / Mission Tracking
```

---

## 5. 处理流程

```text
用户输入
→ 文本标准化
→ 意图识别
→ 提取简单参数
→ 生成理解摘要
→ 展示推荐路线
→ 用户确认
→ 跳转或进入连续体验
```

AI 不得在用户确认前自动提交或强制跳转。

---

## 6. 可提取参数

V1 可以尝试从文本中提取：

```ts
interface RouteContext {
  intent: Intent;
  destination?: "moon";
  purpose?: "travel" | "research" | "business" | "cargo" | "residence";
  experienceLevel?: "beginner" | "general" | "professional";
  language: "zh-CN" | "en";
  durationPreference?: "quick" | "standard" | "detailed";
}
```

不得提取或保存：

- 真实证件号
- 真实健康数据
- 真实国籍数据
- 真实支付信息
- 敏感个人身份

---

## 7. 理解确认

系统返回：

```text
我理解你的目标是：
体验一次从地球到月球的模拟旅行。

推荐路线：
旅程概览
→ 出发准备
→ 身份与健康
→ 舱位
→ 地月航行
→ 月球抵达

预计体验时间：约 5 分钟
```

操作：

```text
开始旅程
调整路线
直接查看结果
```

系统必须允许用户纠正理解结果。

---

## 8. Unknown 处理

无法识别时，不要随机猜测。

返回：

> 我暂时无法确定你需要哪项服务。你可以选择一个方向，或用更简单的话描述目标。

展示：

```text
月球旅行
探索月球
科研任务
物流运输
长期居住
查看当前任务
```

不得显示技术错误。

---

## 9. 前端规则实现建议

```ts
const intentRules = {
  travel: ["旅行", "旅游", "去月球", "登月", "舱位", "journey", "travel"],
  explore: ["看看", "了解", "探索", "地月网络", "explore", "discover"],
  research: ["科研", "研究", "实验", "算力", "research", "science"],
  cargo: ["物流", "货物", "设备运输", "cargo", "logistics"],
  habitat: ["居住", "住宿", "月球生活", "habitat", "residential"],
  professional: ["企业", "机构", "工程师", "合作", "professional", "partner"],
  archive: ["历史", "过去", "探索档案", "archive", "history"],
  missions: ["当前任务", "正在进行", "任务进度", "active mission"]
};
```

匹配建议：

1. 中文文本转小写不适用，但应去除标点和空格。
2. 英文统一转小写。
3. 统计关键词匹配分数。
4. 选择得分最高意图。
5. 分数相同或无匹配时使用 `unknown`。
6. 支持快捷入口直接指定意图。

---

## 10. 页面调度

视觉上保持一镜到底，但底层必须使用正常网页路由。

示例：

```text
/?intent=travel
/journey/travel
/journey/research
/services/logistics
/explore/archive
/explore/missions
/network
```

要求：

- URL 可分享。
- 浏览器返回正常。
- 刷新不丢失主要路线。
- 路线状态可以存储在 URL 或 Session Storage。
- 不把整个网站封装成不可导航的单一 Canvas。

---

## 11. AI 动效

提交后：

1. 输入框显示短暂 Processing。
2. 在 300—800ms 内返回规则结果。
3. 展示理解摘要。
4. 用户确认后输入框收拢为路线状态栏。
5. 页面平滑移动到目标 Section 或路线页。

不得使用：

- 长时间打字动画
- 假神经网络
- 随机代码流
- 无意义扫描
- 超过两秒的假等待
- 自动夺取滚动控制

---

## 12. 未来真实 AI 接入边界

未来接入大模型时，AI 可以：

- 理解复杂自然语言
- 询问必要信息
- 推荐路线
- 调整内容深度
- 解释服务要求
- 调用已授权的用户资料
- 生成个性化计划

AI 不可以：

- 未经确认提交业务
- 擅自填写身份和健康信息
- 编造服务
- 隐藏风险
- 擅自访问无关数据
- 成为无法审计的决策者

高风险服务必须保留规则验证、专家审核和责任主体。
