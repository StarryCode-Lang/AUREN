import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/content/services";

export default function IdentityServicePage() {
  return <ServiceDetail page={getServicePage("identity")} />;
}
