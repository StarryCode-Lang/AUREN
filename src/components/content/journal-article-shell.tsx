"use client";

import type { ReactNode } from "react";
import Link from "@/components/ui/static-link";
import PageHeader from "@/components/ui/page-header";
import StatusBadge from "@/components/ui/status-badge";
import { useLang } from "@/components/providers/language-provider";
import { getJournalEntry, localize } from "@/content/records";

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
      <Link className="text-link content-back" href="/journal">← {lang === "zh" ? "返回日志" : "Journal"}</Link>
    </article>
  );
}
