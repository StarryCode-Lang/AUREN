"use client";

import Link from "@/components/ui/static-link";
import { useEffect, useRef } from "react";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export default function LegacyRedirect({ href }: { href: string }) {
  const { lang } = useLang();
  const target = `${href}?lang=${lang === "zh" ? "zh-CN" : "en"}`;
  const requestedLang = useRef<string | null>(null);
  if (requestedLang.current === null && typeof window !== "undefined") {
    requestedLang.current = new URLSearchParams(window.location.search).get("lang") ?? "";
  }

  useEffect(() => {
    const requested = requestedLang.current;
    const preservedLang = requested === "en" ? "en" : requested === "zh" || requested === "zh-CN" ? "zh-CN" : lang === "zh" ? "zh-CN" : "en";
    const timer = window.setTimeout(() => window.location.replace(`${href}?lang=${preservedLang}`), 0);
    return () => window.clearTimeout(timer);
  }, [href, lang]);

  return (
    <div className="page legacy-redirect">
      <p className="eyebrow">{t(lang, "legacy.eyebrow")}</p>
      <h1 className="page-h1">{t(lang, "legacy.title")}</h1>
      <p className="section-lead">{t(lang, "legacy.body")}</p>
      <Link href={target} className="text-link">
        {t(lang, "legacy.continue")} →
      </Link>
    </div>
  );
}
