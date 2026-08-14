"use client";
import Link from "@/components/ui/static-link";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import ConceptBadge from "@/components/ui/concept-badge";

export default function SafetyTrust() {
  const { lang } = useLang();
  return (
    <section className="safety-trust" data-fade>
      <header
        style={{
          marginBottom: 48,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <p className="eyebrow" style={{ margin: 0 }}>
          {t(lang, "safety.eyebrow")}
        </p>
        <ConceptBadge variant="conceptual" />
      </header>
      <h2 className="section-title" style={{ maxWidth: 880, marginBottom: 56 }}>
        {t(lang, "safety.title")}
      </h2>
      <div className="safety-grid">
        {[1, 2, 3, 4].map((i) => (
          <div className="safety-item" key={i}>
            <span className="safety-num">{`0${i}`}</span>
            <h3>{t(lang, `safety.p${i}.title`)}</h3>
            <p>{t(lang, `safety.p${i}.body`)}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 48 }}>
        <Link href={SITE_ROUTES.company} className="safety-cta-link">
          {t(lang, "safety.cta")}
        </Link>
      </div>
    </section>
  );
}
