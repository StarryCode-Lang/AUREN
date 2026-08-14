import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/content/services";

export default function LogisticsPage() {
  return <ServiceDetail page={getServicePage("logistics")} />;
}
