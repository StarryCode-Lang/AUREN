"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ExplorePage() {
  const { lang } = useLang();
  const experiences = [
    {
      href: `${SITE_ROUTES.home}#path`,
      titleKey: "explore.path.title",
      bodyKey: "explore.path.body",
      image: "/assets/terminal-ert.png",
      alt: "AUREN Earth Gateway terminal concept",
      index: "01",
    },
    {
      href: SITE_ROUTES.transit,
      titleKey: "explore.transit.title",
      bodyKey: "explore.transit.body",
      image: "/assets/transit-vessel.png",
      alt: "AUREN lunar transit vessel concept",
      index: "02",
    },
    {
      href: SITE_ROUTES.habitat,
      titleKey: "explore.habitat.title",
      bodyKey: "explore.habitat.body",
      image: "/assets/habitat-suite.png",
      alt: "AUREN lunar habitat interior concept",
      index: "03",
    },
  ];

  return (
    <main className="page explore-page">
      <PageHeader eyebrow={t(lang, "explore.eyebrow")} title={t(lang, "explore.title")} />

      <section className="explore-intro" data-fade>
        <div>
          <ConceptBadge variant="conceptual" />
          <p className="section-lead">{t(lang, "explore.lead")}</p>
        </div>
        <div className="explore-intro-media" data-media-reveal>
          <AssetImage src="/assets/earth-moon-network-concept.png" alt="AUREN Earth to Moon network concept" fill sizes="(max-width: 800px) 100vw, 48vw" loading="eager" />
        </div>
      </section>

      <section className="explore-sequence" aria-labelledby="explore-experience-title">
        <p className="eyebrow" id="explore-experience-title">{t(lang, "explore.experience")}</p>
        <div className="explore-rows">
          {experiences.map((item) => (
            <Link className="explore-row" href={item.href} key={item.href} data-fade>
              <div className="explore-row-copy">
                <span className="explore-index">{item.index}</span>
                <h2>{t(lang, item.titleKey)}</h2>
                <p>{t(lang, item.bodyKey)}</p>
                <span className="text-link">{lang === "zh" ? "进入体验" : "Enter experience"} <span aria-hidden="true">→</span></span>
              </div>
              <div className="explore-row-media" data-media-reveal>
                <AssetImage src={item.image} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 42vw" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="explore-records" data-fade aria-labelledby="explore-records-title">
        <div>
          <p className="eyebrow" id="explore-records-title">{t(lang, "explore.records")}</p>
          <h2>{lang === "zh" ? "将过去与进行中的探索，放在清楚的时间层中。" : "Keep past and ongoing exploration in clear time layers."}</h2>
        </div>
        <div className="explore-record-links">
          <Link href={SITE_ROUTES.archive}><strong>{t(lang, "explore.archive.title")}</strong><span>{t(lang, "explore.archive.body")}</span><b aria-hidden="true">→</b></Link>
          <Link href={SITE_ROUTES.missions}><strong>{t(lang, "explore.missions.title")}</strong><span>{t(lang, "explore.missions.body")}</span><b aria-hidden="true">→</b></Link>
        </div>
      </section>
    </main>
  );
}
