import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/content/services";

export default function HabitatServicePage() {
  return <ServiceDetail page={getServicePage("habitat")} />;
}
