# 仓库内容与发布策略

本文件记录 AUREN 仓库“什么会被提交、什么不会提交、为什么”，用于公开仓库发布前后的
可复核审查。它是 [AGENTS.md](../AGENTS.md) 发布与清理规则的补充说明，不改变产品范围。

## 1. 纳入版本控制的内容

| 路径 | 内容 | 说明 |
| --- | --- | --- |
| `src/` | Next.js 页面、组件、内容模型与基础设施 | 唯一的产品源码来源 |
| `public/assets/` | 网站运行时视觉素材 | 站点运行必需，随仓库发布 |
| `docs/` | 设计、治理、发布与研究记录 | 产品语义与事实入口 |
| `scripts/` | 构建、静态打包、校验与清理脚本 | 发布链路的可执行部分 |
| `tests/` | 单元、契约、浏览器与 E2E 测试 | 验收证据 |
| `.github/` | GitHub Actions 工作流 | 权威门禁的自动执行 |
| 根配置文件 | `package.json`、`next.config.ts`、`tsconfig.json` 等 | 构建与类型入口 |

根目录只保留构建与工具链必需的配置；其余文档全部收在 `docs/` 下。

## 2. 不纳入版本控制的内容

| 路径 | 原因 | 影响 | 恢复方式 |
| --- | --- | --- | --- |
| `node_modules/` | 依赖安装产物，体积大且可由 lockfile 重建 | 无 | `npm ci` |
| `.next/`、`out/`、`dist/` | Next.js 构建与静态打包产物 | 无 | `npm run build` |
| `output/` | 界面截图与人工验收证据 | 无 | 重新执行浏览器验收脚本 |
| `test-results/`、`playwright-report/`、`coverage/` | 测试运行产物 | 无 | 重新执行测试 |
| `.codex/` | 已退役的 Graphify Skill 与 Hook，已从本机删除 | 不影响构建与门禁 | 需要时重新安装 |
| `.agents/` | 本机安装的 GSAP 开发规范与其清单（`.agents/skills-lock.json`） | 不影响构建 | 重新安装对应 Skill |
| `.openai/` | 平台托管绑定，见下方说明 | 不影响构建 | 见下方说明 |
| `graphify-out/` | 本机分析工具的产物 | 不影响构建 | 本机工具重新生成 |
| `design/visual-references/` | 内部视觉语言参考图（18 张，约 59 MB），不是产品需求或运行时素材 | 公开仓库不含参考图 | 由项目维护者单独留存 |
| `.env`、`.env.*` | 可能包含凭据 | 公开仓库不含任何环境变量文件 | 自行创建 |

排除规则集中在 `.gitignore`。

### Sites 托管绑定（推送前必读）

`.openai/hosting.json` 只声明托管绑定，不是产品源码，因此不入库；文件本身仍保留在本机。
它绑定的是现有 AUREN Foundation Demo：

```json
{
  "project_id": "appgprj_6a62eda8cccc8191888b82beac4e34cd",
  "framework": "static",
  "build_command": "npm run build",
  "output_dir": "dist"
}
```

该文件仍然留在本机，只是被 `.gitignore` 排除。**因为它不在版本控制中，向 `sites` 远端推送会
一并删除远端的绑定。** 若要保存 Sites 版本或部署，按下面的顺序临时纳入提交：

```text
git add -f .openai/hosting.json
git commit -m "chore(sites): bind hosting project"
git push sites main
git rm --cached .openai/hosting.json
```

本仓库的静态构建产物 `dist/.openai/hosting.json` 由 `scripts/prepare-static.mjs` 直接生成为 `{}`，
不受影响。

### 已删除的仓库内容

| 删除项 | 原因 | 结论保留在 |
| --- | --- | --- |
| `docs/PLAN-01` 到 `docs/PLAN-09`、`docs/PLAN-EXECUTION-INDEX.md` | 九批执行计划已全部完成，保留会让过期计划被当成当前需求 | [PLAN.md](PLAN.md)、[发布台账](release/continuity-verification-ledger.md)、Atlas 活动记录 |
| `scripts/knowledge.mjs` | 知识门禁收敛为单一索引，直接调用 Project Atlas | `scripts/project-atlas.mjs` |
| `.codex/`、`.openai/`、`.graphifyignore`、`skills-lock.json` | 本机工具状态与平台绑定，不是产品源码 | 本机文件仍在磁盘上；`.codex/` 与 `.graphifyignore` 已删除 |

