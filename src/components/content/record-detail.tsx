"use client";

import Link from "@/components/ui/static-link";
import StatusBadge from "@/components/ui/status-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { localize, localizeStatus, type RecordEntry } from "@/content/records";

export default function RecordDetail({ record, backHref, backLabel }: {
  record: RecordEntry;
  backHref: string;
  backLabel: { en: string; zh: string };
}) {
  const { lang } = useLang();

  return (
    <article className="page content-detail">
      <PageHeader eyebrow={localizeStatus(record.status, lang)} title={localize(record.title, lang)} />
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

      {"latestUpdate" in record ? (
        <section className="content-reading mission-current" data-fade>
          <p className="eyebrow">{lang === "zh" ? "当前任务状态" : "CURRENT MISSION STATE"}</p>
          <dl className="content-facts">
            <div><dt>{lang === "zh" ? "最新进展" : "Latest update"}</dt><dd>{localize(record.latestUpdate, lang)}</dd></div>
            <div><dt>{lang === "zh" ? "下一关键节点" : "Next milestone"}</dt><dd>{localize(record.nextMilestone, lang)}</dd></div>
            <div><dt>{lang === "zh" ? "更新时间" : "Updated"}</dt><dd>{record.updatedAt}</dd></div>
            <div><dt>{lang === "zh" ? "可信度" : "Confidence"}</dt><dd>{localizeStatus(record.confidenceStatus, lang)}</dd></div>
          </dl>
        </section>
      ) : null}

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

      <Link className="text-link content-back" href={backHref}>← {backLabel[lang]}</Link>
    </article>
  );
}
