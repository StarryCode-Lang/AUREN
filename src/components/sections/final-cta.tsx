"use client";
import Link from "next/link";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import ConceptBadge from "@/components/sections/concept-badge";

export default function FinalCTA() {
  const { lang } = useLang();
  return (
    <section className="final-cta" data-fade>
      <div className="final-cta-inner">
        <ConceptBadge variant="simulated" />
        <p
          className="eyebrow"
          style={{ marginTop: 24, color: "var(--system-gray)" }}
        >
          {t(lang, "final.eyebrow")}
        </p>
        <h2 className="final-cta-title">{t(lang, "final.title")}</h2>
        <p className="final-cta-body">{t(lang, "final.body")}</p>
        <div className="final-cta-actions">
          <Link href="/transit" className="final-btn primary">
            {t(lang, "final.primary")} →
          </Link>
          <Link href="/network" className="final-btn secondary">
            {t(lang, "final.secondary")} →
          </Link>
        </div>
        <Link href="/about" className="final-cta-tertiary">
          {t(lang, "final.tertiary")}
        </Link>
      </div>
    </section>
  );
}
