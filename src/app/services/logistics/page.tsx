import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/lib/service-pages";

export default function LogisticsPage() {
  return <ServiceDetail page={getServicePage("logistics")} />;
}
