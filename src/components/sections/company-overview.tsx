"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";

export default function CompanyOverview() {
  const { lang } = useLang();
  const facts = [
    { label: t(lang, "about.fact1.label"), value: t(lang, "about.fact1.value") },
    { label: t(lang, "about.fact2.label"), value: t(lang, "about.fact2.value") },
    { label: t(lang, "about.fact3.label"), value: t(lang, "about.fact3.value") },
    { label: t(lang, "about.fact4.label"), value: t(lang, "about.fact4.value") },
  ];
  const focus = [
    { title: t(lang, "about.focus.mission.title"), body: t(lang, "about.focus.mission.body") },
    { title: t(lang, "about.focus.philosophy.title"), body: t(lang, "about.focus.philosophy.body") },
    { title: t(lang, "about.focus.governance.title"), body: t(lang, "about.focus.governance.body") },
    { title: t(lang, "about.focus.safety.title"), body: t(lang, "about.focus.safety.body") },
    { title: t(lang, "about.focus.standards.title"), body: t(lang, "about.focus.standards.body") },
    { title: t(lang, "about.focus.brand.title"), body: t(lang, "about.focus.brand.body") },
  ];

  return (
    <main className="page">
      <PageHeader
        eyebrow={t(lang, "sub.about.eyebrow")}
        eyebrowClass="eyebrow-blue"
        title={t(lang, "sub.about.title")}
      />

      <section data-fade>
        <p className="section-title" style={{ maxWidth: 920 }}>
          {t(lang, "about.section1.title")}
        </p>
        <p className="section-lead" style={{ marginTop: 24 }}>
          {t(lang, "about.section1.body")}
        </p>
        <div style={{ marginTop: 24 }}>
          <ConceptBadge variant="conceptual" />
        </div>
      </section>

      <section data-fade>
        <div className="about-grid">
          {facts.map((fact) => (
            <div className="about-field" key={fact.label}>
              <div className="label">{fact.label}</div>
              <div className="value">{fact.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="route-index-group" data-fade aria-labelledby="company-focus-title">
        <p className="eyebrow" id="company-focus-title">{t(lang, "about.focus.eyebrow")}</p>
        <div className="route-index-list">
          {focus.map((item) => (
            <div className="route-index-item" key={item.title}>
              <span>
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section data-fade style={{ marginTop: 96, borderTop: "1px solid var(--hairline)", paddingTop: 64 }}>
        <div style={{ display: "flex", gap: 48, alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ flex: "0 0 320px", maxWidth: 400 }}>
            <AssetImage
              src="/assets/brand-book-cover.png"
              alt="AUREN Brand Book cover — visual identity system documentation"
              width={400}
              height={560}
              style={{ width: "100%", height: "auto", border: "1px solid var(--hairline)" }}
            />
          </div>
          <div style={{ flex: 1, minWidth: 280 }}>
            <p className="eyebrow" style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>
              {t(lang, "about.posture.eyebrow")}<ConceptBadge variant="conceptual" />
            </p>
            <p className="section-title" style={{ fontSize: "clamp(28px, 3.4vw, 48px)", maxWidth: 880 }}>
              {t(lang, "about.posture.title")}
            </p>
            <p className="section-lead" style={{ marginTop: 16 }}>
              {t(lang, "about.posture.body")}
            </p>
          </div>
        </div>
      </section>

      <section className="route-index-group" data-fade aria-labelledby="company-related-title">
        <p className="eyebrow" id="company-related-title">{t(lang, "about.related")}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href={SITE_ROUTES.network}>
            <span>
              <strong>{t(lang, "about.related.network.title")}</strong>
              <span>{t(lang, "about.related.network.body")}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="route-index-item" href={SITE_ROUTES.journal}>
            <span>
              <strong>{t(lang, "about.related.journal.title")}</strong>
              <span>{t(lang, "about.related.journal.body")}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
