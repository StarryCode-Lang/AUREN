"use client";

import Link from "@/components/ui/static-link";
import StatusBadge from "@/components/ui/status-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { localize, localizeStatus, type RecordEntry } from "@/content/records";

export default function RecordCollection({ records, kind }: { records: RecordEntry[]; kind: "archive" | "missions" }) {
  const { lang } = useLang();
  const archive = kind === "archive";
  const base = archive ? "/explore/archive" : "/explore/missions";

  return (
    <div className="page content-collection">
      <PageHeader
        eyebrow={archive ? "ARCHIVED RECORDS" : "MISSION TRACKING"}
        title={lang === "zh" ? (archive ? "探索档案" : "任务跟进") : (archive ? "Exploration Archive" : "Mission Tracking")}
      />
      <StatusBadge status={archive ? "SOURCED RECORD" : "CONFIRMED"} />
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
              <small>{localizeStatus(record.status, lang)}{record.secondaryStatus ? ` / ${localizeStatus(record.secondaryStatus, lang)}` : ""}</small>
              <small>{localize(record.organization, lang)} · {localize(record.period, lang)} · {lang === "zh" ? "审核" : "Reviewed"} {record.reviewedAt}</small>
              <span>{localize(record.summary, lang)}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
