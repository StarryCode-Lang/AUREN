"use client";

import Link from "@/components/ui/static-link";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import ConceptBadge, { type ConceptVariant } from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import AssetImage from "@/components/ui/asset-image";

type Props = {
  eyebrowKey: string;
  titleKey: string;
  bodyKey: string;
  variant: ConceptVariant;
  backHref: string;
  backKey: string;
  action?: { href: string; key: string };
  media?: { src: string; nightSrc?: string; alt: string };
};

export default function ConceptLanding({
  eyebrowKey,
  titleKey,
  bodyKey,
  variant,
  backHref,
  backKey,
  action,
  media,
}: Props) {
  const { lang } = useLang();

  return (
    <main className="page concept-landing">
      <PageHeader eyebrow={t(lang, eyebrowKey)} title={t(lang, titleKey)} />
      <ConceptBadge variant={variant} />
      <p className="section-lead">{t(lang, bodyKey)}</p>
      {media ? <figure className="concept-landing-media" data-fade><AssetImage src={media.src} nightSrc={media.nightSrc} alt={media.alt} fill sizes="(max-width: 900px) 100vw, 960px" loading="eager" /></figure> : null}
      <div className="concept-landing-actions">
        <Link href={backHref} className="text-link">{t(lang, backKey)} →</Link>
        {action ? <Link href={action.href} className="text-link">{t(lang, action.key)} →</Link> : null}
      </div>
    </main>
  );
}
