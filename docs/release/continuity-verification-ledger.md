# AUREN Continuity requirement-to-evidence ledger

## Release candidate scope

- Candidate: `Lunar System 2.0 RC` / package `2.0.0-rc.1`
- Product boundary: deterministic, local-only, non-operational First Lunar Visit simulation.
- No backend, account, LLM, remote AI, telemetry, booking, payment, eligibility, real operator or sensitive-data workflow.

## Requirement evidence

| Requirement | Implementation evidence | Automated/runtime evidence | Status |
| --- | --- | --- | --- |
| Stable IDs and orthogonal truth | `src/lib/domain/ids.ts`, `truth.ts`, `validators.ts` | `domain-contracts.test.ts`, `validate:continuity` | complete |
| Deterministic reducer and replay | `src/lib/journey/model.ts`, `commands.ts`, `reducer.ts` | `journey-reducer.test.ts` | complete |
| Causal minimal/guided plans | `composer.ts`, `handover.ts`, `result.ts` | composer unit tests and manual E2E | complete |
| Versioned local-only continuity | `serialization.ts`, `migrations.ts`, `storage.ts` | storage unit tests, browser reload/corrupt tests | complete |
| First Lunar Visit vertical slice | Journey components and scoped CSS | manual matrix and 21-state experience matrix | complete |
| My AUREN resume/export/delete | local center, resume cards, controls | My AUREN E2E | complete |
| Unified AI/manual entry | `intent-adapter.ts`, `workflow.ts`, AIRouter | parity/privacy/context E2E | complete |
| Read-only Network/Service context | `journey-context-card.tsx` | Network/Service round-trip E2E | complete |
| Bilingual/theme/motion/responsive/a11y | providers, Journey CSS/copy/focus handling | 1440/1024/390, EN/ZH, day/night, full/reduced/static, keyboard/no-JS matrix | complete |
| Full public-route and legacy safety | sitemap, StaticLink, legacy redirect, Sites worker | 44 discovered routes × 2 languages, five redirects × 2 languages, 20 deterministic cold loads, RSC worker test | complete |
| Static Sites package | `scripts/prepare-static.mjs` | exact artifact validator and worker fetch test | complete |
| Formative research | research script/template/status | requires five real participants; no automated substitute | pending external input |
| Production deployment | existing `.openai/hosting.json` binding | requires clean pushed full SHA and user authorization | pending external input |

## Unified verification command

`npm run verify` performs Atlas check, TypeScript, 78 unit/contract tests, 53-page static build, Continuity validation, nine Playwright E2E tests, and knowledge consistency.

The research and release rows remain pending until their explicit external gates are satisfied; this ledger must not be edited to imply otherwise.
