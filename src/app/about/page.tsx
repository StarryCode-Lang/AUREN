"use client";

import LegacyRedirect from "@/components/layout/legacy-redirect";
import { SITE_ROUTES } from "@/lib/site-map";

export default function AboutPage() {
  return <LegacyRedirect href={SITE_ROUTES.company} />;
}
