"use client";

import { useEffect } from "react";

// Matches the reference brand language: elements marked [data-fade] rise in
// once when they scroll into view. One shared IntersectionObserver per page.
export default function FadeReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document
        .querySelectorAll<HTMLElement>("[data-fade]")
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
