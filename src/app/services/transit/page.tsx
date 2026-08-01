import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function TransitServicePage() {
  return <ConceptLanding eyebrowKey="transitConcept.eyebrow" titleKey="transitConcept.title" bodyKey="transitConcept.body" variant="simulated" backHref={SITE_ROUTES.services} backKey="transitConcept.back" action={{ href: SITE_ROUTES.journey, key: "transitConcept.action" }} media={{ src: "/assets/transit-spacecraft-day.webp", nightSrc: "/assets/transit-spacecraft.png", alt: "AUREN lunar transit spacecraft concept" }} />;
}
