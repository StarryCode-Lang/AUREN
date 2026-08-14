"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import StatusBadge from "@/components/ui/status-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { localize } from "@/content/records";
import type { SectionPage } from "@/content/sections";
import { detailPerspective, getDetailNext, type DetailSection } from "@/content/relations";
import BrandMark from "@/components/ui/brand-mark";

export default function EditorialDetail({ page, backHref, backLabel, section }: {
  page: SectionPage;
  backHref: string;
  backLabel: { en: string; zh: string };
  section: DetailSection;
}) {
  const { lang } = useLang();
  const perspective = detailPerspective[section];
  const next = getDetailNext(section, page.slug);
  return (
    <article className="page editorial-detail">
      {section === "company" && page.slug === "brand" ? (
        <div className="company-brand-intro company-brand-intro--detail" data-fade>
          <BrandMark kind="symbol" label={lang === "zh" ? "AUREN 图形标识" : "AUREN symbol mark"} />
          <BrandMark kind="wordmark" language={lang} label={lang === "zh" ? "奥伦" : "AUREN"} />
        </div>
      ) : null}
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
          <AssetImage src={page.image.src} nightSrc={page.image.nightSrc} alt={localize(page.image.alt, lang)} fill sizes="(max-width: 900px) 100vw, 1120px" loading="eager" />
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
      {next ? (
        <section className="route-index-group" data-fade aria-labelledby="detail-next-title">
          <p className="eyebrow" id="detail-next-title">{lang === "zh" ? "本栏目下一步" : "NEXT IN THIS SECTION"}</p>
          <div className="route-index-list">
            <Link className="route-index-item" href={next.href}>
              <span><strong>{localize(next.label, lang)}</strong><span>{localize(next.body, lang)}</span></span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      ) : null}
      <Link className="text-link content-back" href={backHref}>← {backLabel[lang]}</Link>
    </article>
  );
}
