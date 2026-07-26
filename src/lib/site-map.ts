export const SITE_ROUTES = {
  home: "/",
  explore: "/explore",
  archive: "/explore/archive",
  missions: "/explore/missions",
  services: "/services",
  transit: "/services/transit",
  habitat: "/services/habitat",
  identity: "/services/identity",
  logistics: "/services/logistics",
  network: "/network",
  networkInfrastructure: "/network/infrastructure",
  company: "/company",
  journal: "/journal",
  journey: "/journey",
  myAuren: "/my-auren",
} as const;

export const PRIMARY_NAV = [
  { href: SITE_ROUTES.explore, key: "nav.explore" },
  { href: SITE_ROUTES.services, key: "nav.services" },
  { href: SITE_ROUTES.network, key: "nav.network" },
  { href: SITE_ROUTES.company, key: "nav.company" },
  { href: SITE_ROUTES.journal, key: "nav.journal" },
] as const;
