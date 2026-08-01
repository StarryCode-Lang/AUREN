import ServiceDetail from "@/components/content/service-detail";
import { getServicePage } from "@/lib/service-pages";

export default function IdentityServicePage() {
  return <ServiceDetail page={getServicePage("identity")} />;
}
