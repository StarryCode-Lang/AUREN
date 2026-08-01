"use client";

import Link from "@/components/ui/static-link";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import PageHeader from "@/components/sections/page-header";

type RouteItem = {
  href: string;
  titleKey: string;
  bodyKey: string;
};

type RouteIndexProps = {
  eyebrowKey: string;
  titleKey: string;
  leadKey: string;
  groups: { titleKey: string; items: RouteItem[] }[];
};

export default function RouteIndex({ eyebrowKey, titleKey, leadKey, groups }: RouteIndexProps) {
  const { lang } = useLang();

  return (
    <div className="page route-index">
      <PageHeader eyebrow={t(lang, eyebrowKey)} title={t(lang, titleKey)} />
      <p className="section-lead" data-fade>{t(lang, leadKey)}</p>
      {groups.map((group) => (
        <section className="route-index-group" data-fade key={group.titleKey}>
          <p className="eyebrow">{t(lang, group.titleKey)}</p>
          <div className="route-index-list">
            {group.items.map((item) => (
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
      ))}
    </div>
  );
}
