"use client";

import { createContext, useContext, useState, useEffect, useLayoutEffect, useCallback, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { aurenConfig } from "@/lib/auren-config";

const STORAGE_KEY = "auren-lang";

function getInitialLang(): Lang {
  if (typeof window === "undefined") return aurenConfig.defaultLanguage === "zh-CN" ? "zh" : "en";
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (requested === "zh-CN" || requested === "zh") return "zh";
  if (requested === "en") return "en";
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "zh" || stored === "en") return stored;
  // Detect browser language
  const nav = navigator.language.toLowerCase();
  return nav.startsWith("zh") ? "zh" : "en";
}

type LangCtx = {
  lang: Lang;
  toggle: () => void;
};

const LangContext = createContext<LangCtx>({ lang: "zh", toggle: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(aurenConfig.defaultLanguage === "zh-CN" ? "zh" : "en");
  const [resolved, setResolved] = useState(false);
  const pathname = usePathname();

  useLayoutEffect(() => {
    setLang(getInitialLang());
    setResolved(true);
  }, []);

  useLayoutEffect(() => {
    if (!resolved) return;
    const root = document.documentElement;
    root.lang = lang === "zh" ? "zh-CN" : "en";
    root.dataset.lang = lang;
    root.dataset.langReady = "true";
  }, [lang, resolved]);

  useEffect(() => {
    if (!resolved) return;
    localStorage.setItem(STORAGE_KEY, lang);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang === "zh" ? "zh-CN" : "en");
    history.replaceState(history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }, [lang, pathname, resolved]);

  const toggle = useCallback(() => {
    setLang((prev) => (prev === "en" ? "zh" : "en"));
  }, []);

  return (
    <LangContext.Provider value={{ lang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
