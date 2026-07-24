"use client";

import { useEffect } from "react";

// [data-fade] elements rise in once when they scroll into view.
// SVG paths marked [data-line] (stroke-dasharray + stroke-dashoffset pre-set
// to their drawn length) animate stroke-dashoffset back to 0, staggered —
// mirroring the route-drawing behaviour in the reference Transit page.
export default function FadeReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawLines = (root: ParentNode) => {
      const lines = root.querySelectorAll<SVGPathElement | SVGLineElement>(
        "[data-line]",
      );
      lines.forEach((line, i) => {
        window.setTimeout(() => {
          line.style.transition = "stroke-dashoffset 1.2s ease-out";
          line.style.strokeDashoffset = "0";
        }, i * 120);
      });
    };

    if (reduce) {
      document.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
        el.classList.add("is-visible");
        el
          .querySelectorAll<SVGPathElement | SVGLineElement>("[data-line]")
          .forEach((l) => {
            l.style.transition = "none";
            l.style.strokeDashoffset = "0";
          });
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            drawLines(el);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    document
      .querySelectorAll<HTMLElement>("[data-fade]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
