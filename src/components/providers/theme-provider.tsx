"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type ThemeMode = "day" | "night" | "system";
export type ResolvedTheme = "day" | "night";

type ThemeContextValue = {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
};

const STORAGE_KEY = "auren-theme";
const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveTheme(mode: ThemeMode, prefersDark: boolean): ResolvedTheme {
  if (mode === "system") return prefersDark ? "night" : "day";
  return mode;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("day");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initialMode: ThemeMode = saved === "day" || saved === "night" ? saved : "system";

    const apply = (nextMode: ThemeMode) => {
      const nextTheme = resolveTheme(nextMode, media.matches);
      document.documentElement.dataset.themeMode = nextMode;
      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.style.colorScheme = nextTheme === "night" ? "dark" : "light";
      setResolvedTheme(nextTheme);
    };

    setModeState(initialMode);
    apply(initialMode);

    const onSystemChange = () => {
      if ((document.documentElement.dataset.themeMode ?? "system") === "system") apply("system");
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  const setMode = (nextMode: ThemeMode) => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = resolveTheme(nextMode, prefersDark);

    if (nextMode === "system") window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, nextMode);

    document.documentElement.dataset.themeMode = nextMode;
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme === "night" ? "dark" : "light";
    setModeState(nextMode);
    setResolvedTheme(nextTheme);
  };

  const value = useMemo(() => ({ mode, resolvedTheme, setMode }), [mode, resolvedTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within ThemeProvider");
  return value;
}
