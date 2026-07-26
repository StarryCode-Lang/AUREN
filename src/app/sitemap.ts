import type { MetadataRoute } from "next";
import { SITE_ROUTES } from "@/lib/site-map";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auren-foundation-demo.roberfan.chatgpt.site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(SITE_ROUTES).map((path) => ({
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
