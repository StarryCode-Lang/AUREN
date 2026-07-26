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
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={pathname}
        initial={motionMode === "static" ? false : canUseFullMotion ? { opacity: 0, y: 8 } : { opacity: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={canUseFullMotion ? { opacity: 0, y: -4 } : canUseReducedMotion ? { opacity: 0 } : undefined}
        transition={{ duration: canUseFullMotion ? 0.32 : canUseReducedMotion ? 0.16 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
