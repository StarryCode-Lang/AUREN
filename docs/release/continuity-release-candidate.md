# AUREN Lunar System 2.0 RC handoff

## Baseline

- Baseline HEAD before PLAN 04–09 work: `2bf1c659088ee35c1ba7a40cade74bfac5f528a4` (`main`).
- Candidate source version: `2.0.0-rc.1` / `Lunar System 2.0 RC`.
- Runtime: Node `v24.16.0`, npm `12.0.1`.
- Generated public sitemap: 44 canonical routes; language alternates are tested for EN and ZH.
- Static build: 53 generated Next routes; 518 files in `out` at the captured baseline.
- Existing Sites project remains bound by `.openai/hosting.json`; no new project was created.

## Worktree and commit state

The release candidate is intentionally uncommitted because the user did not authorize a commit, push, Sites version save, or deployment. The worktree contains the complete PLAN 04–09 implementation and generated knowledge updates. Therefore:

- candidate commit SHA: **not available**;
- pushed full SHA: **not available**;
- production deployment: **not authorized and not attempted**.

Do not substitute the baseline HEAD for the candidate SHA. Before release, review the exact dirty diff, create an authorized commit, push it, and use the resulting full SHA.

## Engineering evidence

- `npm run verify` is the canonical release command.
- It includes typecheck, 78 unit/contract tests, static build, contract validator, nine Playwright E2E tests, full sitemap regression, five legacy redirects, 20 cold loads, Sites worker/RSC behavior, and knowledge checks.
- `dist/client`, `dist/server/index.js`, and exact `dist/.openai/hosting.json = {}` are required and validated.
- UI evidence is generated under ignored `output/continuity-final/`; source-of-truth assertions remain in tests.

## External gates

### Research

Pending. No real participant was invented. Use the script and template under `docs/research/`; at least 5 real participants and 4 complete passes are required, with all stop signals and counterexamples retained.

### Release

Pending. Required sequence after user authorization:

1. review and commit the exact candidate scope;
2. push and record the full commit SHA;
3. rerun `npm run verify` from that SHA;
4. save a Sites version against the existing AUREN Foundation Demo;
5. deploy only with explicit user authorization;
6. cold-smoke the production URL, clean routes, language links, Journey/My AUREN, and `_rsc` behavior;
7. update release status with the actual version, SHA, deployment result and production evidence.

Engineering, Research and Release are separate completion layers. A green automated suite never changes the latter two to complete.
