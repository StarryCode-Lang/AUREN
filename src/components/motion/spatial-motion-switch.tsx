"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { aurenConfig } from "@/lib/auren-config";
import { setSpatialMotion } from "@/lib/motion/spatial-motion";
import { useMotionMode } from "@/components/providers/motion-provider";

type PermissionState = "idle" | "enabled" | "denied";
type OrientationEventConstructor = typeof DeviceOrientationEvent & {
  requestPermission?: (absolute?: boolean) => Promise<"granted" | "denied">;
};

export default function SpatialMotionSwitch() {
  const { lang } = useLang();
  const motionMode = useMotionMode();
  const [supported, setSupported] = useState(false);
  const [permission, setPermission] = useState<PermissionState>("idle");

  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    setSupported(
      aurenConfig.enableSpatialMotion &&
      coarsePointer &&
      "DeviceOrientationEvent" in window,
    );
    return () => setSpatialMotion(false);
  }, []);

  if (!supported || motionMode !== "full") return null;

  const toggleSpatialMotion = async () => {
    if (permission === "enabled") {
      setSpatialMotion(false);
      setPermission("idle");
      return;
    }

    try {
      const orientationEvent = window.DeviceOrientationEvent as OrientationEventConstructor;
      const result = typeof orientationEvent.requestPermission === "function"
        ? await orientationEvent.requestPermission(false)
        : "granted";

      if (result !== "granted") {
        setPermission("denied");
        return;
      }

      setSpatialMotion(true);
      setPermission("enabled");
    } catch {
      setPermission("denied");
    }
  };

  const label = permission === "enabled"
    ? t(lang, "motion.spatialOn")
    : permission === "denied"
      ? t(lang, "motion.spatialDenied")
      : t(lang, "motion.spatialEnable");

  return (
    <button
      className="spatial-motion-switch"
      type="button"
      aria-pressed={permission === "enabled"}
      onClick={toggleSpatialMotion}
    >
      <span className="spatial-motion-orbit" aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
