"use client";

import Link from "next/link";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import ConceptBadge, { type ConceptVariant } from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";

type Props = {
  eyebrowKey: string;
  titleKey: string;
  bodyKey: string;
  variant: ConceptVariant;
  backHref: string;
  backKey: string;
  action?: { href: string; key: string };
};

export default function ConceptLanding({
  eyebrowKey,
  titleKey,
  bodyKey,
  variant,
  backHref,
  backKey,
  action,
}: Props) {
  const { lang } = useLang();

  return (
    <main className="page concept-landing">
      <PageHeader eyebrow={t(lang, eyebrowKey)} title={t(lang, titleKey)} />
      <ConceptBadge variant={variant} />
      <p className="section-lead">{t(lang, bodyKey)}</p>
      <div className="concept-landing-actions">
        <Link href={backHref} className="text-link">{t(lang, backKey)} →</Link>
        {action ? <Link href={action.href} className="text-link">{t(lang, action.key)} →</Link> : null}
      </div>
    </main>
  );
}
