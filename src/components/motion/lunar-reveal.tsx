"use client";

import { useRef, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { ensureGsap } from "@/lib/motion/gsap";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { useMotionMode } from "@/components/motion/motion-mode";

export default function LunarReveal({ scopeRef }: { scopeRef: RefObject<HTMLDivElement | null> }) {
  const root = useRef<HTMLElement>(null);
  const { lang } = useLang();
  const motionMode = useMotionMode();

  useGSAP(() => {
    const { gsap } = ensureGsap();
    const node = root.current;
    const sequence = scopeRef.current;
    if (!node || !sequence || motionMode !== "full" || window.innerWidth < 769) return;

    const moon = sequence.querySelector<HTMLElement>(".lunar-sequence-moon");
    const moonImage = sequence.querySelector<HTMLImageElement>(".lunar-sequence-moon img");
    const hero = sequence.querySelector<HTMLElement>(".home-hero");
    const heroTargets = sequence.querySelectorAll<HTMLElement>(".home-hero-inner, .home-hero .eyebrow-top, .home-hero .scroll-cue");
    if (!moon || !moonImage || !hero || heroTargets.length === 0) return;

    const heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.45,
      },
    });

    heroTimeline
      .to(heroTargets, {
        yPercent: -10,
        autoAlpha: 0.1,
        ease: "none",
      }, 0)
      .to(moon, {
        scale: 1.055,
        rotate: -0.55,
        xPercent: -0.6,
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
      .fromTo(moon, { scale: 1.055, yPercent: 0, rotate: -0.55 }, { scale: 0.78, yPercent: 4, rotate: 0.25, ease: "none" }, 0)
      .fromTo(moonImage, { xPercent: -0.8, scale: 1.06 }, { xPercent: 0.8, scale: 1.01, ease: "none" }, 0)
      .fromTo(".lunar-reveal-copy", { autoAlpha: 0, xPercent: 5 }, { autoAlpha: 1, xPercent: 0, duration: 0.16, ease: "none" }, 0.02)
      .fromTo(".lunar-reveal-earth", { autoAlpha: 0, scale: 0.35 }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: "none" }, 0.26)
      .fromTo(".lunar-reveal-orbit", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "none" }, 0.32);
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
