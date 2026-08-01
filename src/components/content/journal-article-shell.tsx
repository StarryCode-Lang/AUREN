"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import PageHeader from "@/components/sections/page-header";
import StatusBadge from "@/components/sections/status-badge";
import { useLang } from "@/hooks/use-lang";
import { getJournalEntry, localize } from "@/lib/content";

export default function JournalArticleShell({ slug, children }: { slug: string; children: ReactNode }) {
  const { lang } = useLang();
  const entry = getJournalEntry(slug);
  if (!entry) return null;

  return (
    <article className="page journal-article">
      <PageHeader eyebrow={localize(entry.category, lang)} title={localize(entry.title, lang)} />
      <StatusBadge status="EDITORIAL" />
      <p className="section-lead">{localize(entry.summary, lang)}</p>
      <div className="journal-article-body">{children}</div>
      {entry.sources.length ? (
        <section className="content-reading">
          <p className="eyebrow">{lang === "zh" ? "来源" : "SOURCES"}</p>
          <div className="content-sources">
            {entry.sources.map((source) => (
              <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label}<span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </section>
      ) : null}
      <p className="content-reviewed">{lang === "zh" ? "最后审核" : "Last reviewed"} · {entry.reviewedAt}</p>
      <section className="route-index-group" aria-labelledby="article-continue-title">
        <p className="eyebrow" id="article-continue-title">{lang === "zh" ? "继续" : "CONTINUE"}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href={slug === "shared-interfaces" ? "/company/standards" : slug === "maps-to-corridors" ? "/network/lunar-orbit" : "/services"}>
            <span><strong>{lang === "zh" ? "回到结构化内容" : "Return to structured content"}</strong><span>{lang === "zh" ? "把文章中的观点放回对应的标准、网络或服务页面。" : "Place the editorial argument back in its standards, network, or service context."}</span></span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <Link className="text-link content-back" href="/journal">← {lang === "zh" ? "返回日志" : "Journal"}</Link>
    </article>
  );
}
