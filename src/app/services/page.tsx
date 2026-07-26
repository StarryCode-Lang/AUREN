"use client";

import RouteIndex from "@/components/sections/route-index";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ServicesPage() {
  return (
    <RouteIndex
      eyebrowKey="services.eyebrow"
      titleKey="services.title"
      leadKey="services.lead"
      groups={[
        {
          titleKey: "services.systems",
          items: [
            { href: SITE_ROUTES.transit, titleKey: "services.transit.title", bodyKey: "services.transit.body" },
            { href: SITE_ROUTES.habitat, titleKey: "services.habitat.title", bodyKey: "services.habitat.body" },
            { href: SITE_ROUTES.identity, titleKey: "services.identity.title", bodyKey: "services.identity.body" },
            { href: SITE_ROUTES.logistics, titleKey: "services.logistics.title", bodyKey: "services.logistics.body" },
          ],
        },
      ]}
    />
  );
}
