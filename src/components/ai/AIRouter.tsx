"use client";

import { useState, useCallback, useEffect, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { matchIntent, buildRoute, type Intent } from "@/lib/router";
import { useMotionMode } from "@/components/motion/motion-mode";
import styles from "./AIRouter.module.css";

type Phase = "idle" | "processing" | "confirm";

const QUICK_CHIP_KEYS = [
  "ai.quick1",
  "ai.quick2",
  "ai.quick3",
  "ai.quick4",
  "ai.quick5",
  "ai.quick6",
] as const;

export default function AIRouter() {
  const { lang } = useLang();
  const motionMode = useMotionMode();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [inputValue, setInputValue] = useState("");
  const [intent, setIntent] = useState<Intent>("unknown");
  const route = buildRoute(intent, lang);

  // Restore from URL hash on mount
  useEffect(() => {
    const hash = window.location.hash;
    const match = hash.match(/^#route=(.+)$/);
    if (match) {
      const q = decodeURIComponent(match[1]);
      setInputValue(q);
      const matched = matchIntent(q);
      setIntent(matched);
      setPhase("confirm");
    }
  }, []);

  // Write hash when in confirm phase
  useEffect(() => {
    if (phase === "confirm" && inputValue.trim()) {
      const encoded = encodeURIComponent(inputValue.trim());
      history.replaceState(null, "", `#route=${encoded}`);
    } else if (phase === "idle" && !window.location.hash.startsWith("#route=")) {
      // Only clear if no route hash is present
      // (don't interfere with other hash usage)
    }
  }, [phase, inputValue]);

  const handleSubmit = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      setInputValue(trimmed);
      setPhase("processing");

      // 300-800ms simulated processing
      const delay = 300 + Math.random() * 500;
      setTimeout(() => {
        const matched = matchIntent(trimmed);
        setIntent(matched);
        setPhase("confirm");
      }, delay);
    },
    [],
  );

  const handleFormSubmit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSubmit(inputValue);
  }, [handleSubmit, inputValue]);

  const handleChip = useCallback(
    (chip: string) => {
      setInputValue(chip);
      handleSubmit(chip);
    },
    [handleSubmit],
  );

  const handleAdjust = useCallback(() => {
    setPhase("idle");
    setInputValue("");
    history.replaceState(null, "", window.location.pathname);
    // Focus input after state update
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const handleStart = useCallback(() => {
    if (route.steps.length > 0) {
      router.push(route.steps[0].href);
    }
  }, [route.steps, router]);

  const handleSkipTo = useCallback(
    (href: string) => {
      router.push(href);
    },
    [router],
  );

  const intentKeys: Record<Intent, string> = {
    travel: "ai.intent.travel",
    explore: "ai.intent.explore",
    research: "ai.intent.research",
    cargo: "ai.intent.cargo",
    habitat: "ai.intent.habitat",
    professional: "ai.intent.professional",
    archive: "ai.intent.archive",
    missions: "ai.intent.missions",
    unknown: "ai.unknown",
  };

  return (
    <div className={styles.wrapper} role="region" aria-label={t(lang, "ai.placeholder")}>
      {phase === "idle" && (
        <>
          <form className={styles.inputGroup} onSubmit={handleFormSubmit}>
            <input
              ref={inputRef}
              className={styles.input}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t(lang, "ai.placeholder")}
              aria-label={t(lang, "ai.placeholder")}
              autoComplete="off"
              spellCheck={false}
            />
          </form>
          <div className={styles.chipSet}>
            {QUICK_CHIP_KEYS.map((key) => (
              <button
                key={key}
                className={styles.chip}
                onClick={() => handleChip(t(lang, key))}
                type="button"
              >
                {t(lang, key)}
              </button>
            ))}
          </div>
        </>
      )}

      {phase === "processing" && (
        <div className={styles.processing} aria-live="polite">
          <span className={styles.pulse} data-motion-loop={motionMode !== "full" ? "" : undefined} aria-hidden="true" />
          <span>{t(lang, "ai.processing")}</span>
        </div>
      )}

      {phase === "confirm" && (
        <div className={styles.result}>
          <span className={styles.conceptBadge}>{t(lang, "ai.simulated")}</span>

          <p className={styles.intentLabel}>
            {t(lang, "ai.understood")}
          </p>
          <p className={styles.routeTitle}>{t(lang, intentKeys[intent])}</p>

          {intent !== "unknown" && (
            <>
              <p className={styles.routeTitle}>{t(lang, "ai.route")}</p>
              <ol className={styles.stepList}>
                {route.steps.map((step, i) => (
                  <li key={step.href} className={styles.stepItem}>
                    <span className={styles.stepNum}>{i + 1}</span>
                    <span className={styles.stepLabel}>{step.label}</span>
                    <button
                      className={styles.actionBtn}
                      onClick={() => handleSkipTo(step.href)}
                      type="button"
                    >
                      {t(lang, "ai.skipTo")}
                      <span className={styles.actionArrow}>→</span>
                    </button>
                  </li>
                ))}
              </ol>

              <p className={styles.estimated}>
                {t(lang, "ai.estimated")}: {route.estimatedTime}
              </p>

              <div className={styles.actionGroup}>
                <button className={styles.actionBtn} onClick={handleStart} type="button">
                  {t(lang, "ai.start")}
                  <span className={styles.actionArrow}>→</span>
                </button>
                <button className={styles.actionBtn} onClick={handleAdjust} type="button">
                  {t(lang, "ai.adjust")}
                </button>
              </div>
            </>
          )}

          {intent === "unknown" && (
            <>
              <p className={styles.unknownLabel}>{t(lang, "ai.unknown")}</p>
              <ol className={styles.stepList}>
                {route.steps.map((step, i) => (
                  <li key={step.href} className={styles.stepItem}>
                    <span className={styles.stepNum}>{i + 1}</span>
                    <span className={styles.stepLabel}>{step.label}</span>
                    <button
                      className={styles.actionBtn}
                      onClick={() => handleSkipTo(step.href)}
                      type="button"
                    >
                      {t(lang, "ai.skipTo")}
                      <span className={styles.actionArrow}>→</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className={styles.actionGroup} style={{ marginTop: 16 }}>
                <button className={styles.actionBtn} onClick={handleAdjust} type="button">
                  {t(lang, "ai.adjust")}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
