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
        initial={motionMode === "static" ? false : canUseFullMotion ? { opacity: 0.96, y: 4, scale: 0.999 } : { opacity: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={canUseFullMotion ? { opacity: 0.94, y: -3 } : canUseReducedMotion ? { opacity: 0.98 } : undefined}
        transition={{ duration: canUseFullMotion ? 0.16 : canUseReducedMotion ? 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
