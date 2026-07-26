import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function NetworkInfrastructurePage() {
  return (
    <ConceptLanding
      eyebrowKey="networkInfrastructure.eyebrow"
      titleKey="networkInfrastructure.title"
      bodyKey="networkInfrastructure.body"
      variant="conceptual"
      backHref={SITE_ROUTES.network}
      backKey="networkInfrastructure.back"
    />
  );
}
