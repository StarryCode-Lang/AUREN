# AUREN Lunar System 2.0 — Continuity 分批执行总索引

> 本索引把 [PLAN.md](./PLAN.md) 的完整设计与开发路线拆成 9 次可独立执行的 Agent 任务。`PLAN.md` 仍是产品决策与范围的唯一主规划；本组文档只负责执行拆分，不扩张版本范围。

## 1. 拆分结论

- 总批次：**9 次**。
- 执行单位：每一批对应一次高强度 Codex 开发任务，目标相对工作量为 `0.9–1.1`。
- 顺序：默认严格串行；只有第 7 批可在第 6 批尚未做视觉精修时提前准备，但不能绕过第 1–5 批的领域与纵切结果。
- 每批结束条件：必须有一个可演示边界、自动验证、Atlas/Graphify 记录和明确的下一批输入。
- 停止原则：达到本批演示边界后停止，不顺手实现下一批；未通过本批验收时不得用后续 UI 或补丁掩盖问题。

“大致等量”指工程风险、需要核对的状态组合与验收成本相近，不按文件数平均。纯领域代码的文件较少，但推理和测试强度更高；界面批次文件较多，但不再重新决定领域语义。

## 2. 九批总览

| 批次 | 执行文档 | 单次可演示结果 | 相对工作量 | 依赖 |
| --- | --- | --- | ---: | --- |
| 01 | [基础基线与领域契约](./PLAN-01-FOUNDATION-CONTRACTS.md) | 稳定 ID、正交真实性模型、键控 Network 关系和单测入口成立 | 1.0 | 无 |
| 02 | [Journey 状态引擎](./PLAN-02-JOURNEY-ENGINE.md) | 纯 reducer 可从创建推进到计划，并拒绝非法转换 | 1.0 | 01 |
| 03 | [确定性服务组合](./PLAN-03-SERVICE-COMPOSITION.md) | 两组选择生成结构不同且可解释的计划、交接与 Brief 数据 | 1.0 | 01–02 |
| 04 | [本设备连续性](./PLAN-04-LOCAL-CONTINUITY.md) | Journey 可安全保存、迁移、恢复、导出、删除，损坏数据可降级 | 1.0 | 02–03 |
| 05 | [首条完整纵切](./PLAN-05-VERTICAL-SLICE.md) | 非 AI 手动入口可完成 First Lunar Visit 并得到 Journey Brief | 1.1 | 01–04 |
| 06 | [My AUREN 状态中心](./PLAN-06-MY-AUREN.md) | 离开后能从 My AUREN 继续、复核、导出和删除本设备 Journey | 1.0 | 04–05 |
| 07 | [统一入口与上下文投影](./PLAN-07-UNIFIED-ENTRY-CONTEXT.md) | AI 与手动入口进入同一 schema，Network/Service 能解释当前交接 | 1.0 | 01–05 |
| 08 | [产品界面与体验精修](./PLAN-08-EXPERIENCE-REFINEMENT.md) | 双语、双主题、三种动效和三种视口下信息与操作等价 | 1.1 | 05–07 |
| 09 | [系统验收、研究门槛与发布](./PLAN-09-RELEASE.md) | 自动回归、静态包和发布候选完整；用户研究门槛被诚实记录 | 1.1 | 全部 |

## 3. 依赖图

```mermaid
flowchart LR
  B01["01 基线与领域契约"] --> B02["02 Journey 状态引擎"]
  B02 --> B03["03 服务组合"]
  B03 --> B04["04 本设备连续性"]
  B04 --> B05["05 首条完整纵切"]
  B05 --> B06["06 My AUREN"]
  B05 --> B07["07 统一入口与上下文"]
  B06 --> B08["08 体验精修"]
  B07 --> B08
  B08 --> B09["09 验收与发布"]
```

## 4. 跨批次不可变约束

以下约束适用于九批，不得在单批执行中重新解释：

1. 产品始终是明确标记的模拟体验，不提供现实预订、价格、班次、座位、资格、运力或安全保证。
2. 不引入后端、数据库、登录、Server Actions、LLM、Agent backend、实时抓取或跨设备同步。
3. Journey 状态只包含 stable IDs、枚举选择、确认和派生结果；不保存 AI 原始文本、翻译字符串或敏感信息。
4. Local store 是跨完整页面导航的真相来源；React Context 只能是当前页面投影缓存。
5. AI 只把输入分类为确定性 command 或预填参数，不生成事实、路线、资格或结果。
6. 继续使用静态 App Router、`output: "export"`、`StaticLink` 和现有 Sites 项目；不新增运行时 session 路由。
7. 保留 Moon White / Orbital Night、双语、Full / Reduced / Static Motion 和当前视觉语言。
8. 新工作流界面使用 scoped CSS；不全面重写 `src/app/globals.css`，不做 SaaS dashboard、游戏 HUD 或假遥测。
9. `design/visual-references/` 只作为视觉语言参考，不作为页面清单或功能规范。
10. 每批只修改该批需要的文件；不得顺手清理已有未提交工作或恢复已删除的 design 标准文档。

## 5. 每批统一启动协议

执行任一批次的 Agent 必须先完成：

