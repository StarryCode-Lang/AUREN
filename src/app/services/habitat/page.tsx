import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/lib/service-pages";

export default function HabitatServicePage() {
  return <ServiceDetail page={getServicePage("habitat")} />;
}
