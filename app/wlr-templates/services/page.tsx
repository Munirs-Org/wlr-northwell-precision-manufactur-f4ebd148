import type { Metadata } from "next";
import WlrTemplatesServicesOverview from "../../components/wlr-templates-services-overview";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Northwell | Wlr Templates/Services (Official Site)",
  description:
    "Discover wlr templates/services with Northwell Precision Manufacturing. Providing trusted solutions and prompt turnaround across Columbus. Call today.",
  keywords: ["wlr templates/services"],
};

export default function WlrTemplatesServicesPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <WlrTemplatesServicesOverview />
    </div>
  );
}