import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function MyAurenPage() {
  return <ConceptLanding eyebrowKey="myAuren.eyebrow" titleKey="myAuren.title" bodyKey="myAuren.body" variant="conceptual" backHref={SITE_ROUTES.home} backKey="myAuren.back" />;
}
