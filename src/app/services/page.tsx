"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/ui/concept-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { localize } from "@/content/records";
import { servicePages } from "@/content/services";

export default function ServicesPage() {
  const { lang } = useLang();
  return (
    <div className="page services-page">
      <PageHeader eyebrow={t(lang, "services.eyebrow")} title={t(lang, "services.title")} />
      <section className="services-intro" data-fade>
        <ConceptBadge variant="simulated" />
        <div>
          <p className="section-lead">{t(lang, "services.lead")}</p>
          <p className="section-boundary-note">{lang === "zh" ? "这里回答“系统能如何支持用户”。如果你想先看场景，请进入探索；如果你想理解接口与依赖，请进入网络。" : "This section answers how the system could support a user. For scenes, use Explore; for interfaces and dependencies, use Network."}</p>
        </div>
      </section>
      <section className="services-rail" aria-labelledby="services-rail-title">
        <p className="eyebrow" id="services-rail-title">{t(lang, "services.systems")}</p>
        <div className="services-list">
          {servicePages.map((service, index) => (
            <Link className="service-entry" href={`/services/${service.slug}`} prefetch={false} key={service.slug} data-fade>
              <div className="service-entry-copy">
                <span className="service-code">{String(index + 1).padStart(2, "0")} · {localize(service.eyebrow, lang)}</span>
                <h2>{localize(service.title, lang)}</h2>
                <p>{localize(service.need, lang)}</p>
                <span className="text-link">{lang === "zh" ? "查看服务概念" : "View service concept"}<span aria-hidden="true">→</span></span>
              </div>
              <div className="service-entry-media" data-media-reveal>
                <AssetImage src={service.image.src} nightSrc={service.image.nightSrc} alt={localize(service.image.alt, lang)} fill sizes="(max-width: 900px) 100vw, 40vw" loading={index === 0 ? "eager" : "lazy"} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
