# AUREN UI motion stack

This project uses a small, intentional layer over the following upstream projects:

- [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) — utility styling and design tokens.
- [shadcn/ui](https://github.com/shadcn-ui/ui) — copy-owned accessible primitives in `src/components/ui`.
- [Motion](https://github.com/motiondivision/motion) — React state transitions and page transitions.
- [GSAP](https://github.com/greensock/GSAP) — timeline-driven and scroll-linked motion.
- [GSAP Skills](https://github.com/greensock/gsap-skills) — installed for Codex with `npx skills add https://github.com/greensock/gsap-skills`; use the relevant `SKILL.md` as guidance, not as a runtime dependency.

## Which tool to use

Use CSS/Tailwind for static layout, responsive states, hover/focus, and reduced-motion-safe transitions.

Use Motion for component state changes, presence, route transitions, and small React-owned interactions.

Use GSAP for coordinated timelines, scroll progress, and effects that need imperative control. In React, use `useGSAP()` with a component scope so timelines and ScrollTriggers are reverted on update and unmount.

Do not use both Motion and GSAP for the same property in the same interaction. Keep `transform` and `opacity` ownership clear.

## AUREN constraints

- Prefer `transform` and `opacity`; avoid layout animation.
- Respect `useMotionMode()` and `prefers-reduced-motion`.
- Do not lock scrolling or add long intro sequences.
- Motion is enhancement only: content and controls must work without it.
- Keep concept/simulation labels visible where relevant.

## Existing entry points

- `src/components/motion/motion-mode.tsx` — full/reduced/static capability mode.
- `src/components/motion/page-transition.tsx` — Motion route transition.
- `src/components/motion/lunar-reveal.tsx` — GSAP + ScrollTrigger content, orbit, and Earth reveal over a static lunar-surface texture.
- `src/components/motion/fade-reveal.tsx` — native IntersectionObserver reveal.
- `src/components/ui/button.tsx` — shadcn-style, copy-owned primitive.
- `src/lib/utils.ts` — `cn()` for Tailwind class composition.

## Example pattern

```tsx
const root = useRef<HTMLElement>(null);
const mode = useMotionMode();

useGSAP(() => {
  if (mode !== "full") return;
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: root.current, start: "top 80%" },
  });
  timeline.from("[data-reveal-item]", {
    y: 16,
    autoAlpha: 0,
    stagger: 0.08,
  });
}, { scope: root, dependencies: [mode], revertOnUpdate: true });
```

The reference repositories are intentionally documented as upstream sources rather than vendored into the app. Dependencies remain managed by `package.json` and `package-lock.json`.
