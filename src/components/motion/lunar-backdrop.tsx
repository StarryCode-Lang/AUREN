"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useMotionMode } from "@/components/providers/motion-provider";
import { ensureGsap } from "@/lib/motion/gsap";
import {
  SPATIAL_MOTION_EVENT,
  type SpatialMotionEventDetail,
} from "@/lib/motion/spatial-motion";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function orientToScreen(beta: number, gamma: number) {
  const angle = screen.orientation?.angle ?? 0;
  if (angle === 90) return { x: beta, y: -gamma };
  if (angle === 270) return { x: -beta, y: gamma };
  if (angle === 180) return { x: -gamma, y: -beta };
  return { x: gamma, y: beta };
}

export default function LunarBackdrop() {
  const stageRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<HTMLDivElement>(null);
  const motionMode = useMotionMode();

  useGSAP(() => {
    const stage = stageRef.current;
    const motionLayer = motionRef.current;
    if (!stage || !motionLayer || motionMode === "static") return;

    const { gsap, ScrollTrigger } = ensureGsap();
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    const pointerRange = motionMode === "full" && !coarsePointer ? 24 : 0;
    const scrollRange = motionMode === "full" ? (coarsePointer ? 30 : 84) : 14;
    const spatialRange = coarsePointer && motionMode === "full" ? 14 : 0;
    let spatialMotionEnabled = false;
    let orientationOrigin: { x: number; y: number } | null = null;

    // Scroll is applied directly. A smoothed quickTo() continued moving after
    // touch momentum stopped, which felt like a small zoom or bump on phones.
    const setScrollY = gsap.quickSetter(stage, "y", "px");
    const xTo = gsap.quickTo(motionLayer, "x", {
      duration: motionMode === "full" ? 0.62 : 0.28,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(motionLayer, "y", {
      duration: motionMode === "full" ? 0.62 : 0.28,
      ease: "power3.out",
    });

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerRange || event.pointerType === "touch") return;
      xTo((event.clientX / window.innerWidth - 0.5) * pointerRange * -1);
      yTo((event.clientY / window.innerHeight - 0.5) * pointerRange * -0.55);
    };
    const resetOrientationOrigin = () => {
      orientationOrigin = null;
    };
    const onSpatialMotion = (event: Event) => {
      const detail = (event as CustomEvent<SpatialMotionEventDetail>).detail;
      spatialMotionEnabled = Boolean(detail?.enabled && spatialRange);
      resetOrientationOrigin();
      if (!spatialMotionEnabled) {
        xTo(0);
        yTo(0);
      }
    };
    const onDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (!spatialMotionEnabled || event.beta == null || event.gamma == null) return;
      const current = orientToScreen(event.beta, event.gamma);
      orientationOrigin ??= current;
      const deltaX = clamp(current.x - orientationOrigin.x, -18, 18) / 18;
      const deltaY = clamp(current.y - orientationOrigin.y, -14, 14) / 14;
      xTo(deltaX * spatialRange * -1);
      yTo(deltaY * spatialRange * -0.55);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener(SPATIAL_MOTION_EVENT, onSpatialMotion);
    window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
    screen.orientation?.addEventListener("change", resetOrientationOrigin);
    const scrollTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScrollY(self.progress * scrollRange * -1);
      },
    });
    const maximumScroll = Math.max(1, ScrollTrigger.maxScroll(window));
    setScrollY(clamp(window.scrollY / maximumScroll, 0, 1) * scrollRange * -1);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener(SPATIAL_MOTION_EVENT, onSpatialMotion);
      window.removeEventListener("deviceorientation", onDeviceOrientation);
      screen.orientation?.removeEventListener("change", resetOrientationOrigin);
      scrollTrigger.kill();
    };
  }, { dependencies: [motionMode], revertOnUpdate: true });

  return (
    <div className="lunar-backdrop" aria-hidden="true">
      <div className="lunar-backdrop-stage" ref={stageRef}>
        <div className="lunar-backdrop-motion" ref={motionRef}>
          <div className="lunar-backdrop-layer lunar-backdrop-layer--day" />
          <div className="lunar-backdrop-layer lunar-backdrop-layer--night" />
        </div>
      </div>
    </div>
  );
}
