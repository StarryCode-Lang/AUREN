"use client";

import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import PageHeader from "@/components/sections/page-header";
import ConceptBadge from "@/components/sections/concept-badge";

export default function JournalPage() {
  const { lang } = useLang();

  const ENTRIES = [
    {
      date: "2034.03.18",
      tag: t(lang, "jour.tags.transit"),
      title: t(lang, "jour.entry1.title"),
      body: t(lang, "jour.entry1.body"),
    },
    {
      date: "2034.02.27",
      tag: t(lang, "jour.tags.network"),
      title: t(lang, "jour.entry2.title"),
      body: t(lang, "jour.entry2.body"),
    },
    {
      date: "2034.01.12",
      tag: t(lang, "jour.tags.habitat"),
      title: t(lang, "jour.entry3.title"),
      body: t(lang, "jour.entry3.body"),
    },
    {
      date: "2033.11.03",
      tag: t(lang, "jour.tags.infra"),
      title: t(lang, "jour.entry4.title"),
      body: t(lang, "jour.entry4.body"),
    },
    {
      date: "2033.08.21",
      tag: t(lang, "jour.tags.identity"),
      title: t(lang, "jour.entry5.title"),
      body: t(lang, "jour.entry5.body"),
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
      <div className="journal-list" style={{ marginTop: 64 }}>
        {ENTRIES.map((e) => (
          <article className="journal-item" data-fade key={`${e.date}-${e.tag}`}>
            <span className="date">{e.date}</span>
            <div>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
            </div>
            <span className="tag">{e.tag}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
