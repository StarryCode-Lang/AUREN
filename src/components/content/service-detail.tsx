"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { localize } from "@/lib/content";
import type { ServicePage } from "@/lib/service-pages";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ServiceDetail({ page }: { page: ServicePage }) {
  const { lang } = useLang();

  return (
    <main className="page service-detail">
      <PageHeader eyebrow={localize(page.eyebrow, lang)} title={localize(page.title, lang)} />
      <div className="detail-intro" data-fade>
        <ConceptBadge variant={page.status === "SIMULATED" ? "simulated" : "conceptual"} />
        <p className="section-lead">{localize(page.summary, lang)}</p>
      </div>

      <section className="detail-question" data-fade aria-labelledby="service-need-title">
        <p className="eyebrow" id="service-need-title">{lang === "zh" ? "用户需要" : "USER NEED"}</p>
        <blockquote>{localize(page.need, lang)}</blockquote>
      </section>

      <figure className="editorial-detail-media" data-media-reveal>
        <AssetImage src={page.image.src} nightSrc={page.image.nightSrc} alt={page.image.alt} fill sizes="(max-width: 900px) 100vw, 1120px" loading="eager" />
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

      <section className="route-index-group" data-fade aria-labelledby="service-related-title">
        <p className="eyebrow" id="service-related-title">{lang === "zh" ? "继续理解" : "CONTINUE"}</p>
        <div className="route-index-list">
          {page.related.map((item) => (
            <Link className="route-index-item" href={item.href} key={item.href}>
              <span><strong>{localize(item.label, lang)}</strong><span>{localize(item.body, lang)}</span></span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
      <Link className="text-link content-back" href={SITE_ROUTES.services}>← {lang === "zh" ? "返回服务" : "Services"}</Link>
    </main>
  );
}
