"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import StatusBadge from "@/components/sections/status-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { localize } from "@/lib/content";
import type { SectionPage } from "@/lib/section-pages";
import { detailPerspective, getDetailRelations, type DetailSection } from "@/lib/site-relations";

export default function EditorialDetail({ page, backHref, backLabel, section }: {
  page: SectionPage;
  backHref: string;
  backLabel: { en: string; zh: string };
  section: DetailSection;
}) {
  const { lang } = useLang();
  const perspective = detailPerspective[section];
  const related = getDetailRelations(section, page.slug);
  return (
    <article className="page editorial-detail">
      <PageHeader eyebrow={localize(page.eyebrow, lang)} title={localize(page.title, lang)} />
      <StatusBadge status={page.status} />
      <p className="section-lead">{localize(page.summary, lang)}</p>
      <section className="detail-perspective" data-fade aria-labelledby="detail-perspective-title">
        <div>
          <p className="eyebrow" id="detail-perspective-title">{localize(perspective.label, lang)}</p>
          <h2>{localize(perspective.question, lang)}</h2>
        </div>
        <p>{localize(perspective.boundary, lang)}</p>
      </section>
      {page.image ? (
        <figure className="editorial-detail-media" data-media-reveal>
          <AssetImage src={page.image.src} nightSrc={page.image.nightSrc} alt={page.image.alt} fill sizes="(max-width: 900px) 100vw, 1120px" />
        </figure>
      ) : null}
      <div className="editorial-points">
        {page.points.map((point, index) => (
          <section className="editorial-point" data-fade key={point.title.en}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{localize(point.title, lang)}</h2>
            <p>{localize(point.body, lang)}</p>
          </section>
        ))}
      </div>
      {related.length ? (
        <section className="route-index-group" data-fade aria-labelledby="detail-related-title">
          <p className="eyebrow" id="detail-related-title">{lang === "zh" ? "在系统中的关系" : "RELATIONSHIPS"}</p>
          <div className="route-index-list">
            {related.map((item) => (
              <Link className="route-index-item" href={item.href} key={item.href}>
                <span><strong>{localize(item.label, lang)}</strong><span>{localize(item.body, lang)}</span></span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <Link className="text-link content-back" href={backHref}>← {backLabel[lang]}</Link>
    </article>
  );
}
