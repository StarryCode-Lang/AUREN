import type { MetadataRoute } from "next";
import { archiveRecords, journalEntries, missionRecords } from "@/lib/content";
import { companyPages, explorePages, networkPages } from "@/lib/section-pages";
import { SITE_ROUTES } from "@/lib/site-map";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auren-foundation-demo.roberfan.chatgpt.site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    ...Object.values(SITE_ROUTES),
    ...archiveRecords.map((record) => `${SITE_ROUTES.archive}/${record.slug}`),
    ...missionRecords.map((record) => `${SITE_ROUTES.missions}/${record.slug}`),
    ...journalEntries.map((entry) => `${SITE_ROUTES.journal}/${entry.slug}`),
    ...explorePages.map((page) => `${SITE_ROUTES.explore}/${page.slug}`),
    ...networkPages.map((page) => `${SITE_ROUTES.network}/${page.slug}`),
    ...companyPages.map((page) => `${SITE_ROUTES.company}/${page.slug}`),
  ]);

  return [...paths].map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date(),
    alternates: {
      languages: {
        "zh-CN": new URL(`${path}?lang=zh-CN`, siteUrl).toString(),
        en: new URL(`${path}?lang=en`, siteUrl).toString(),
      },
    },
  }));
}
