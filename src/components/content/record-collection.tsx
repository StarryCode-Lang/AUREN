"use client";

import Link from "next/link";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { localize, type RecordEntry } from "@/lib/content";

export default function RecordCollection({ records, kind }: { records: RecordEntry[]; kind: "archive" | "missions" }) {
  const { lang } = useLang();
  const archive = kind === "archive";
  const base = archive ? "/explore/archive" : "/explore/missions";

  return (
    <main className="page content-collection">
      <PageHeader
        eyebrow={archive ? "ARCHIVED RECORDS" : "MISSION TRACKING"}
        title={lang === "zh" ? (archive ? "探索档案" : "任务跟进") : (archive ? "Exploration Archive" : "Mission Tracking")}
      />
      <ConceptBadge variant="conceptual" />
      <p className="section-lead" data-fade>
        {lang === "zh"
          ? (archive ? "经过整理并附有可靠来源的月球探索记录。" : "仅跟进已获得官方确认的进行中或计划任务。")
          : (archive ? "Curated lunar exploration records with reliable primary sources." : "Tracking only ongoing or planned missions confirmed by official sources.")}
      </p>
      <div className="content-record-list">
        {records.map((record, index) => (
          <Link href={`${base}/${record.slug}`} className="content-record" data-fade key={record.slug}>
            <span className="content-record-index">{String(index + 1).padStart(2, "0")}</span>
            <span>
              <strong>{localize(record.title, lang)}</strong>
              <small>{record.status}{record.secondaryStatus ? ` / ${record.secondaryStatus}` : ""}</small>
              <span>{localize(record.summary, lang)}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
