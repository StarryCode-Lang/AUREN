import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/lib/service-pages";

export default function TransitServicePage() {
  return <ServiceDetail page={getServicePage("transit")} />;
}
