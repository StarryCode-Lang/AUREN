import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecordDetail from "@/components/content/record-detail";
import { archiveRecords, getArchiveRecord } from "@/content/records";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRecords.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const record = getArchiveRecord((await params).slug);
  if (!record) return {};
  return {
    title: `${record.title.en} — AUREN Exploration Archive`,
    description: record.summary.en,
    alternates: {
      canonical: `/explore/archive/${record.slug}`,
      languages: { "zh-CN": `/explore/archive/${record.slug}?lang=zh-CN`, en: `/explore/archive/${record.slug}?lang=en` },
    },
  };
}

export default async function ArchiveDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const record = getArchiveRecord((await params).slug);
  if (!record) notFound();
  return <RecordDetail record={record} backHref="/explore/archive" backLabel={{ en: "Exploration Archive", zh: "返回探索档案" }} />;
}
