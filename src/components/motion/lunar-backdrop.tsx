"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useMotionMode } from "@/components/motion/motion-mode";
import { ensureGsap } from "@/lib/motion/gsap";

export default function LunarBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null);
  const motionMode = useMotionMode();

  useGSAP(() => {
    const layer = layerRef.current;
    if (!layer || motionMode === "static") return;

    const { gsap, ScrollTrigger } = ensureGsap();
    const pointerRange = motionMode === "full" ? 24 : 0;
    const scrollRange = motionMode === "full" ? 84 : 18;
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = 0;

    const xTo = gsap.quickTo(layer, "x", {
      duration: motionMode === "full" ? 0.8 : 0.35,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(layer, "y", {
      duration: motionMode === "full" ? 0.8 : 0.35,
      ease: "power3.out",
    });
    const render = () => {
      xTo(pointerX);
      yTo(pointerY + scrollY);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!pointerRange || event.pointerType === "touch") return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * pointerRange * -1;
      pointerY = (event.clientY / window.innerHeight - 0.5) * pointerRange * -0.55;
      render();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const scrollTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        scrollY = self.progress * scrollRange * -1;
        render();
      },
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      scrollTrigger.kill();
    };
  }, { dependencies: [motionMode], revertOnUpdate: true });

  return (
    <div className="lunar-backdrop" aria-hidden="true">
      <div className="lunar-backdrop-stage" ref={layerRef}>
        <div className="lunar-backdrop-layer lunar-backdrop-layer--day" />
        <div className="lunar-backdrop-layer lunar-backdrop-layer--night" />
      </div>
    </div>
  );
}
