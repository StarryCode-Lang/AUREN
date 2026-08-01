"use client";

import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import PageHeader from "@/components/sections/page-header";
import StatusBadge from "@/components/sections/status-badge";
import Link from "next/link";
import { SITE_ROUTES } from "@/lib/site-map";
import { journalEntries, localize } from "@/lib/content";

export default function JournalPage() {
  const { lang } = useLang();
  const lanes = ["missions", "engineering", "habitat", "research", "updates", "stories"];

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
        <StatusBadge status="EDITORIAL" />
      </div>
      <p className="section-lead" data-fade style={{ marginTop: 0 }}>
        {t(lang, "journal.boundary")}
      </p>
      <section className="journal-lanes" data-fade aria-labelledby="journal-lanes-title">
        <p className="eyebrow" id="journal-lanes-title">{lang === "zh" ? "编辑范围" : "EDITORIAL SCOPE"}</p>
        <div>
          {lanes.map((lane) => (
            <span key={lane}>{t(lang, `journal.lane.${lane}.tag`)}</span>
          ))}
        </div>
      </section>
      <div className="journal-list" style={{ marginTop: 64 }}>
        {journalEntries.map((entry, index) => (
          <Link className="journal-item" data-fade key={entry.slug} href={`/journal/${entry.slug}`}>
            <span className="date">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{localize(entry.title, lang)}</h3>
              <p>{localize(entry.summary, lang)}</p>
              <small>{entry.publishedAt} · {lang === "zh" ? "审核" : "Reviewed"} {entry.reviewedAt}</small>
            </div>
            <span className="tag">{localize(entry.category, lang)}</span>
          </Link>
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
