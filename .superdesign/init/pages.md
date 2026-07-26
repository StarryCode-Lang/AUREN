# Page dependency trees

## `/` — Home Page

Entry: `src/app/page.tsx`

Dependencies:

- `src/components/ai/AIRouter.tsx`
  - `src/components/ai/AIRouter.module.css`
  - `src/lib/router.ts`
  - `src/hooks/use-lang.tsx`
  - `src/lib/i18n.ts`
- `src/components/sections/concept-badge.tsx`
  - `src/hooks/use-lang.tsx`
  - `src/lib/i18n.ts`
- `src/components/sections/safety-trust.tsx`
  - `src/components/sections/concept-badge.tsx`
  - `src/lib/site-map.ts`
- `src/components/sections/final-cta.tsx`
  - `src/components/sections/concept-badge.tsx`
  - `src/lib/site-map.ts`
- `src/lib/site-map.ts`
- `src/app/globals.css`

Shared shell:

- `src/app/layout.tsx`
  - `src/components/layout/nav.tsx`
  - `src/components/layout/footer.tsx`
  - `src/components/motion/fade-reveal.tsx`
  - `src/hooks/use-lang.tsx`

## Other key pages

- `/explore` → `src/app/explore/page.tsx`
- `/services` → `src/app/services/page.tsx`
- `/network` → `src/app/network/page.tsx`
- `/journal` → `src/app/journal/page.tsx`

All rely on `src/app/layout.tsx` and `src/app/globals.css`.
