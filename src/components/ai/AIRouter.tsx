"use client";

import { useState, useCallback, useEffect, useMemo, useRef, type FormEvent } from "react";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { matchIntent, buildRoute, type Intent } from "@/lib/router";
import { adaptIntentToEntry, buildIntentEntryHref } from "@/lib/journey/intent-adapter";
import styles from "./AIRouter.module.css";

type Phase = "idle" | "confirm";

const QUICK_CHIP_KEYS = [
  "ai.quick1",
  "ai.quick2",
  "ai.quick3",
  "ai.quick4",
  "ai.quick5",
  "ai.quick6",
] as const;

const INTENTS: Intent[] = ["travel", "explore", "research", "cargo", "habitat", "professional", "archive", "missions", "unknown"];

function withAllowedRouteState(href: string, lang: "en" | "zh", intent: Intent) {
  const url = new URL(href, window.location.origin);
  url.searchParams.set("lang", lang === "zh" ? "zh-CN" : "en");
  url.searchParams.set("intent", intent);
  return `${url.pathname}${url.search}${url.hash}`;
}

export default function AIRouter() {
  const { lang } = useLang();
  const inputRef = useRef<HTMLInputElement>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [inputValue, setInputValue] = useState("");
  const [intent, setIntent] = useState<Intent>("unknown");
  const route = useMemo(() => buildRoute(intent, lang), [intent, lang]);
  const entryDecision = useMemo(() => adaptIntentToEntry(intent), [intent]);

  // Restore the route decision from shareable, non-sensitive URL state.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const restored = query.get("intent") as Intent | null;
    if (restored && INTENTS.includes(restored)) {
      setIntent(restored);
      setPhase("confirm");
    }
  }, []);

  // Persist only the allow-listed classification. Raw input is discarded as
  // soon as the deterministic rule has run and never enters history state.
  useEffect(() => {
    if (phase === "confirm") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang === "zh" ? "zh-CN" : "en");
      url.searchParams.set("intent", intent);
      url.searchParams.delete("route");
      url.searchParams.delete("scenario");
      url.searchParams.delete("template");
      history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, [intent, lang, phase]);

  const handleSubmit = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      const matched = matchIntent(trimmed);
      setInputValue("");
      setIntent(matched);
      setPhase("confirm");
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
    url.searchParams.delete("scenario");
    url.searchParams.delete("template");
    history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    // Focus input after state update
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const handleStart = useCallback(() => {
    window.location.assign(buildIntentEntryHref(entryDecision, lang));
  }, [entryDecision, lang]);

  const handleSkipTo = useCallback(
    (href: string) => {
      window.location.assign(withAllowedRouteState(href, lang, intent));
    },
    [intent, lang],
  );

  const handleViewResult = useCallback(() => {
    const destination = route.steps[route.steps.length - 1]?.href;
    if (destination) window.location.assign(withAllowedRouteState(destination, lang, intent));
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
              data-testid="ai-intent-input"
            />
            <button className={styles.submit} type="submit" data-testid="ai-intent-submit">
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

      {phase === "confirm" && (
        <div className={styles.result} data-testid="ai-intent-result">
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
                <button className={styles.actionBtn} onClick={handleStart} type="button" data-testid="ai-intent-start">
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
