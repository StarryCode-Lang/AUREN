"use client";

import Link from "next/link";
import ConceptBadge from "@/components/sections/concept-badge";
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
        <ConceptBadge variant={record.status === "ARCHIVED" ? "concept" : "conceptual"} />
        {record.secondaryStatus ? <span className="content-status">{record.secondaryStatus}</span> : null}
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

      <Link className="text-link content-back" href={backHref}>← {backLabel[lang]}</Link>
    </article>
  );
}
