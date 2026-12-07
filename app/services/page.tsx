import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesFeatures from "../components/services-features";
import ServicesProductGrid from "../components/services-product-grid";
import ServicesComparison from "../components/services-comparison";
import ServicesFaq from "../components/services-faq";
import ServicesCta from "../components/services-cta";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export const metadata: Metadata = {
  title: "Industrial Manufacturing, Precision Engineering & CNC Machining Services | Northwell Precision Manufacturing",
  description:
    "Discover industrial manufacturing, precision engineering & CNC machining services with Northwell Precision Manufacturing. Call +1 (614) 555-0142 today.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesFeatures />
      <ServicesProductGrid />
      <ServicesComparison />
      <ServicesFaq />
      <ServicesCta />
      <DynamicPostFeed postTypeSlug="services" />
    </>
  );
}
