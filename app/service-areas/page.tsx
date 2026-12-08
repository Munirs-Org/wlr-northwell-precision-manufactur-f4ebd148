import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasOfferingsGrid from "../components/service-areas-offerings-grid";
import ServiceAreasMosaicBand from "../components/service-areas-mosaic-band";
import ServiceAreasFaqAccordion from "../components/service-areas-faq-accordion";
import ServiceAreasCtaBand from "../components/service-areas-cta-band";

export const metadata: Metadata = {
  title: "Service Areas Northwell Precision Manufacturing — HQ",
  description:
    "Discover service areas northwell precision manufacturing with Northwell Precision Manufacturing. Delivering quality solutions in Columbus. Call today.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasOfferingsGrid />
      <ServiceAreasMosaicBand />
      <ServiceAreasFaqAccordion />
      <ServiceAreasCtaBand />
    </>
  );
}
