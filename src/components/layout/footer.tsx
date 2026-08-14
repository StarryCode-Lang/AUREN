"use client";

import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import BrandMark from "@/components/ui/brand-mark";

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer className="site-footer">
      <span className="footer-brand">
        <BrandMark kind="wordmark" language={lang} />
        <span>{t(lang, "footer.est")}</span>
      </span>
      <span className="footer-status">
        {t(lang, "footer.sim")}
        <span className="status-dot" aria-hidden="true" />
      </span>
    </footer>
  );
}
