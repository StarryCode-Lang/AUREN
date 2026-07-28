"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useMotionMode } from "@/components/motion/motion-mode";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const motionMode = useMotionMode();
  const canUseFullMotion = motionMode === "full";
  const canUseReducedMotion = motionMode === "reduced";

  return (
    <AnimatePresence initial={false} mode="popLayout">
      <motion.div
        key={pathname}
        initial={motionMode === "static" ? false : canUseFullMotion ? { opacity: 0, y: 10, scale: 0.998 } : { opacity: 0 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={canUseFullMotion ? { opacity: 0, y: -6 } : canUseReducedMotion ? { opacity: 0 } : undefined}
        transition={{ duration: canUseFullMotion ? 0.24 : canUseReducedMotion ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
