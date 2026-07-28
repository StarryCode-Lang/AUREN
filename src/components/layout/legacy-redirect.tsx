"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

export default function LegacyRedirect({ href }: { href: string }) {
  const { lang } = useLang();
  const target = `${href}?lang=${lang === "zh" ? "zh-CN" : "en"}`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main className="page legacy-redirect">
      <p className="eyebrow">{t(lang, "legacy.eyebrow")}</p>
      <h1 className="page-h1">{t(lang, "legacy.title")}</h1>
      <p className="section-lead">{t(lang, "legacy.body")}</p>
      <Link href={target} className="text-link">
        {t(lang, "legacy.continue")} →
      </Link>
    </main>
  );
}
