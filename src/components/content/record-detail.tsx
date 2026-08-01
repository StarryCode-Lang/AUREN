"use client";

import Link from "next/link";
import StatusBadge from "@/components/sections/status-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { localize, type RecordEntry } from "@/lib/content";

export default function RecordDetail({ record, backHref, backLabel }: {
  record: RecordEntry;
  backHref: string;
  backLabel: { en: string; zh: string };
}) {
  const { lang } = useLang();

  return (
    <article className="page content-detail">
      <PageHeader eyebrow={record.status} title={localize(record.title, lang)} />
      <div className="content-status-row">
        <StatusBadge status={record.status} />
        {record.secondaryStatus ? <StatusBadge status={record.secondaryStatus} /> : null}
      </div>

      <p className="section-lead" data-fade>{localize(record.summary, lang)}</p>

      <dl className="content-facts" data-fade>
        <div><dt>{lang === "zh" ? "机构" : "Organization"}</dt><dd>{localize(record.organization, lang)}</dd></div>
        <div><dt>{lang === "zh" ? "目标" : "Target"}</dt><dd>{localize(record.target, lang)}</dd></div>
        <div><dt>{lang === "zh" ? "类型" : "Type"}</dt><dd>{localize(record.type, lang)}</dd></div>
        <div><dt>{lang === "zh" ? "时间" : "Period"}</dt><dd>{localize(record.period, lang)}</dd></div>
      </dl>

      <section className="content-reading" data-fade>
        <p className="eyebrow">{lang === "zh" ? "目标与影响" : "OBJECTIVE & IMPACT"}</p>
        <p>{localize(record.impact, lang)}</p>
      </section>

      <section className="content-reading" data-fade>
        <p className="eyebrow">{lang === "zh" ? "关键节点" : "KEY MILESTONES"}</p>
        <ol className="content-milestones">
          {record.milestones.map((milestone, index) => (
            <li key={milestone.en}><span>{String(index + 1).padStart(2, "0")}</span>{localize(milestone, lang)}</li>
          ))}
        </ol>
      </section>

      <section className="content-reading" data-fade>
        <p className="eyebrow">{lang === "zh" ? "可靠来源" : "RELIABLE SOURCES"}</p>
        <div className="content-sources">
          {record.sources.map((source) => (
            <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label}<span aria-hidden="true">↗</span></a>
          ))}
        </div>
        <p className="content-reviewed">{lang === "zh" ? "最后审核" : "Last reviewed"} · {record.reviewedAt}</p>
      </section>

      <section className="route-index-group" data-fade aria-labelledby="record-continue-title">
        <p className="eyebrow" id="record-continue-title">{lang === "zh" ? "继续" : "CONTINUE"}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href={record.status === "ARCHIVED" ? "/explore/missions" : "/explore/archive"}>
            <span><strong>{lang === "zh" ? (record.status === "ARCHIVED" ? "查看当前任务" : "查看历史档案") : (record.status === "ARCHIVED" ? "View current missions" : "View historical archive")}</strong><span>{lang === "zh" ? "将这条记录放回完整的探索时间层。" : "Place this record in the wider exploration timeline."}</span></span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="route-index-item" href="/journal/maps-to-corridors">
            <span><strong>{lang === "zh" ? "阅读：从地图到路径" : "Read: From maps to corridors"}</strong><span>{lang === "zh" ? "理解可靠观测如何成为路线背景。" : "Understand how verified observations become route context."}</span></span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Link className="text-link content-back" href={backHref}>← {backLabel[lang]}</Link>
    </article>
  );
}
