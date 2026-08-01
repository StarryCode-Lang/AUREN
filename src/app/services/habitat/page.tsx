import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function HabitatServicePage() {
  return <ConceptLanding eyebrowKey="habitatConcept.eyebrow" titleKey="habitatConcept.title" bodyKey="habitatConcept.body" variant="conceptual" backHref={SITE_ROUTES.services} backKey="habitatConcept.back" action={{ href: "/explore/habitat-life", key: "habitatConcept.action" }} media={{ src: "/assets/lunar-habitat-residential-module-v2.png", alt: "AUREN lunar residential habitat concept" }} />;
}
