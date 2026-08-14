import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecordDetail from "@/components/content/record-detail";
import { missionRecords, getMissionRecord } from "@/content/records";

export const dynamicParams = false;

export function generateStaticParams() {
  return missionRecords.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const record = getMissionRecord((await params).slug);
  if (!record) return {};
  return {
    title: `${record.title.en} — AUREN Mission Tracking`,
    description: record.summary.en,
    alternates: {
      canonical: `/explore/missions/${record.slug}`,
      languages: { "zh-CN": `/explore/missions/${record.slug}?lang=zh-CN`, en: `/explore/missions/${record.slug}?lang=en` },
    },
  };
}

export default async function MissionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const record = getMissionRecord((await params).slug);
  if (!record) notFound();
  return <RecordDetail record={record} backHref="/explore/missions" backLabel={{ en: "Mission Tracking", zh: "返回任务跟进" }} />;
}
