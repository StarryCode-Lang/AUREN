# AUREN V1 content and release boundary

Reviewed: 2026-07-28

## Public content model

`src/lib/content.ts` is the source of truth for Exploration Archive, Mission Tracking, and Journal metadata. Every record carries bilingual content, a truth-status label, primary sources, and a review date.

The V1 archive contains Apollo 11, Chang’e 4, and Chandrayaan-3. Mission Tracking contains Lunar Reconnaissance Orbiter, Chang’e 7, and LUMIO. Official sources are linked from each public detail page.

The three Journal articles are maintained as bilingual MDX pages under `src/app/journal/`.

## Truth boundary

AUREN V1 is an interactive concept. It does not provide real transport, booking, payment, identity, health, habitat, logistics, rescue, or institutional access. Future service pages use `CONCEPTUAL`, `PROPOSED`, or `SIMULATED` labels.

Current-mission status must be reviewed against the linked official source before each substantive public release. Estimated dates remain explicitly marked `ESTIMATED`.

## Visual and motion boundary

The global lunar-surface overhead texture uses a small scroll-linked offset in Full and Reduced modes and remains still in Static mode. On touch devices, an optional user-activated spatial-parallax control may use device orientation; it is never enabled without user action and is hidden in Reduced and Static modes. GSAP continues to control foreground copy, path, Earth-reference, navigation transitions, and the bounded background offset. No WebGL background or spherical homepage Moon is mounted.

## Release checks

Each production release requires:

- `npm run build`
- generated `robots.txt` and `sitemap.xml`
- `dist/client`, `dist/server/index.js`, and `dist/.openai/hosting.json`
- six viewport checks defined in `design/standards/TECH.md`
- bilingual record and Journal checks
- AI URL privacy check: only `lang`, `intent`, and `route` may be persisted
- a pushed source commit matching the saved Sites version
