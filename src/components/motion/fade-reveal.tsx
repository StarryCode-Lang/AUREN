"use client";

import { useEffect, useRef } from "react";

// [data-fade] elements rise in once when they scroll into view.
// Uses IntersectionObserver + MutationObserver so new elements
// injected by client-side navigation are also picked up.
export default function FadeReveal() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      if (reduce) {
        el.classList.add("is-visible");
        drawLines(el);
        return;
      }
      observerRef.current?.observe(el);
    };

    if (!reduce) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.classList.add("is-visible");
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
      .querySelectorAll<HTMLElement>("[data-fade]")
      .forEach(observeElement);

    // Watch for new [data-fade] elements added by client-side navigation
    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches("[data-fade]")) observeElement(node);
            node
              .querySelectorAll<HTMLElement>("[data-fade]")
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
  }, []);

  return null;
}
