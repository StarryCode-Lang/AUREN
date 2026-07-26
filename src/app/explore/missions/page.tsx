import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function MissionsPage() {
  return <ConceptLanding eyebrowKey="missions.eyebrow" titleKey="missions.title" bodyKey="missions.body" variant="conceptual" backHref={SITE_ROUTES.explore} backKey="missions.back" />;
}
