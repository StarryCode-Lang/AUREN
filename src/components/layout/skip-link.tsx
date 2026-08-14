"use client";

import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export default function SkipLink() {
  const { lang } = useLang();
  return <a className="skip-link" href="#main-content">{t(lang, "nav.skipToContent")}</a>;
}
