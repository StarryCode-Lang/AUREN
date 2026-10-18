"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/ui/concept-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { localize } from "@/content/records";
import type { ServicePage } from "@/content/services";
import { SITE_ROUTES } from "@/lib/site-map";
import { JourneyContextCard } from "@/components/journey/journey-context-card";

export default function ServiceDetail({ page }: { page: ServicePage }) {
  const { lang } = useLang();

  return (
    <div className="page service-detail">
      <PageHeader eyebrow={localize(page.eyebrow, lang)} title={localize(page.title, lang)} />
      <div className="detail-intro" data-fade>
        <ConceptBadge variant={page.status === "SIMULATED" ? "simulated" : "conceptual"} />
        <p className="section-lead">{localize(page.summary, lang)}</p>
      </div>
      <JourneyContextCard serviceId={page.slug} />

      <section className="detail-question" data-fade aria-labelledby="service-need-title">
        <p className="eyebrow" id="service-need-title">{lang === "zh" ? "用户需要" : "USER NEED"}</p>
        <blockquote>{localize(page.need, lang)}</blockquote>
      </section>

      <figure className="editorial-detail-media" data-media-reveal>
        <AssetImage src={page.image.src} nightSrc={page.image.nightSrc} alt={localize(page.image.alt, lang)} fill sizes="(max-width: 900px) 100vw, 1120px" loading="eager" />
      </figure>

      <section className="editorial-points" aria-label={lang === "zh" ? "概念服务流程" : "Concept service flow"}>
        {page.stages.map((stage, index) => (
          <div className="editorial-point" data-fade key={stage.title.en}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{localize(stage.title, lang)}</h2>
            <p>{localize(stage.body, lang)}</p>
          </div>
        ))}
      </section>

      <section className="detail-boundary" data-fade>
        <p className="eyebrow">{lang === "zh" ? "V1 边界" : "V1 BOUNDARY"}</p>
        <p>{localize(page.boundary, lang)}</p>
      </section>

      <section className="route-index-group" data-fade aria-labelledby="service-next-title">
        <p className="eyebrow" id="service-next-title">{lang === "zh" ? "服务系统下一步" : "NEXT IN SERVICES"}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href={page.next.href}>
            <span><strong>{localize(page.next.label, lang)}</strong><span>{localize(page.next.body, lang)}</span></span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <Link className="text-link content-back" href={SITE_ROUTES.services}>← {lang === "zh" ? "返回服务" : "Services"}</Link>
    </div>
  );
}
