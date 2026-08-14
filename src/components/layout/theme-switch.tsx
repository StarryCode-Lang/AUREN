"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { useMotionMode } from "@/components/providers/motion-provider";
import { type ThemeMode, useTheme } from "@/components/providers/theme-provider";

const MODES: ThemeMode[] = ["day", "night", "system"];

export default function ThemeSwitch() {
  const { lang } = useLang();
  const { mode, setMode } = useTheme();
  const motionMode = useMotionMode();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="theme-switch" ref={rootRef}>
      <button
        className="theme-switch-trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t(lang, "theme.label")}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={`theme-orbit theme-orbit--${mode}`} aria-hidden="true" />
        <span>{t(lang, `theme.${mode}`)}</span>
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="theme-menu"
            role="menu"
            initial={motionMode === "full" ? { opacity: 0, y: -4 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionMode === "full" ? { opacity: 0, y: -4 } : undefined}
            transition={{ duration: motionMode === "full" ? 0.16 : 0 }}
          >
            {MODES.map((item) => (
              <button
                key={item}
                type="button"
                role="menuitemradio"
                aria-checked={mode === item}
                className={mode === item ? "is-active" : ""}
                onClick={() => {
                  setMode(item);
                  setOpen(false);
                }}
              >
                <span className={`theme-orbit theme-orbit--${item}`} aria-hidden="true" />
                {t(lang, `theme.${item}`)}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
