"use client";

import { useEffect, useRef } from "react";
import { useMotionMode } from "@/components/providers/motion-provider";

// Content and media reveal once when they scroll into view.
// Uses IntersectionObserver + MutationObserver so new elements
// injected by client-side navigation are also picked up.
export default function FadeReveal() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const motionMode = useMotionMode();

  useEffect(() => {
    const shouldReveal = motionMode !== "static";
    document.documentElement.classList.toggle("motion-ready", shouldReveal);

    const drawLines = (root: ParentNode) => {
      root
        .querySelectorAll<SVGPathElement | SVGLineElement>("[data-line]")
        .forEach((line, i) => {
          window.setTimeout(() => {
            line.style.transition = "stroke-dashoffset 1.2s ease-out";
            line.style.strokeDashoffset = "0";
          }, i * 120);
        });
    };

    const observeElement = (el: HTMLElement) => {
      if (el.dataset.revealObserved === "true" || el.classList.contains("is-visible")) return;

      if (!shouldReveal) {
        el.classList.add("is-visible");
        el.classList.remove("reveal-pending");
        drawLines(el);
        return;
      }

      el.dataset.revealObserved = "true";

      const bounds = el.getBoundingClientRect();
      const isAlreadyInView = bounds.bottom > 0 && bounds.top < window.innerHeight * 0.92;
      if (isAlreadyInView) {
        el.classList.add("is-visible");
        drawLines(el);
        return;
      }

      el.classList.add("reveal-pending");
      observerRef.current?.observe(el);
    };

    if (shouldReveal) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.classList.add("is-visible");
              el.classList.remove("reveal-pending");
              drawLines(el);
              observerRef.current?.unobserve(el);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );
    }

    // Observe existing elements
    document
      .querySelectorAll<HTMLElement>("[data-fade], [data-media-reveal]")
      .forEach(observeElement);

    // Watch for new reveal elements added by client-side navigation
    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches("[data-fade], [data-media-reveal]")) observeElement(node);
            node
              .querySelectorAll<HTMLElement>("[data-fade], [data-media-reveal]")
              .forEach(observeElement);
          }
        });
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observerRef.current?.disconnect();
      mutationObserver.disconnect();
    };
  }, [motionMode]);

  return null;
}
