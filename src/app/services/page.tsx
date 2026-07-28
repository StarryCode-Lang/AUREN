"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ServicesPage() {
  const { lang } = useLang();
  const services = [
    { href: SITE_ROUTES.transit, titleKey: "services.transit.title", bodyKey: "services.transit.body", image: "/assets/transit-spacecraft-day.webp", nightImage: "/assets/transit-spacecraft.png", alt: "AUREN transit spacecraft concept", code: "01" },
    { href: SITE_ROUTES.habitat, titleKey: "services.habitat.title", bodyKey: "services.habitat.body", image: "/assets/lunar-habitat-residential-module-v2.png", nightImage: undefined, alt: "AUREN lunar residential habitat module concept", code: "02" },
    { href: SITE_ROUTES.identity, titleKey: "services.identity.title", bodyKey: "services.identity.body", image: "/assets/identity-passport.png", nightImage: undefined, alt: "AUREN identity document concept", code: "03" },
    { href: SITE_ROUTES.logistics, titleKey: "services.logistics.title", bodyKey: "services.logistics.body", image: "/assets/lunar-logistics-transfer-bay-v2.png", nightImage: undefined, alt: "AUREN lunar logistics transfer bay concept", code: "04" },
  ];

  return (
    <main className="page services-page">
      <PageHeader eyebrow={t(lang, "services.eyebrow")} title={t(lang, "services.title")} />
      <section className="services-intro" data-fade>
        <ConceptBadge variant="simulated" />
        <p className="section-lead">{t(lang, "services.lead")}</p>
      </section>
      <section className="services-rail" aria-labelledby="services-rail-title">
        <p className="eyebrow" id="services-rail-title">{t(lang, "services.systems")}</p>
        <div className="services-list">
          {services.map((service) => (
            <Link className="service-entry" href={service.href} key={service.href} data-fade>
              <div className="service-entry-copy">
                <span className="service-code">{service.code}</span>
                <h2>{t(lang, service.titleKey)}</h2>
                <p>{t(lang, service.bodyKey)}</p>
                <span className="text-link">{lang === "zh" ? "查看服务概念" : "View service concept"}<span aria-hidden="true">→</span></span>
              </div>
              <div className="service-entry-media" data-media-reveal>
                <AssetImage src={service.image} nightSrc={service.nightImage} alt={service.alt} fill sizes="(max-width: 900px) 100vw, 40vw" loading={service.code === "01" ? "eager" : "lazy"} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