1. 阅读 `AGENTS.md`、`docs/PLAN.md`、本索引、当前批文档。
2. 阅读 `docs/project-atlas/README.md` 与 `catalog.json`。
3. 运行 `graphify reflect --if-stale` 并阅读 `graphify-out/reflections/LESSONS.md`。
4. 对本批问题先执行一次受限 `graphify query`，再核对当前源码；不得只凭本计划或图谱断言功能存在。
5. 检查 `git status --short` 和相关 diff。当前仓库若仍有前序整理的未提交改动，必须保留并确认本批不会混入或覆盖它们。
6. 读取上一批新增的领域类型、测试和 Atlas activity；如果上一批验收未通过，停止继续向后实现。

## 6. 每批统一收尾协议

代码批次至少执行：

```text
npm run test:unit        # 从第 01 批建立后可用
npm run typecheck
npm run build
```

涉及交互的批次还要完成当前文档指定的浏览器检查。结束前统一执行：

```text
graphify update .
node scripts/project-atlas.mjs log --type <类型> --summary "<本批真实结果>" --status <状态> --files <本批文件>
graphify save-result --question "<本批问题>" --answer "<可复用结论>" --type query --outcome useful
npm run knowledge:check
```

如果图谱因预期删除而缩小，先确认删除范围，再遵循 Project Atlas 文档的 `--force` 规则。不要为了通过检查伪造 Atlas 状态。

每批交付说明必须包含：

- 实际完成与未完成项。
- 修改文件清单。
- 自动测试与浏览器验证证据。
- 当前 Git 状态；不得把用户原有改动说成自己完成。
- 下一批可以依赖的稳定接口。
- 尚未解决但不阻塞的风险。

## 7. 完整需求追踪

| `PLAN.md` 需求 / Epic | 主负责批次 | 最终验证批次 |
| --- | --- | --- |
| Stable IDs、truth axes、Network keyed relations | 01 | 09 |
| JourneySession / Plan / Step / Event / reducer | 02 | 09 |
| 确定性 scenario composer、service requirements、handover、result | 03 | 09 |
| Versioned local store、migration、reset、export | 04 | 06、09 |
| First Lunar Visit 从入口到 Journey Brief | 05 | 08、09 |
| My AUREN 继续、复核、导出、删除 | 06 | 08、09 |
| AI 与非 AI 进入同一 flow | 07 | 09 |
| Network 对当前 handoff 的上下文解释 | 07 | 09 |
| Journey Rail、Decision、Boundary、Ledger、Brief 等 primitives | 05–08 | 08、09 |
| 双语、主题、响应式、动效、键盘和无脚本等价 | 08 | 09 |
| Unit / contract / E2E、内容 validator、44 路由回归、Sites 包 | 09 | 09 |
| 5 人形成性测试与停止条件 | 09（外部协作门槛） | 发布决策 |

## 8. 批次间提交建议

提交不是默认授权动作；只有当前执行请求明确要求时才创建 commit。推荐边界如下：

```text
chore(baseline): close v1 cleanup and knowledge baseline
feat(journey-domain): define ids truth axes and contracts
feat(journey-state): add deterministic session reducer
feat(journey-composition): compose service handovers and brief data
feat(journey-store): add versioned local continuity
feat(journey-slice): ship first lunar visit vertical slice
feat(my-auren): add local journey controls
feat(journey-entry): unify intent commands and context projections
style(journey): refine continuity interface states
test(journey): harden continuity truth and static release
```

不要把当前 V1 文件整理、2.0 领域契约和发布变更压进同一个提交。

## 9. 何时停止整个 2.0 方向

任一批次发现以下条件时，应停止后续开发并回到 `PLAN.md` 的产品假设，而不是继续装饰：

- 选择只改变文案，不改变服务组合、责任链或 Brief 结构。
- 用户不能立即判断这是模拟而非现实预订。
- My AUREN 主要表现为账户 dashboard，而不是本设备 Journey 控制。
- AI 输出开始成为事实或状态真相来源。
- 为实现单场景而必须引入后端、真实身份或敏感数据。
- 结果最终只是一张漂亮票证，无法解释系统、交接和选择影响。

## 10. 完成定义

九批全部完成不自动等于“产品假设已验证”。完成状态分三层：

1. **Engineering complete**：自动测试、静态构建、跨状态体验和 Sites 包通过。
2. **Research complete**：至少 5 名测试用户完成形成性测试，结果被如实记录。
3. **Release complete**：用户明确授权发布，使用已推送的完整 commit SHA 保存并部署现有 Sites 项目。

若第 2 或第 3 层缺少外部输入，Agent 必须标记为 pending，不得声称 2.0 已被验证或已发布。

## 11. 当前完成状态（2026-08-24）

- 第 01–09 批的 Engineering 范围均已完成；第 09 批统一验证证据见 `docs/release/continuity-verification-ledger.md`。
- Research pending：形成性测试脚本与记录模板已完成，真实参与者为 0/5，尚未达到至少 4/5 的理解门槛。
- Release pending：候选仍是未提交工作树，没有 pushed full SHA，且没有生产部署授权；未保存或部署 Sites 版本。
