import WlrTemplatesServiceAreasOverview from "../../components/wlr-templates-service-areas-overview";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Northwell | Wlr Templates/Service Areas (Overview)",
  description:
    "Discover wlr templates/service areas with Northwell Precision Manufacturing. Delivering dependable quality and verified care in Columbus. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasOverview />
    </>
  );
}