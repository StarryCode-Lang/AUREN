import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/content/services";

export default function TransitServicePage() {
  return <ServiceDetail page={getServicePage("transit")} />;
}
