# AUREN

AUREN 是一个连接探索档案、当前任务与未来跨世界服务的公共基础设施原型。当前产品范围是 `Lunar System 1.0`：以地月系统为核心的双语、响应式、概念型前端体验。

## 开发

```text
npm run dev
npm run build
```

生产构建由 `scripts/prepare-static.mjs` 整理为 Sites 所需的 `dist/` 包装。`.openai/hosting.json` 绑定现有 AUREN Foundation Demo，不要创建新的 Sites 项目。

## 目录职责

```text
design/                 唯一设计与产品标准；原型和视觉参考仅供对照
public/assets/          网站运行时实际使用或保留的正式视觉素材
scripts/                构建与托管准备脚本
src/app/                Next.js 页面、路由与全局样式
src/components/         按内容、布局、动效、主题和 UI 分类的共享组件
src/content/            未来内容包的扩展约定
src/hooks/              跨页面 React hooks
src/lib/                路由、配置、内容模型、国际化与动效基础设施
.agents/                项目本地 GSAP 开发规范，不进入生产包
.openai/                Sites 托管配置
```

`.next/`、`out/` 和 `dist/` 都是可重新生成的构建目录，不属于源代码。`node_modules/` 是本地依赖，不纳入 Git。

## 内容入口

完整页面职责、入口与出口见 [design/standards/IA.md](design/standards/IA.md)。内容与现实边界见 [design/standards/CONTENT.md](design/standards/CONTENT.md)，动效与发布约束见 [design/standards/MOTION.md](design/standards/MOTION.md) 和 [design/standards/TECH.md](design/standards/TECH.md)。

## 扩展边界

当前系统注册在 `src/lib/auren-config.ts` 的 `systems` 列表中。未来增加其他天体系统时，应先注册系统与独立 `basePath`，再提供该系统自己的 Explore、Services 与 Network 内容；Company、Journal、语言、主题和信任原则继续作为共享层。未启用系统不得出现在导航中。
