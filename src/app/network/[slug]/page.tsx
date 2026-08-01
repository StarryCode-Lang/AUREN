import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EditorialDetail from "@/components/content/editorial-detail";
import { getSectionPage, networkPages } from "@/lib/section-pages";

export const dynamicParams = false;
export function generateStaticParams() { return networkPages.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getSectionPage(networkPages, (await params).slug);
  if (!page) return {};
  return {
    title: `${page.title.en} — AUREN Network`,
    description: page.summary.en,
    alternates: {
      canonical: `/network/${page.slug}`,
      languages: { "zh-CN": `/network/${page.slug}?lang=zh-CN`, en: `/network/${page.slug}?lang=en` },
    },
  };
}

export default async function NetworkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getSectionPage(networkPages, (await params).slug);
  if (!page) notFound();
  return <EditorialDetail page={page} section="network" backHref="/network" backLabel={{ en: "Network", zh: "返回网络" }} />;
}
