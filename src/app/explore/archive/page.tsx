import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ArchivePage() {
  return <ConceptLanding eyebrowKey="archive.eyebrow" titleKey="archive.title" bodyKey="archive.body" variant="conceptual" backHref={SITE_ROUTES.explore} backKey="archive.back" />;
}
