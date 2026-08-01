import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function IdentityServicePage() {
  return <ConceptLanding eyebrowKey="identityConcept.eyebrow" titleKey="identityConcept.title" bodyKey="identityConcept.body" variant="conceptual" backHref={SITE_ROUTES.services} backKey="identityConcept.back" action={{ href: SITE_ROUTES.journey, key: "identityConcept.action" }} media={{ src: "/assets/identity-passport.png", alt: "AUREN identity and passage document concept" }} />;
}
