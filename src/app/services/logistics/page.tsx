import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function LogisticsPage() {
  return <ConceptLanding eyebrowKey="logistics.eyebrow" titleKey="logistics.title" bodyKey="logistics.body" variant="conceptual" backHref={SITE_ROUTES.services} backKey="logistics.back" />;
}
