"use client";

import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export default function LangSwitch() {
  const { lang, toggle } = useLang();

  return (
    <button
      type="button"
      className="nav-locale"
      onClick={toggle}
      aria-label={t(lang, lang === "en" ? "nav.switchToZh" : "nav.switchToEn")}
      style={{ cursor: "pointer", background: "none", border: "none", font: "inherit", color: "inherit", padding: 0 }}
    >
      {lang === "en" ? "中文" : "EN"}
    </button>
  );
}
