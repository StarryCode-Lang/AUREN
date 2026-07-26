"use client";

import LegacyRedirect from "@/components/layout/legacy-redirect";
import { SITE_ROUTES } from "@/lib/site-map";

export default function IdentityLegacyPage() {
  return <LegacyRedirect href={SITE_ROUTES.identity} />;
}
