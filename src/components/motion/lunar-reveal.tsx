"use client";

import { useRef, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { ensureGsap } from "@/lib/motion/gsap";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { useMotionMode } from "@/components/providers/motion-provider";

export default function LunarReveal({ scopeRef }: { scopeRef: RefObject<HTMLDivElement | null> }) {
  const root = useRef<HTMLElement>(null);
  const { lang } = useLang();
  const motionMode = useMotionMode();

  useGSAP(() => {
    const { gsap } = ensureGsap();
    const node = root.current;
    const sequence = scopeRef.current;
    if (!node || !sequence || motionMode !== "full" || window.innerWidth < 769) return;

    const hero = sequence.querySelector<HTMLElement>(".home-hero");
    const heroTargets = sequence.querySelectorAll<HTMLElement>(".home-hero-inner, .home-hero .eyebrow-top, .home-hero .scroll-cue");
    if (!hero || heroTargets.length === 0) return;

    const heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        // Complete the exit before the reveal copy reaches the navigation.
        // This prevents translucent quick actions from lingering under the
        // fixed navigation while keeping reverse scrolling fully responsive.
        end: "65% top",
        scrub: 0.45,
      },
    });

    heroTimeline
      .to(heroTargets, {
        yPercent: -6,
        autoAlpha: 0,
        ease: "none",
      }, 0);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: node,
        // Start while the reveal is entering the viewport.  Waiting until the
        // section reaches the top left an empty masked frame between Hero and
        // Reveal on trackpads and fast wheel input.
        start: "top bottom",
        end: "bottom top",
        scrub: 0.7,
        invalidateOnRefresh: true,
      },
    });

    timeline
      .fromTo(".lunar-reveal-copy", { autoAlpha: 0, xPercent: 3 }, { autoAlpha: 1, xPercent: 0, duration: 0.12, ease: "none" }, 0)
      .fromTo(".lunar-reveal-earth", { autoAlpha: 0, scale: 0.55 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: "none" }, 0.18)
      .fromTo(".lunar-reveal-orbit", { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.28, ease: "none" }, 0.24);
  }, { scope: root, dependencies: [motionMode], revertOnUpdate: true });

  return (
    <section className="lunar-reveal" ref={root} aria-labelledby="lunar-reveal-title">
      <div className="lunar-reveal-frame">
        <div className="lunar-reveal-grid" aria-hidden="true" />
        <div className="lunar-reveal-orbit" aria-hidden="true">
          <svg viewBox="0 0 660 360" role="presentation">
            <path d="M26 278C202 126 432 112 634 64" />
            <circle cx="50" cy="260" r="3" />
          </svg>
        </div>
        <div className="lunar-reveal-earth" aria-label={t(lang, "home.reveal.earthAlt")}>
          <span />
        </div>
        <div className="lunar-reveal-copy">
          <p className="eyebrow">{t(lang, "home.reveal.eyebrow")}</p>
          <h2 id="lunar-reveal-title">{t(lang, "home.reveal.title")}</h2>
          <p>{t(lang, "home.reveal.body")}</p>
        </div>
        <p className="lunar-reveal-index" aria-hidden="true">EARTH–MOON / 01</p>
      </div>
    </section>
  );
}
