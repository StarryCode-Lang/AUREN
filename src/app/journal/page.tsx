"use client";

import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import PageHeader from "@/components/sections/page-header";
import ConceptBadge from "@/components/sections/concept-badge";
import Link from "next/link";
import { SITE_ROUTES } from "@/lib/site-map";

export default function JournalPage() {
  const { lang } = useLang();

  const LANES = [
    {
      index: "01",
      tag: t(lang, "journal.lane.missions.tag"),
      title: t(lang, "journal.lane.missions.title"),
      body: t(lang, "journal.lane.missions.body"),
    },
    {
      index: "02",
      tag: t(lang, "journal.lane.engineering.tag"),
      title: t(lang, "journal.lane.engineering.title"),
      body: t(lang, "journal.lane.engineering.body"),
    },
    {
      index: "03",
      tag: t(lang, "journal.lane.habitat.tag"),
      title: t(lang, "journal.lane.habitat.title"),
      body: t(lang, "journal.lane.habitat.body"),
    },
    {
      index: "04",
      tag: t(lang, "journal.lane.research.tag"),
      title: t(lang, "journal.lane.research.title"),
      body: t(lang, "journal.lane.research.body"),
    },
    {
      index: "05",
      tag: t(lang, "journal.lane.updates.tag"),
      title: t(lang, "journal.lane.updates.title"),
      body: t(lang, "journal.lane.updates.body"),
    },
    {
      index: "06",
      tag: t(lang, "journal.lane.stories.tag"),
      title: t(lang, "journal.lane.stories.title"),
      body: t(lang, "journal.lane.stories.body"),
    },
  ];

  return (
    <div className="page">
      <PageHeader
        eyebrow={t(lang, "sub.journal.eyebrow")}
        title={t(lang, "sub.journal.title")}
        docRef={`${t(lang, "doc.document")} AU-JR-0001`}
      />
      <p className="section-lead" data-fade>
        {t(lang, "sub.journal.lead")}
      </p>
      <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 32 }}>
        <ConceptBadge variant="conceptual" />
      </div>
      <p className="section-lead" data-fade style={{ marginTop: 0 }}>
        {t(lang, "journal.boundary")}
      </p>
      <div className="journal-list" style={{ marginTop: 64 }}>
        {LANES.map((lane) => (
          <article className="journal-item" data-fade key={lane.index}>
            <span className="date">{lane.index}</span>
            <div>
              <h3>{lane.title}</h3>
              <p>{lane.body}</p>
            </div>
            <span className="tag">{lane.tag}</span>
          </article>
        ))}
      </div>
      <section className="route-index-group" data-fade aria-labelledby="journal-related-title">
        <p className="eyebrow" id="journal-related-title">{t(lang, "journal.related")}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href={SITE_ROUTES.archive}>
            <span>
              <strong>{t(lang, "journal.related.archive.title")}</strong>
              <span>{t(lang, "journal.related.archive.body")}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="route-index-item" href={SITE_ROUTES.missions}>
            <span>
              <strong>{t(lang, "journal.related.missions.title")}</strong>
              <span>{t(lang, "journal.related.missions.body")}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
