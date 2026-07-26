"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { aurenConfig, type MotionMode } from "@/lib/auren-config";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

const MotionModeContext = createContext<MotionMode>("static");

function getMotionMode(): MotionMode {
  if (!aurenConfig.enableFullMotion) return "static";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return "reduced";

  const navigatorWithMemory = navigator as NavigatorWithMemory;
  const cores = navigator.hardwareConcurrency;
  const memory = navigatorWithMemory.deviceMemory;

  // These optional browser signals only ever reduce work. They are not used to
  // identify a device or to gate content.
  if ((typeof memory === "number" && memory <= 2) || (typeof cores === "number" && cores <= 2)) {
    return "static";
  }

  const compactHighDensityScreen =
    Math.min(window.innerWidth, window.innerHeight) <= 480 && window.devicePixelRatio >= 2.5;

  if (
    (typeof memory === "number" && memory <= 4) ||
    (compactHighDensityScreen && typeof cores === "number" && cores <= 4)
  ) {
    return "reduced";
  }

  return "full";
}

export function MotionModeProvider({ children }: { children: ReactNode }) {
  const [motionMode, setMotionMode] = useState<MotionMode>("static");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionMode = () => {
      const nextMode = getMotionMode();
      setMotionMode(nextMode);
      document.documentElement.dataset.motionMode = nextMode;
    };

    updateMotionMode();
    mediaQuery.addEventListener("change", updateMotionMode);
    window.addEventListener("resize", updateMotionMode, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", updateMotionMode);
      window.removeEventListener("resize", updateMotionMode);
    };
  }, []);

  return <MotionModeContext.Provider value={motionMode}>{children}</MotionModeContext.Provider>;
}

export function useMotionMode() {
  return useContext(MotionModeContext);
}
