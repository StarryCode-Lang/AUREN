---
type: "query"
date: "2026-08-13T07:36:41.479907+00:00"
question: "How should the AUREN repository be reorganized without changing the website?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["StaticLink", "useLang", "ContentStatus", "JOURNEY_STAGES", "SITE_ROUTES"]
---

# Q: How should the AUREN repository be reorganized without changing the website?

## Answer

Keep Next.js route folders and stable cross-cutting seams, but centralize five content models under src/content, three global state providers under src/components/providers, home-only components under src/components/home, and shared badges/header under src/components/ui. Group five legacy routes inside the URL-neutral src/app/(legacy) route group. Inline two single-use helpers and remove their files. Preserve all runtime assets, visual references, StaticLink, motion, theme, i18n, hosting configuration, and public URLs. Delete only rebuildable build outputs and redundant Graphify cache/snapshot/tree artifacts after verification. Validation: typecheck and 53-page build passed; representative before/after DOM was exactly equal and screenshots were pixel-identical; 44 public routes in two languages plus five legacy routes passed after stable language hydration.

## Outcome

- Signal: useful

## Source Nodes

- StaticLink
- useLang
- ContentStatus
- JOURNEY_STAGES
- SITE_ROUTES