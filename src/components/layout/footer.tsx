"use client";

import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer className="site-footer">
      <span>{t(lang, "footer.est")}</span>
      <span className="footer-status">
        {t(lang, "footer.sim")}
        <span className="status-dot" aria-hidden="true" />
      </span>
    </footer>
  );
}
