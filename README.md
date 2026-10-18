# AUREN

AUREN 是一个连接探索档案、当前任务与未来跨世界服务概念的公共基础设施原型。当前工作树为 `Lunar System 2.0 RC`：以地月系统为主题的双语、响应式、概念型前端发布候选；生产发布仍需真实用户研究、已推送完整 SHA 与用户授权。

## 当前能力

- Moon White / Orbital Night 主题
- 中文与英文界面
- 首页 AI 规则路由入口
- Explore、Services、Network、Company、Journal、Journey 和 My AUREN
- 确定性 First Lunar Visit Journey、责任交接与本设备恢复/导出/删除
- 探索档案与当前任务记录
- 桌面、平板和移动端适配
- Reduced Motion 与静态降级
- OpenAI Sites 静态发布

网站不提供真实预订、支付、账户、身份认证、健康数据处理、地月运输、月球居住或物流服务。未来服务页面均属于概念或模拟体验。

## 开发

```text
npm run dev
npm run typecheck
npm run build
npm run verify
```

生产构建由 `scripts/prepare-static.mjs` 整理为 Sites 使用的 `dist/` 包装。`.openai/hosting.json` 已绑定现有 AUREN Foundation Demo。

## 本地运行

删除 Sites 后，网站仍可完全从本仓库运行，不需要托管服务。Windows 上可双击根目录的 `start-local.cmd`；也可以在项目目录运行：

```text
npm run local
```

首次在一台新电脑上运行时，先安装 Node.js 24，然后执行 `npm ci`。本地构建完成后，在浏览器打开 `http://127.0.0.1:4173`；保持命令窗口开启，按 `Ctrl+C` 停止。

`npm run local` 会重新生成静态站点再启动，适合日常使用。若源码没有变化且 `dist/client` 已存在，可用 `npm run local:serve` 直接启动现有成品。Journey 与 My AUREN 数据仍只保存在当前浏览器的本地存储中。

## 目录职责

```text
design/visual-references/  保留的视觉语言参考，不是产品需求文档
docs/project-atlas/        项目语义、功能状态与开发进度索引
graphify-out/              自动生成的代码关系图与查询记忆
public/assets/             网站运行时视觉素材
scripts/                   构建与托管准备脚本
src/app/                   Next.js 页面、路由与全局样式
src/components/            页面组件、布局、全局 Provider、动效和 UI 原语
src/content/               记录、栏目、服务、Journey 与页面关系内容
src/lib/                   系统配置、国际化、路由和动效基础设施
.agents/                   项目本地 GSAP 开发规范
.codex/                    项目本地 Graphify Skill 与 Hook
.openai/                   Sites 托管配置
```

`.next/`、`out/` 和 `dist/` 是可重新生成的构建目录，不属于源代码。`node_modules/` 是本地依赖，不纳入 Git。

## 当前事实来源

- 项目范围与开发约束：[AGENTS.md](AGENTS.md)
- 系统配置：`src/lib/auren-config.ts`
- 页面路由：`src/lib/site-map.ts`
- 探索与任务内容：`src/content/records.ts`
- 双语界面文案：`src/lib/i18n.ts`
- 服务内容：`src/content/services.ts`
- 页面关系：`src/content/relations.ts`

`design/` 不再保存产品标准或 HTML 原型，只保留视觉参考图片。新增需求以用户最新明确指令和当前实现为准。

## 项目知识索引

Project Atlas 位于 `docs/project-atlas/`，记录功能语义、状态、事实入口和任务进度；Graphify 位于 `graphify-out/`，自动生成导入、调用和影响关系。开始与结束每个任务时遵循 [Atlas 协议](docs/project-atlas/README.md)。

```text
npm run atlas:update
npm run knowledge:update
npm run knowledge:check
```

## 发布

发布前运行 `npm run verify`，确认静态页面生成成功，并检查：

```text
dist/client
dist/server/index.js
dist/.openai/hosting.json
```

Sites 版本必须使用已经推送到项目源仓库的完整 commit SHA。
