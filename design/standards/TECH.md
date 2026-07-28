# AUREN Technical Specification

## 1. 当前目标

当前目标是完成一个高质量、可运行、可继续迭代的 AUREN 1.0 前端 Demo。

本版本重点验证：

- 首页表达
- 视觉系统
- 连续滚动
- 移动端体验
- AI 路由概念
- 内容和现实边界

不构建复杂后端。

---

## 2. 开始开发前的检查

Agent 必须先检查：

```text
现有 HTML 文件
现有 CSS
现有 JavaScript
图片和视频资源
字体资源引用
已有页面之间的链接
现有响应式规则
现有动画实现
```

然后输出：

```text
现有页面结构
可复用模块
明显问题
拟保留内容
拟删除或重写内容
实施顺序
```

不得不检查现有文件就直接重建全部项目。

---

## 3. 技术选择原则

优先级：

```text
可维护性
> 性能
> 可访问性
> 视觉效果
> 技术新颖度
```

不得为了炫技引入不必要的复杂框架。

---

## 4. 可接受的实现方式

如果现有项目是纯 HTML：

```text
HTML
CSS
JavaScript / TypeScript
CSS Custom Properties
IntersectionObserver
requestAnimationFrame
```

可以继续使用，不强制重构为 React。

如果现有项目已经使用 React 或 Next.js，则保持当前技术体系，不进行无必要迁移。

---

## 5. 推荐组件结构

框架项目可以采用：

```text
App
├── GlobalNavigation
├── Home
│   ├── Hero
│   ├── LunarReveal
│   ├── AurenDefinition
│   ├── EarthMoonPath
│   ├── HumanJourney
│   ├── ServicesOverview
│   ├── NetworkOverview
│   ├── TrustSection
│   └── FinalCTA
├── AIRouteInput
├── LanguageSwitcher
└── GlobalFooter
```

纯 HTML 项目也应保持类似的语义 Section 结构。

---

## 6. 配置读取

项目不应把主要配置散落在组件内部。

建议集中定义：

```ts
interface AurenConfig {
  version: string;
  theme: "moon-white";
  defaultLanguage: "zh-CN" | "en";
  enableAIRouting: boolean;
  enableFullMotion: boolean;
  enableArchive: boolean;
  enableMissionTracking: boolean;
  conceptMode: boolean;
}
```

示例：

```ts
export const aurenConfig: AurenConfig = {
  version: "1.0.0",
  theme: "moon-white",
  defaultLanguage: "zh-CN",
  enableAIRouting: true,
  enableFullMotion: true,
  enableArchive: true,
  enableMissionTracking: true,
  conceptMode: true
};
```

纯 HTML 项目可以放入：

```js
window.AUREN_CONFIG = {
  version: "1.0.0",
  theme: "moon-white",
  defaultLanguage: "zh-CN",
  enableAIRouting: true,
  enableFullMotion: true,
  conceptMode: true
};
```

Agent 在实现功能前必须读取配置，不得在多个文件重复定义同一开关。

---

## 7. 内容配置

中英文内容建议集中维护。

```ts
const content = {
  "zh-CN": {
    hero: {
      title: "让世界之间，成为可以抵达的日常。",
      description:
        "AUREN 连接地球、月球与未来深空服务，构建安全、连续且可理解的跨世界旅程。"
    }
  },
  en: {
    hero: {
      title: "Making the space between worlds part of everyday life.",
      description:
        "AUREN connects Earth, the Moon and future deep-space services through a continuous and trusted human journey."
    }
  }
};
```

不得在 HTML 中混杂大量重复的中英文硬编码。

---

## 8. 设计 Token

颜色、字号、间距、层级和动效时长必须使用 Token。

```css
:root {
  --color-moon-white: #f7f5f2;
  --color-outer-white: #edebe7;
  --color-graphite: #1c1c1e;
  --color-titanium: #c8c8c8;
  --color-orbit-blue: #1a3a5c;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  --radius-control: 8px;
  --radius-panel: 12px;
  --radius-container: 16px;

  --motion-fast: 180ms;
  --motion-standard: 360ms;
  --motion-section: 720ms;

  --ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
}
```

不得在组件中随意加入未记录的新主色。

---

## 9. 月球主视觉

技术实现按以下优先级选择：

### 第一选择

使用现有高质量月球图片或渲染素材，通过：

- `transform`
- `scale`
- `translate`
- 遮罩
- 光照叠层
- 滚动进度

构建局部到弧面的揭示。

### 第二选择

使用轻量图片序列。

### 第三选择

使用轻量 WebGL 月球。

只有在现有项目、设备性能和开发成本允许时才使用 WebGL。

禁止：

- 为月球效果加载庞大无用框架
- 首屏长时间黑屏
- 三维资源失败后页面不可用
- 将关键文案放入 Canvas

---

## 10. 滚动进度

