"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

export default function LunarReveal() {
  const root = useRef<HTMLElement>(null);
  const { lang } = useLang();

  useLayoutEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 769px)", () => {
        const heroTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".home-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });

        heroTimeline
          .to(".home-hero-inner, .home-hero .eyebrow-top, .home-hero .scroll-cue", {
            yPercent: -10,
            autoAlpha: 0.1,
            ease: "none",
          }, 0)
          .to(".lunar-sequence-moon", {
            scale: 1.055,
            rotate: -0.55,
            xPercent: -0.6,
            ease: "none",
          }, 0);

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(".lunar-sequence-moon", { scale: 1.055, yPercent: 0, rotate: -0.55 }, { scale: 0.78, yPercent: 4, rotate: 0.25, ease: "none" }, 0)
          .fromTo(".lunar-sequence-moon img", { xPercent: -0.8, scale: 1.06 }, { xPercent: 0.8, scale: 1.01, ease: "none" }, 0)
          .fromTo(".lunar-reveal-copy", { autoAlpha: 0, xPercent: 8 }, { autoAlpha: 1, xPercent: 0, duration: 0.22, ease: "none" }, 0.06)
          .fromTo(".lunar-reveal-earth", { autoAlpha: 0, scale: 0.35 }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: "none" }, 0.26)
          .fromTo(".lunar-reveal-orbit", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "none" }, 0.32);
      });

      return () => media.revert();
    }, node);

    return () => context.revert();
  }, []);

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
