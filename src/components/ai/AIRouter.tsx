"use client";

import { useState, useCallback, useEffect, useMemo, useRef, type FormEvent } from "react";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { matchIntent, buildRoute, type Intent } from "@/lib/router";
import { SITE_ROUTES } from "@/lib/site-map";
import { useMotionMode } from "@/components/providers/motion-provider";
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

const INTENTS: Intent[] = ["travel", "explore", "research", "cargo", "habitat", "professional", "archive", "missions", "unknown"];

function withRouteState(href: string, lang: "en" | "zh", intent: Intent) {
  const url = new URL(href, window.location.origin);
  url.searchParams.set("lang", lang === "zh" ? "zh-CN" : "en");
  url.searchParams.set("intent", intent);
  url.searchParams.set("route", href);
  return `${url.pathname}${url.search}${url.hash}`;
}

export default function AIRouter() {
  const { lang } = useLang();
  const motionMode = useMotionMode();
  const inputRef = useRef<HTMLInputElement>(null);
  const processingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [inputValue, setInputValue] = useState("");
  const [intent, setIntent] = useState<Intent>("unknown");
  const route = useMemo(() => buildRoute(intent, lang), [intent, lang]);

  // Restore the route decision from shareable, non-sensitive URL state.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const restored = query.get("intent") as Intent | null;
    if (restored && INTENTS.includes(restored)) {
      setIntent(restored);
      setPhase("confirm");
    }
  }, []);

  useEffect(() => () => {
    if (processingTimerRef.current) clearTimeout(processingTimerRef.current);
  }, []);

  // Persist only the intent and destination. The user's original text never
  // leaves component state or enters browser history.
  useEffect(() => {
    if (phase === "confirm") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang === "zh" ? "zh-CN" : "en");
      url.searchParams.set("intent", intent);
      url.searchParams.set("route", route.steps[0]?.href ?? SITE_ROUTES.explore);
      history.replaceState(history.state, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, [intent, lang, phase, route.steps]);

  const handleSubmit = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      setInputValue(trimmed);
      setPhase("processing");

      if (processingTimerRef.current) clearTimeout(processingTimerRef.current);
      processingTimerRef.current = setTimeout(() => {
        const matched = matchIntent(trimmed);
        setIntent(matched);
        setPhase("confirm");
        processingTimerRef.current = null;
      }, 420);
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
    const url = new URL(window.location.href);
    url.searchParams.delete("intent");
    url.searchParams.delete("route");
    history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    // Focus input after state update
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const handleStart = useCallback(() => {
    if (route.steps.length > 0) {
      window.location.assign(withRouteState(route.steps[0].href, lang, intent));
    }
  }, [intent, lang, route.steps]);

  const handleSkipTo = useCallback(
    (href: string) => {
      window.location.assign(withRouteState(href, lang, intent));
    },
    [intent, lang],
  );

  const handleViewResult = useCallback(() => {
    const destination = route.steps[route.steps.length - 1]?.href;
    if (destination) window.location.assign(withRouteState(destination, lang, intent));
  }, [intent, lang, route.steps]);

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
            <button className={styles.submit} type="submit">
              {t(lang, "ai.submit")} <span aria-hidden="true">→</span>
            </button>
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
                    {route.steps.length > 1 ? <button className={styles.actionBtn} onClick={() => handleSkipTo(step.href)} type="button">
                      {t(lang, "ai.openStep")}<span className={styles.actionArrow}>→</span>
                    </button> : null}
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
                {route.steps.length > 1 ? <button className={styles.actionBtn} onClick={handleViewResult} type="button">
                  {t(lang, "ai.viewResult")}
                  <span className={styles.actionArrow}>→</span>
                </button> : null}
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
                      {t(lang, "ai.openStep")}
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
