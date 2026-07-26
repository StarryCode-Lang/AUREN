"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import LegacyRedirect from "@/components/layout/legacy-redirect";
import PageHeader from "@/components/sections/page-header";
import ConceptBadge from "@/components/sections/concept-badge";

export default function AboutPage() {
  const pathname = usePathname();
  const { lang } = useLang();

  if (pathname === "/about") return <LegacyRedirect href={SITE_ROUTES.company} />;

  const FACTS = [
    { label: t(lang, "about.fact1.label"), value: t(lang, "about.fact1.value") },
    { label: t(lang, "about.fact2.label"), value: t(lang, "about.fact2.value") },
    { label: t(lang, "about.fact3.label"), value: t(lang, "about.fact3.value") },
    { label: t(lang, "about.fact4.label"), value: t(lang, "about.fact4.value") },
  ];

  const STATS = [
    { label: t(lang, "about.stat.corridor"), metric: "384,400 km" },
    { label: t(lang, "about.stat.residents"), metric: "12,000" },
    { label: t(lang, "about.stat.departures"), metric: "2,400" },
    { label: t(lang, "about.stat.uptime"), metric: "99.999%" },
  ];

  return (
    <div className="page">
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
          {FACTS.map((f) => (
            <div className="about-field" key={f.label}>
              <div className="label">{f.label}</div>
              <div className="value">{f.value}</div>
            </div>
          ))}
        </div>
        <div className="about-stats">
          {STATS.map((s) => (
            <div className="about-stat" key={s.label}>
              <div className="label">{s.label}</div>
              <div className="metric">{s.metric}</div>
            </div>
          ))}
        </div>
      </section>

      <section data-fade style={{ marginTop: 96, borderTop: "1px solid var(--hairline)", paddingTop: 64 }}>
        <div style={{ display: "flex", gap: 48, alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ flex: "0 0 320px", maxWidth: 400 }}>
            <Image
              src="/assets/brand-book-cover.png"
              alt="AUREN Brand Book cover — visual identity system documentation"
              width={400}
              height={560}
              style={{ width: "100%", height: "auto", border: "1px solid var(--hairline)" }}
            />
          </div>
          <div style={{ flex: 1, minWidth: 280 }}>
            <p className="eyebrow" style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>{t(lang, "about.posture.eyebrow")}<ConceptBadge variant="conceptual" /></p>
            <p className="section-title" style={{ fontSize: "clamp(28px, 3.4vw, 48px)", maxWidth: 880 }}>
              {t(lang, "about.posture.title")}
            </p>
            <p className="section-lead" style={{ marginTop: 16 }}>
              {t(lang, "about.posture.body")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