推荐基于 Section 或 Hero 滚动区计算归一化进度。

```ts
function getScrollProgress(element: HTMLElement): number {
  const rect = element.getBoundingClientRect();
  const viewport = window.innerHeight;
  const total = rect.height + viewport;
  const passed = viewport - rect.top;

  return Math.min(1, Math.max(0, passed / total));
}
```

进度控制：

- 月球缩放
- 月球位置
- 文案位置
- 地球显现
- 轨道线显现
- 导航状态

避免每个滚动事件直接执行重型 DOM 操作。

使用：

- `requestAnimationFrame`
- CSS transform
- CSS opacity
- IntersectionObserver

---

## 11. 性能

### 首屏

必须优先加载：

- HTML
- 核心 CSS
- Logo
- 首屏静态月球图
- 首屏文案

非首屏资源延迟加载。

### 图片

使用：

- AVIF 或 WebP
- 响应式 `srcset`
- 合理宽高
- `loading="lazy"`
- 明确尺寸避免布局偏移

首屏图不使用 `loading="lazy"`。

### 动画

优先动画：

- transform
- opacity

避免频繁动画：

- width
- height
- top
- left
- filter 大范围模糊
- box-shadow 大面积变化

---

## 12. 动效能力检测

根据以下因素降级：

```text
prefers-reduced-motion
设备像素比
屏幕尺寸
硬件并发数
内存信息（若浏览器支持）
帧率表现
```

不得单纯根据 User Agent 判断性能。

---

## 13. 路由

即使视觉上是一镜到底，独立栏目仍应有独立 URL。

建议：

```text
/
/explore
/explore/archive
/explore/missions
/services
/services/transit
/services/habitat
/services/identity
/services/logistics
/network
/company
/journal
/journey
```

V1 尚未实现的页面可以提供简单占位页，但必须：

- 保留全局导航
- 说明页面状态
- 提供返回路径
- 不产生 404 或死链接

---

## 14. 国际化

语言状态可以存储于：

```text
URL
localStorage
浏览器语言
```

优先级：

```text
URL 明确指定
→ 用户上次选择
→ 浏览器语言
→ 默认中文
```

示例：

```text
/?lang=zh-CN
/?lang=en
```

`html` 元素必须同步更新：

```html
<html lang="zh-CN">
```

---

## 15. AI 路由

V1 运行于前端。

流程：

```text
读取输入
→ 匹配关键词
→ 得出意图
→ 展示确认
→ 用户确认
→ 跳转或滚动
```

不发送敏感数据。

输入内容默认不持久保存。

如使用分析统计，必须去除输入原文或获得明确授权。

---

## 16. 状态管理

V1 只需要维护：

```ts
interface AppState {
  language: "zh-CN" | "en";
  motionMode: "full" | "reduced" | "static";
  aiIntent?: string;
  aiRoute?: string[];
  currentJourneyStep?: number;
  navigationOpen: boolean;
}
```

不引入复杂全局状态库，除非现有项目已经使用。

---

## 17. 无障碍

必须满足：

- 键盘可访问
- 可见焦点状态
- 正确语义标签
- 图片 alt
- 表单 label
- 错误信息关联输入框
- 颜色对比足够
- 支持缩放
- 支持减少动态
- 不依赖颜色表达唯一状态
- 不依赖 Hover 完成核心操作

AI 输入区域应使用真实表单。

---

## 18. SEO

首页至少包含：

```html
<title>AUREN — Lunar System 1.0</title>
<meta
  name="description"
  content="AUREN connects exploration history, current missions and future Earth–Moon services through an immersive lunar experience."
/>
```

需要：

- 唯一 H1
- 语义 Section
- Open Graph
- 合理 Canonical
- 中英文 hreflang
- 结构化内容可被搜索引擎读取

---

## 19. 错误处理

所有异步资源必须有：

- Loading
- Success
- Empty
- Error
- Fallback

月球资产失败时：

- 显示静态图
- 文案和导航正常
- 不展示开发错误
- 页面仍可滚动

AI 路由失败时：

- 返回快捷入口
- 不阻塞其他导航
- 不显示原始异常堆栈

---

## 20. 浏览器验收

每次主要修改后必须检查：

```text
1440 × 900
1280 × 800
1024 × 768
768 × 1024
390 × 844
360 × 800
```

检查内容：

- 首屏
- 完整滚动
- 导航
- 中英文
- AI 输入
- 动效降级
- 横向溢出
- 文本换行
- 图片裁切
- 键盘焦点
- 返回与刷新

---

## 21. 交付标准

开发完成后 Agent 应提供：

```text
修改的文件
新增的文件
运行命令
访问地址
已完成范围
暂未实现范围
已知限制
浏览器验收结果
下一轮建议
```

不得声称尚未测试的功能已经完成。

不得把控制台无报错等同于视觉验收完成。
