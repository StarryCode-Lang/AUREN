# Graph Report - AUREN  (2026-08-14)

## Corpus Check
- 122 files · ~39,332 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 831 nodes · 1581 edges · 73 communities (63 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `825cfd1f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- result.ts
- layout.tsx
- 第 01 批：基础基线与领域契约
- Continuity Nine-batch Execution Index
- AUREN Agent Instructions
- 第 09 批：系统验收、研究门槛与发布
- compilerOptions
- network/page.tsx
- 第 08 批：产品界面、响应式与可访问性精修
- records.ts
- truth.ts
- 第 02 批：Journey 状态引擎
- 第 05 批：First Lunar Visit 首条完整纵切
- dependencies
- project-atlas.mjs
- 第 07 批：统一入口与 Journey 上下文投影
- Q: Complete PLAN-01-FOUNDATION-CONTRACTS.md
- 第 04 批：本设备连续性与安全恢复
- 第 06 批：My AUREN 本设备状态中心
- @mdx-js/react
- commands.ts
- AUREN Next Major Version Proposal
- scripts
- Q: How is PLAN 02 deterministic Journey state implemented and handed to Batch 03?
- devDependencies
- 11. Epics
- 14. Route / Component / Data Impact
- 15. Development Order
- 16. Acceptance Criteria
- useLang
- 5. Candidate Futures
- 10. Scope
- 2. Current Baseline
- Q: 如何为 AUREN 建立可长期维护的项目索引
- Q: What should AUREN build as its next major version after Lunar System 1.0?
- Q: How should the AUREN repository be reorganized without changing the website?
- Q: How should AUREN Lunar System 2.0 Continuity be split into roughly equal single-Agent implementation batches?
- package.json
- 4. Current Product Bottleneck
- 9. User Experience
- Q: AUREN 当前有哪些目录可以安全清理
- Q: AUREN 主目录哪些文件可以合并或清理
- 13. Architecture Changes
- 19. Version After This
- next.config.ts
- robots.ts
- mdx.d.ts
- model.ts
- 第 03 批：确定性服务组合与交接
- next-env.d.ts
- react
- react-dom
- typescript
- postcss.config.mjs
- reducer.ts
- AUREN Lunar System 2.0 — Continuity 分批执行总索引
- journey-composer.test.ts
- i18n.ts
- composer.ts
- site-map.ts
- journey-reducer.test.ts
- language-provider.tsx
- lunar-backdrop.tsx
- theme-provider.tsx
- Q: How does PLAN 03 deterministically compose First Lunar Visit plans and hand them to local continuity?
- motion

## God Nodes (most connected - your core abstractions)
1. `useLang()` - 59 edges
2. `t()` - 39 edges
3. `localize()` - 23 edges
4. `StaticLink()` - 22 edges
5. `AUREN Next Major Version Proposal` - 22 edges
6. `compilerOptions` - 18 edges
7. `SITE_ROUTES` - 17 edges
8. `reduceJourneyEvent()` - 16 edges
9. `useMotionMode()` - 15 edges
10. `PageHeader()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `successful()` --calls--> `composeJourneyPlan()`  [EXTRACTED]
  tests/unit/journey-composer.test.ts → src/lib/journey/composer.ts
- `validateParameters()` --indirect_call--> `options()`  [INFERRED]
  src/lib/journey/composer.ts → src/lib/journey/scenarios.ts
- `composeJourneyPlan()` --calls--> `createJourneyResult()`  [EXTRACTED]
  src/lib/journey/composer.ts → src/lib/journey/result.ts
- `dispatchJourneyCommand()` --calls--> `reduceJourneyEvent()`  [EXTRACTED]
  src/lib/journey/commands.ts → src/lib/journey/reducer.ts
- `generateMetadata()` --calls--> `getSectionPage()`  [EXTRACTED]
  src/app/company/[slug]/page.tsx → src/content/sections.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Continuity Nine-batch Delivery Chain** — docs_plan_01_foundation_contracts_baseline_and_domain_contracts, docs_plan_02_journey_engine_deterministic_journey_state_engine, docs_plan_03_service_composition_deterministic_service_composition, docs_plan_04_local_continuity_versioned_local_continuity, docs_plan_05_vertical_slice_first_lunar_visit_vertical_slice, docs_plan_06_my_auren_my_auren_local_journey_center, docs_plan_07_unified_entry_context_unified_entry_and_context_projections, docs_plan_08_experience_refinement_continuity_interface_refinement, docs_plan_09_release_system_hardening_research_and_release [EXTRACTED 1.00]

## Communities (73 total, 10 thin omitted)

### Community 0 - "result.ts"
Cohesion: 0.09
Nodes (30): JourneyRouteId, JourneyStageId, NETWORK_NODE_IDS, NetworkNodeId, ScenarioId, SERVICE_IDS, ServiceId, TruthDescriptor (+22 more)

### Community 1 - "layout.tsx"
Cohesion: 0.12
Nodes (23): inter, metadata, viewport, Nav(), MODES, ThemeSwitch(), FadeReveal(), PageTransition() (+15 more)

### Community 2 - "第 01 批：基础基线与领域契约"
Cohesion: 0.15
Nodes (13): 交接给第 02 批, 启动前事实, 建议浏览器抽检, 必须完成, 技术约束, 推荐提交边界, 推荐文件边界, 明确不做 (+5 more)

### Community 3 - "Continuity Nine-batch Execution Index"
Cohesion: 0.15
Nodes (26): Baseline and Domain Contracts, Batch 02 Journey Engine Handoff, Completed Batch 01 Contract, Domain Validators and Contract Tests, Keyed Service to Network Dependencies, Orthogonal Truth Axes, Shared Canonical Contracts Prevent Semantic Drift, Stable Domain IDs (+18 more)

### Community 4 - "AUREN Agent Instructions"
Cohesion: 0.08
Nodes (22): 1. 当前项目, 2. 当前事实来源, 3. 当前产品范围, 4. 工程原则, 5. 视觉边界, 6. 内容与真实性, 7. 验收, 8. 发布与清理 (+14 more)

### Community 5 - "第 09 批：系统验收、研究门槛与发布"
Cohesion: 0.08
Nodes (24): E2E-01 手动完整 Journey, E2E-02 选择因果性, E2E-03 连续性, E2E-04 AI 统一入口与隐私, E2E-05 My AUREN 控制, E2E-06 损坏数据, E2E-07 静态与无脚本, Engineering complete (+16 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (24): DOM, DOM.Iterable, ES2020, src, compilerOptions, allowJs, allowSyntheticDefaultImports, baseUrl (+16 more)

### Community 7 - "network/page.tsx"
Cohesion: 0.16
Nodes (21): copy, JourneyPage(), copy, copy, copy, CompanyOverview(), JournalArticleShell(), AssetImage() (+13 more)

### Community 8 - "第 08 批：产品界面、响应式与可访问性精修"
Cohesion: 0.12
Nodes (17): 1024, 1440, 390, 交接给第 09 批, 前置条件, 可访问性重点, 响应式重点, 必须完成 (+9 more)

### Community 9 - "records.ts"
Cohesion: 0.06
Nodes (43): CompanyDetailPage(), dynamicParams, generateMetadata(), dynamicParams, generateMetadata(), MissionDetailPage(), dynamicParams, ExploreDetailPage() (+35 more)

### Community 10 - "truth.ts"
Cohesion: 0.08
Nodes (35): HabitatServicePage(), IdentityServicePage(), LogisticsPage(), TransitServicePage(), ServiceDetail(), JOURNEY_STAGES, JourneyStage, SERVICE_NETWORK_DEPENDENCIES (+27 more)

### Community 11 - "第 02 批：Journey 状态引擎"
Cohesion: 0.13
Nodes (14): 交接给第 03 批, 关键设计决定, 前置条件, 建议状态与事件, 必须完成, 推荐提交边界, 推荐文件边界, 明确不做 (+6 more)

### Community 12 - "第 05 批：First Lunar Visit 首条完整纵切"
Cohesion: 0.13
Nodes (15): 交接给第 06 / 07 批, 关键交互规则, 前置条件, 必须完成, 推荐提交边界, 推荐文件边界, 明确不做, 有序任务 (+7 more)

### Community 13 - "dependencies"
Cohesion: 0.13
Nodes (15): gsap, @gsap/react, @mdx-js/loader, next, @next/mdx, dependencies, gsap, @gsap/react (+7 more)

### Community 14 - "project-atlas.mjs"
Cohesion: 0.17
Nodes (10): allowedStatuses, catalog, catalogPath, [command = "check", ...args], gitCommit(), graphStats(), registeredRoutes(), root (+2 more)

### Community 15 - "第 07 批：统一入口与 Journey 上下文投影"
Cohesion: 0.13
Nodes (14): AI 边界, 上下文投影边界, 交接给第 08 / 09 批, 前置条件, 必须完成, 推荐提交边界, 推荐文件边界, 明确不做 (+6 more)

### Community 16 - "Q: Complete PLAN-01-FOUNDATION-CONTRACTS.md"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Complete PLAN-01-FOUNDATION-CONTRACTS.md, Source Nodes

### Community 17 - "第 04 批：本设备连续性与安全恢复"
Cohesion: 0.14
Nodes (14): 交接给第 05 批, 前置条件, 存储契约, 安全与隐私不变量, 必须完成, 推荐提交边界, 推荐文件边界, 明确不做 (+6 more)

### Community 18 - "第 06 批：My AUREN 本设备状态中心"
Cohesion: 0.14
Nodes (14): 交接给第 08 / 09 批, 信息架构, 前置条件, 必须完成, 推荐提交边界, 推荐文件边界, 文案边界, 明确不做 (+6 more)

### Community 20 - "commands.ts"
Cohesion: 0.16
Nodes (12): createJourneyEvent(), dispatchJourneyCommand(), eventEnvelope(), JourneyCommand, JourneyEvent, JourneyEventDependencies, JourneySessionV1, JourneyStepState (+4 more)

### Community 21 - "AUREN Next Major Version Proposal"
Cohesion: 0.17
Nodes (12): 12. First Vertical Slice, 17. Risks, 18. What We Deliberately Do Not Build, 1. Executive Decision, 20. Final Roadmap, 3. What Changed Since the Original Plan, 6. Decision Matrix, 7. Recommended Version (+4 more)

### Community 22 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, atlas:check, atlas:update, build, dev, knowledge:check, knowledge:update, test:unit (+3 more)

### Community 23 - "Q: How is PLAN 02 deterministic Journey state implemented and handed to Batch 03?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How is PLAN 02 deterministic Journey state implemented and handed to Batch 03?, Source Nodes

### Community 24 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, playwright, @types/node, @types/react, vitest, playwright, @types/node, @types/react (+1 more)

### Community 25 - "11. Epics"
Cohesion: 0.25
Nodes (8): 11. Epics, Epic 1 — Stable Domain & Truth Contract, Epic 2 — Journey Core, Epic 3 — Deterministic Service Composition, Epic 4 — First Scenario Vertical Slice, Epic 5 — Continuity & My AUREN, Epic 6 — Unified Entry & Product UI, Epic 7 — Trust, Testing & Release

### Community 26 - "14. Route / Component / Data Impact"
Cohesion: 0.29
Nodes (7): 14. Route / Component / Data Impact, AI Router, Components, Domain 与数据, Routes, Truth model, 稳定抽象与可继续存在的技术债

### Community 27 - "15. Development Order"
Cohesion: 0.29
Nodes (7): 15. Development Order, Phase 0 — Baseline and Contract, Phase 1 — Domain Engine, Phase 2 — First Vertical Slice, Phase 3 — Full Continuity, Phase 4 — Product Interface Refinement, Phase 5 — Verification and Release

### Community 28 - "16. Acceptance Criteria"
Cohesion: 0.29
Nodes (7): 16. Acceptance Criteria, 产品能力, 体验质量, 假设验证, 工程质量, 真实性与隐私, 连续性

### Community 29 - "useLang"
Cohesion: 0.21
Nodes (16): ExplorePage(), JournalPage(), MyAurenPage(), NetworkInfrastructurePage(), NetworkPage(), Home(), SERVICE_HREFS, ServicesPage() (+8 more)

### Community 30 - "5. Candidate Futures"
Cohesion: 0.33
Nodes (6): 5. Candidate Futures, A. Continuity Journey, B. Personal AUREN First, C. Contextual AI Operating Layer, D. Living Lunar Knowledge System, E. Multi-world Architecture

### Community 31 - "10. Scope"
Cohesion: 0.40
Nodes (5): 10. Scope, COULD, MUST, NOT NOW, SHOULD

### Community 32 - "2. Current Baseline"
Cohesion: 0.40
Nodes (5): 2. Current Baseline, AUREN 现在是什么, 实际运行验证, 已实现、部分实现、概念化与缺失, 能力层级

### Community 33 - "Q: 如何为 AUREN 建立可长期维护的项目索引"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: 如何为 AUREN 建立可长期维护的项目索引, Source Nodes

### Community 34 - "Q: What should AUREN build as its next major version after Lunar System 1.0?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: What should AUREN build as its next major version after Lunar System 1.0?, Source Nodes

### Community 35 - "Q: How should the AUREN repository be reorganized without changing the website?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How should the AUREN repository be reorganized without changing the website?, Source Nodes

### Community 36 - "Q: How should AUREN Lunar System 2.0 Continuity be split into roughly equal single-Agent implementation batches?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How should AUREN Lunar System 2.0 Continuity be split into roughly equal single-Agent implementation batches?, Source Nodes

### Community 37 - "package.json"
Cohesion: 0.40
Nodes (4): name, private, type, version

### Community 38 - "4. Current Product Bottleneck"
Cohesion: 0.50
Nodes (4): 1. 没有因果状态, 2. 表达能力高于实际能力, 3. 没有连续性, 4. Current Product Bottleneck

### Community 39 - "9. User Experience"
Cohesion: 0.50
Nodes (4): 2.0 目标体验, 9. User Experience, 产品界面语言, 当前体验

### Community 40 - "Q: AUREN 当前有哪些目录可以安全清理"
Cohesion: 0.50
Nodes (3): Answer, Outcome, Q: AUREN 当前有哪些目录可以安全清理

### Community 41 - "Q: AUREN 主目录哪些文件可以合并或清理"
Cohesion: 0.50
Nodes (3): Answer, Outcome, Q: AUREN 主目录哪些文件可以合并或清理

### Community 42 - "13. Architecture Changes"
Cohesion: 0.67
Nodes (3): 13. Architecture Changes, 后端结论, 技术判断

### Community 43 - "19. Version After This"
Cohesion: 0.67
Nodes (3): 19. Version After This, Following Version：Lunar System 2.x — Handover Network, Long-term Architecture

### Community 47 - "model.ts"
Cohesion: 0.11
Nodes (21): DISCLOSURE_PREFERENCES, DisclosurePreference, HANDOFF_PREFERENCES, JOURNEY_ERROR_CODES, JOURNEY_PROFILE_IDS, JOURNEY_SESSION_SCHEMA_VERSION, JOURNEY_SESSION_STATUSES, JourneyConfirmations (+13 more)

### Community 49 - "第 03 批：确定性服务组合与交接"
Cohesion: 0.13
Nodes (15): 交接给第 04 批, 前置条件, 场景锁定, 必须完成, 推荐提交边界, 推荐文件边界, 明确不做, 有序任务 (+7 more)

### Community 60 - "reducer.ts"
Cohesion: 0.32
Nodes (15): append(), completeStage(), duplicateResult(), failure(), hasSameParameters(), hasSimulatedTruth(), initialSteps(), invalidTransition() (+7 more)

### Community 61 - "AUREN Lunar System 2.0 — Continuity 分批执行总索引"
Cohesion: 0.18
Nodes (11): 10. 完成定义, 1. 拆分结论, 2. 九批总览, 3. 依赖图, 4. 跨批次不可变约束, 5. 每批统一启动协议, 6. 每批统一收尾协议, 7. 完整需求追踪 (+3 more)

### Community 62 - "journey-composer.test.ts"
Cohesion: 0.26
Nodes (5): FirstLunarVisitParameters, GUIDED_HANDOFF_PARAMETERS, INCOMPATIBLE_STEWARDSHIP_PARAMETERS, MINIMAL_HANDOFF_PARAMETERS, ROTATION_RESEARCH_PARAMETERS

### Community 64 - "i18n.ts"
Cohesion: 0.15
Nodes (18): AIRouter(), INTENTS, Phase, QUICK_CHIP_KEYS, withRouteState(), intents, RouteGuide(), routeHref() (+10 more)

### Community 65 - "composer.ts"
Cohesion: 0.15
Nodes (19): canonicalUnique(), composeChangeSummary(), composeJourneyPlan(), composeSteps(), disclosureResponsibility(), isKnown(), JOURNEY_COMPOSITION_ERROR_CODES, JourneyChangeImpact (+11 more)

### Community 66 - "site-map.ts"
Cohesion: 0.27
Nodes (3): LegacyRedirect(), PRIMARY_NAV, SITE_ROUTES

### Community 67 - "journey-reducer.test.ts"
Cohesion: 0.21
Nodes (11): JOURNEY_STAGE_IDS, SIMULATED_NON_OPERATIONAL_TRUTH, JourneyPlanReference, LEGAL_JOURNEY_STATUS_TRANSITIONS, NEXT_JOURNEY_STAGE_ID, applyCommand(), dependencies(), FIXTURE_PLAN (+3 more)

### Community 68 - "language-provider.tsx"
Cohesion: 0.24
Nodes (7): getInitialLang(), LangContext, LangCtx, LangProvider(), BRAND_ASSETS, BrandMark(), Props

### Community 69 - "lunar-backdrop.tsx"
Cohesion: 0.39
Nodes (6): clamp(), LunarBackdrop(), orientToScreen(), ensureGsap(), SPATIAL_MOTION_EVENT, SpatialMotionEventDetail

### Community 70 - "theme-provider.tsx"
Cohesion: 0.33
Nodes (6): ResolvedTheme, resolveTheme(), ThemeContext, ThemeContextValue, ThemeMode, ThemeProvider()

### Community 71 - "Q: How does PLAN 03 deterministically compose First Lunar Visit plans and hand them to local continuity?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does PLAN 03 deterministically compose First Lunar Visit plans and hand them to local continuity?, Source Nodes

## Knowledge Gaps
- **393 isolated node(s):** `Answer`, `Outcome`, `Source Nodes`, `JourneyPlanStep`, `JourneyChangeImpact` (+388 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `JOURNEY_STAGES` (4× useful, score=3.951657114)
- `ContentStatus` (3× useful, score=2.951684944)
- `servicePages` (2× useful, score=1.96916266)
- `SITE_ROUTES` (2× useful, score=1.963559016)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AUREN Next Major Version Proposal` connect `AUREN Next Major Version Proposal` to `2. Current Baseline`, `Continuity Nine-batch Execution Index`, `4. Current Product Bottleneck`, `9. User Experience`, `13. Architecture Changes`, `19. Version After This`, `11. Epics`, `14. Route / Component / Data Impact`, `15. Development Order`, `16. Acceptance Criteria`, `PLAN-EXECUTION-INDEX.md`, `5. Candidate Futures`, `10. Scope`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `useLang()` connect `useLang` to `i18n.ts`, `layout.tsx`, `site-map.ts`, `language-provider.tsx`, `network/page.tsx`, `records.ts`, `truth.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Why does `Continuity Nine-batch Execution Index` connect `Continuity Nine-batch Execution Index` to `AUREN Next Major Version Proposal`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **What connects `Answer`, `Outcome`, `Source Nodes` to the rest of the system?**
  _393 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08712121212121213 - nodes in this community are weakly interconnected._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11895161290322581 - nodes in this community are weakly interconnected._
- **Should `AUREN Agent Instructions` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._