import type { MetadataRoute } from "next";
import { archiveRecords, journalEntries, missionRecords } from "@/content/records";
import { companyPages, explorePages, networkPages } from "@/content/sections";
import { SITE_ROUTES } from "@/lib/site-map";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auren-foundation-demo.roberfan.chatgpt.site";
const releaseDate = "2026-08-08";

export default function sitemap(): MetadataRoute.Sitemap {
  const datedPaths = new Map<string, string>(Object.values(SITE_ROUTES).map((path) => [path, releaseDate]));
  archiveRecords.forEach((record) => datedPaths.set(`${SITE_ROUTES.archive}/${record.slug}`, record.reviewedAt));
  missionRecords.forEach((record) => datedPaths.set(`${SITE_ROUTES.missions}/${record.slug}`, record.reviewedAt));
  journalEntries.forEach((entry) => datedPaths.set(`${SITE_ROUTES.journal}/${entry.slug}`, entry.reviewedAt));
  explorePages.forEach((page) => datedPaths.set(`${SITE_ROUTES.explore}/${page.slug}`, releaseDate));
  networkPages.forEach((page) => datedPaths.set(`${SITE_ROUTES.network}/${page.slug}`, releaseDate));
  companyPages.forEach((page) => datedPaths.set(`${SITE_ROUTES.company}/${page.slug}`, releaseDate));

  return [...datedPaths].map(([path, lastModified]) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date(lastModified),
    alternates: {
      languages: {
        "zh-CN": new URL(`${path}?lang=zh-CN`, siteUrl).toString(),
        en: new URL(`${path}?lang=en`, siteUrl).toString(),
      },
    },
  }));
}
