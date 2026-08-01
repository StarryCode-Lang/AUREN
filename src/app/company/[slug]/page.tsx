import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EditorialDetail from "@/components/content/editorial-detail";
import { companyPages, getSectionPage } from "@/lib/section-pages";

export const dynamicParams = false;
export function generateStaticParams() { return companyPages.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getSectionPage(companyPages, (await params).slug);
  if (!page) return {};
  return {
    title: `${page.title.en} — AUREN Company`,
    description: page.summary.en,
    alternates: {
      canonical: `/company/${page.slug}`,
      languages: { "zh-CN": `/company/${page.slug}?lang=zh-CN`, en: `/company/${page.slug}?lang=en` },
    },
  };
}

export default async function CompanyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getSectionPage(companyPages, (await params).slug);
  if (!page) notFound();
  return <EditorialDetail page={page} section="company" backHref="/company" backLabel={{ en: "Company", zh: "返回公司" }} />;
}
