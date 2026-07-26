"use client";

import RouteIndex from "@/components/sections/route-index";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ExplorePage() {
  return (
    <RouteIndex
      eyebrowKey="explore.eyebrow"
      titleKey="explore.title"
      leadKey="explore.lead"
      groups={[
        {
          titleKey: "explore.experience",
          items: [
            { href: `${SITE_ROUTES.home}#path`, titleKey: "explore.path.title", bodyKey: "explore.path.body" },
            { href: SITE_ROUTES.transit, titleKey: "explore.transit.title", bodyKey: "explore.transit.body" },
            { href: SITE_ROUTES.habitat, titleKey: "explore.habitat.title", bodyKey: "explore.habitat.body" },
          ],
        },
        {
          titleKey: "explore.records",
          items: [
            { href: SITE_ROUTES.archive, titleKey: "explore.archive.title", bodyKey: "explore.archive.body" },
            { href: SITE_ROUTES.missions, titleKey: "explore.missions.title", bodyKey: "explore.missions.body" },
          ],
        },
      ]}
    />
  );
}
