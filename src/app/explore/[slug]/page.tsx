import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EditorialDetail from "@/components/content/editorial-detail";
import { explorePages, getSectionPage } from "@/lib/section-pages";

export const dynamicParams = false;
export function generateStaticParams() { return explorePages.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getSectionPage(explorePages, (await params).slug);
  if (!page) return {};
  return {
    title: `${page.title.en} — AUREN Explore`,
    description: page.summary.en,
    alternates: {
      canonical: `/explore/${page.slug}`,
      languages: { "zh-CN": `/explore/${page.slug}?lang=zh-CN`, en: `/explore/${page.slug}?lang=en` },
    },
  };
}

export default async function ExploreDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getSectionPage(explorePages, (await params).slug);
  if (!page) notFound();
  return <EditorialDetail page={page} section="explore" backHref="/explore" backLabel={{ en: "Explore", zh: "返回探索" }} />;
}
