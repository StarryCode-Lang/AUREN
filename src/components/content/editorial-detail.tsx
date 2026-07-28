"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { localize } from "@/lib/content";
import type { SectionPage } from "@/lib/section-pages";

export default function EditorialDetail({ page, backHref, backLabel }: {
  page: SectionPage;
  backHref: string;
  backLabel: { en: string; zh: string };
}) {
  const { lang } = useLang();
  return (
    <article className="page editorial-detail">
      <PageHeader eyebrow={localize(page.eyebrow, lang)} title={localize(page.title, lang)} />
      <ConceptBadge variant={page.status === "SIMULATED" ? "simulated" : "conceptual"} />
      <p className="section-lead">{localize(page.summary, lang)}</p>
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
      <Link className="text-link content-back" href={backHref}>← {backLabel[lang]}</Link>
    </article>
  );
}
