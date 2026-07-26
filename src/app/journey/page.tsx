import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function JourneyPage() {
  return <ConceptLanding eyebrowKey="journey.eyebrow" titleKey="journey.title" bodyKey="journey.body" variant="simulated" backHref={SITE_ROUTES.services} backKey="journey.back" action={{ href: SITE_ROUTES.transit, key: "journey.action" }} media={{ src: "/assets/lunar-arrival-orientation.png", alt: "Conceptual lunar arrival orientation hall" }} />;
}
