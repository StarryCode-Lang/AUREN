# Theme

## Token summary

| Token | Value / rule |
|---|---|
| Moon White | `#F7F5F2`; default background and day-side lunar state |
| Graphite | `#1C1C1E`; primary text and night state |
| Orbit Blue | `#1A3A5C`; focused route/interaction accent only |
| Titanium | `#C8C8C8`; hairlines and engineered surfaces |
| System Gray | `#8A8A8E`; supporting information |
| Font | Inter system stack; Chinese falls back to OS sans serif |
| Radius | sharp / small; base token currently `0`; no soft card system |
| Layout | 12-column-feeling open layout; max content 1280px; 48px desktop gutter; 20px mobile gutter |
| Motion | 180–360ms controls, 500–900ms sections, 160s idle moon; always honor reduced motion |

The visual source of truth is `design/standards/DESIGN.md` and `design/visual-references/`; do not introduce non-token colors, neon, glass-card grids, or decorative badges.

## Raw `src/app/globals.css` token source

```css
@import "tailwindcss";
:root {
  color-scheme: light;
  --moon: #f7f5f2;
  --graphite: #1c1c1e;
  --system-gray: #8a8a8e;
  --orbit-blue: #1a3a5c;
  --titanium: #c8c8c8;
  --hairline: #c8c8c8;
  --paper: #fffefb;
  --green: #4caf50;
  --row-hover: #f0eeeb;
  --background: var(--moon);
  --foreground: var(--graphite);
  --primary: var(--graphite);
  --primary-foreground: var(--paper);
  --accent: var(--orbit-blue);
  --accent-foreground: var(--paper);
  --border: var(--hairline);
  --input: var(--hairline);
  --ring: var(--orbit-blue);
  --radius: 0;
  --font: var(--font-inter), "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
}
```
