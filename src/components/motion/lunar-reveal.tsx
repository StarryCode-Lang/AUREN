"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

export default function LunarReveal() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const { lang } = useLang();

  useLayoutEffect(() => {
    const node = root.current;
    const pinnedFrame = frame.current;
    if (!node || !pinnedFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 769px)", () => {
        gsap.to(".home-hero-inner", {
          yPercent: -12,
          autoAlpha: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: ".home-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.35,
          },
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: "+=110%",
            scrub: 0.55,
            pin: pinnedFrame,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(".lunar-reveal-moon", { scale: 2.35, yPercent: 24 }, { scale: 0.88, yPercent: 0, ease: "none" }, 0)
          .fromTo(".lunar-reveal-copy", { autoAlpha: 0, xPercent: 8 }, { autoAlpha: 1, xPercent: 0, ease: "none" }, 0.28)
          .fromTo(".lunar-reveal-earth", { autoAlpha: 0, scale: 0.35 }, { autoAlpha: 1, scale: 1, ease: "none" }, 0.45)
          .fromTo(".lunar-reveal-orbit", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, ease: "none" }, 0.5);
      });

      return () => media.revert();
    }, node);

    return () => context.revert();
  }, []);

  return (
    <section className="lunar-reveal" ref={root} aria-labelledby="lunar-reveal-title">
      <div className="lunar-reveal-frame" ref={frame}>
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
        <div className="lunar-reveal-moon" aria-hidden="true">
          <Image src="/assets/lunar-globe-v1.png" alt="" fill sizes="(max-width: 768px) 90vw, 64vw" priority />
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
