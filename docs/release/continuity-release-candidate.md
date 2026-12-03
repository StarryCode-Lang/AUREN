# AUREN Lunar System 2.0 RC handoff

## Baseline

- Baseline HEAD before PLAN 04–09 work: `2bf1c659088ee35c1ba7a40cade74bfac5f528a4` (`main`).
- Candidate source version: `2.0.0-rc.1` / `Lunar System 2.0 RC`.
- Runtime: Node `v24.16.0`, npm `12.0.1`.
- Generated public sitemap: 44 canonical routes; language alternates are tested for EN and ZH.
- Static build: 53 generated Next routes; 518 files in `out` at the captured baseline.
- Existing Sites project remains bound by `.openai/hosting.json`; no new project was created.

## Worktree and commit state

The release candidate source is prepared for publication to the public GitHub repository
`https://github.com/StarryCode-Lang/AUREN` on the `main` branch, including the repository-wide
cleanup, ignore rules and documentation work. The publication itself is still pending in this
working tree: no commit has been created and nothing has been pushed yet.

- candidate commit SHA: **not yet available**;
- pushed full SHA: **not yet available**;
- production deployment: **not authorized and not attempted**.

After an authorized commit and push, the resulting full SHA must be written back into
`docs/release/continuity-release-status.json` and `docs/repository-policy.md`. Until that
back-fill happens, this document must not claim that the source has been published.

Publishing the source to GitHub is not a Sites deployment. Saving a Sites version and deploying
still require explicit user authorization and must use the pushed full SHA of the release
candidate, not the baseline HEAD.

## Engineering evidence

- `npm run verify` is the canonical release command.
- It includes typecheck, 78 unit/contract tests, static build, contract validator, nine Playwright E2E tests, full sitemap regression, five legacy redirects, 20 cold loads, Sites worker/RSC behavior, and knowledge checks.
- `dist/client`, `dist/server/index.js`, and exact `dist/.openai/hosting.json = {}` are required and validated.
- UI evidence is generated under ignored `output/continuity-final/`; source-of-truth assertions remain in tests.

## External gates

### Research

Pending. No real participant was invented. Use the script and template under `docs/research/`; at least 5 real participants and 4 complete passes are required, with all stop signals and counterexamples retained.

### Release

Source publication is pending. Deployment remains pending as well. Required sequence
after user authorization:

1. create the authorized commit and push it to `main`;
2. record the pushed full SHA in the release status file and the repository policy;
3. rerun `npm run verify` from that SHA;
3. save a Sites version against the existing AUREN Foundation Demo;
4. deploy only with explicit user authorization;
5. cold-smoke the production URL, clean routes, language links, Journey/My AUREN, and `_rsc` behavior;
6. update release status with the actual version, SHA, deployment result and production evidence.

Engineering, Research and Release are separate completion layers. A green automated suite never changes the latter two to complete.
