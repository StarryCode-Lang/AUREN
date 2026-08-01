"use client";

import Link from "@/components/ui/static-link";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import AssetImage from "@/components/ui/asset-image";

type StaticItem = {
  titleKey: string;
  bodyKey: string;
};

type LinkItem = StaticItem & {
  href: string;
};

type Props = {
  eyebrowKey: string;
  titleKey: string;
  leadKey: string;
  standardTitleKey: string;
  standardItems: StaticItem[];
  relatedTitleKey: string;
  relatedItems: LinkItem[];
  media?: { src: string; alt: string };
};

export default function RecordSkeleton({
  eyebrowKey,
  titleKey,
  leadKey,
  standardTitleKey,
  standardItems,
  relatedTitleKey,
  relatedItems,
  media,
}: Props) {
  const { lang } = useLang();

  return (
    <main className="page route-index">
      <PageHeader eyebrow={t(lang, eyebrowKey)} title={t(lang, titleKey)} />
      <ConceptBadge variant="conceptual" />
      <p className="section-lead" data-fade>{t(lang, leadKey)}</p>
      {media ? <figure className="record-skeleton-media" data-fade><AssetImage src={media.src} alt={media.alt} fill sizes="(max-width: 900px) 100vw, 960px" loading="eager" /></figure> : null}

      <section className="route-index-group" data-fade aria-labelledby="record-standard-title">
        <p className="eyebrow" id="record-standard-title">{t(lang, standardTitleKey)}</p>
        <div className="route-index-list">
          {standardItems.map((item) => (
            <div className="route-index-item" key={item.titleKey}>
              <span>
                <strong>{t(lang, item.titleKey)}</strong>
                <span>{t(lang, item.bodyKey)}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="route-index-group" data-fade aria-labelledby="record-related-title">
        <p className="eyebrow" id="record-related-title">{t(lang, relatedTitleKey)}</p>
        <div className="route-index-list">
          {relatedItems.map((item) => (
            <Link className="route-index-item" href={item.href} key={item.href}>
              <span>
                <strong>{t(lang, item.titleKey)}</strong>
                <span>{t(lang, item.bodyKey)}</span>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
