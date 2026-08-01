import ConceptLanding from "@/components/sections/concept-landing";
import { SITE_ROUTES } from "@/lib/site-map";

export default function LogisticsPage() {
  return <ConceptLanding eyebrowKey="logistics.eyebrow" titleKey="logistics.title" bodyKey="logistics.body" variant="conceptual" backHref={SITE_ROUTES.services} backKey="logistics.back" action={{ href: "/network/transit-corridor", key: "logistics.action" }} media={{ src: "/assets/lunar-logistics-transfer-bay-v2.png", alt: "Conceptual lunar logistics transfer bay" }} />;
}