## 3. 敏感信息边界

- 仓库不包含任何密钥、令牌、证书、真实账户数据或身份信息。
- 托管绑定只声明 `project_id`、`framework`、`build_command` 和 `output_dir`，不含访问凭据。
- Journey 与 My AUREN 的运行数据只保存在访问者浏览器本地存储中，不写入仓库、URL、日志或分析系统。
- AI 入口不保存用户原始输入，只写入白名单内的确定性参数。

## 4. 发布分层

工程完成不等于产品假设已被验证，也不等于生产发布已获授权。三层状态分别记录：

| 层级 | 当前状态 | 依据 |
| --- | --- | --- |
| Engineering | 完成 | `npm run verify`：类型检查、单元与契约测试、静态构建、Continuity 校验、E2E |
| Research | 未完成 | 形成性测试 0/5 名真实参与者，见 `docs/research/continuity-research-status.json` |
| Release | 部分完成 | 源码已发布到 GitHub 公开仓库（SHA 见 §6）；生产部署仍需用户明确授权 |

生产部署、真实预订与支付、真实账户与身份认证、健康数据处理、现实遥测和机构合作
均不在当前范围内，且不得以任何形式被声明为已具备。

## 5. 工具前置条件

| 工具 | 是否必需 | 缺失时的行为 |
| --- | --- | --- |
| Node.js ≥ 24 与 npm | 必需 | 无法安装依赖、构建与测试 |
| Playwright Chromium | E2E 必需 | `npm run test:e2e` 无法运行；CI 中由 `npx playwright install --with-deps chromium` 安装 |
| Graphify CLI | 不属于仓库 | 完全不需要；知识门禁只校验 Project Atlas |
| GSAP 开发 Skill（`.agents/`） | 本机可选 | 只影响 AI 辅助开发，不影响构建 |

知识索引只有一套：`npm run knowledge:update` 同步 Project Atlas，`npm run knowledge:check`
校验它。Graphify 的配置、Skill 与产物都不在仓库内，也不参与门禁。

## 6. 历史记录发布决定

本次发布推送**完整 Git 历史**，而不是只推送当前快照。依据：

- 历史中从未提交过 `.env`、`.env.*`、`node_modules/`、`.next/`、`out/`、`dist/`、`output/`
  或 `design/visual-references/`；`git log --all --name-only --diff-filter=A` 可复核。
- 对全历史 `git log -p` 执行凭据模式扫描（GitHub / OpenAI / AWS / npm / Slack 令牌、
  JWT、私钥块、赋值型 secret），命中数为 0。
- 历史最大对象为 `public/assets/` 下的站点素材（约 6.7 MB 以内），仓库体积可控。

历史中包含已删除的 `design/standards/`、`design/README.md`、`.superdesign/`、九批执行计划和
旧目录结构。这些只是过程记录，**不是当前需求来源**；当前事实来源见 `AGENTS.md` §2。

### 发布记录

| 项 | 值 |
| --- | --- |
| 远程仓库 | `https://github.com/StarryCode-Lang/AUREN` |
| 分支 | `main` |
| 发布 commit SHA | `59f117604e2806d471524ece526cb6388dcd8acc` |
| 许可证 | MIT |
| 形成性用户研究 | 0/5，未完成 |
| 生产部署 | 未授权，未执行 |

该 SHA 的树在本地通过了 `npm run verify`，其 GitHub Actions 运行 `47053873245` 结论为
`success`。记录该 SHA 的提交本身只改发布记录、不改产品源码，因此记录的 SHA 仍是 `main`
的祖先而非 HEAD。发布时必须使用一个真正已推送到 `main` 的完整 SHA，通常是当时的
`main` HEAD。

## 7. 复核方式

```text
git ls-files              # 实际入库文件
git status --ignored      # 本地被排除内容
npm run knowledge:check   # Project Atlas 一致性
npm run verify            # 完整工程门禁
```
