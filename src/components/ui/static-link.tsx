"use client";

import type { AnchorHTMLAttributes } from "react";
import { useLang } from "@/components/providers/language-provider";

type StaticLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  prefetch?: boolean;
};

// AUREN is deployed as a static export. Native navigation guarantees that the
// hosting layer returns route HTML rather than an RSC payload interpreted as
// HTML on a cold client-side transition.
export default function StaticLink({ href, prefetch: _prefetch, ...props }: StaticLinkProps) {
  const { lang } = useLang();
  const localizedHref = href.startsWith("/") && !href.startsWith("//")
    ? addLanguage(href, lang)
    : href;

  return <a href={localizedHref} {...props} />;
}

function addLanguage(href: string, lang: "en" | "zh") {
  const url = new URL(href, "https://auren.local");
  url.searchParams.set("lang", lang === "zh" ? "zh-CN" : "en");
  return `${url.pathname}${url.search}${url.hash}`;
}
