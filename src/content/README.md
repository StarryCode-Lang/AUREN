# Content extension boundary

Current V1 structured records live in `src/lib/content.ts`, section-page copy lives in `src/lib/section-pages.ts`, and Journal bodies live beside their routes under `src/app/journal/`.

When a second world system is approved, add its content as a self-contained package here instead of extending Lunar arrays with unrelated destinations:

```text
src/content/<system-id>/
├── explore.ts
├── services.ts
├── network.ts
└── routes.ts
```

Every package must preserve bilingual text, truth-status labels, sources where facts are used, and an explicit system registration in `src/lib/auren-config.ts`. Empty future-system folders should not be committed.
