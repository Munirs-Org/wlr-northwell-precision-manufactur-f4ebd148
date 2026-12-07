import ServicesHero from "../components/services-hero";
import ServicesFeatures from "../components/services-features";
import ServicesProductGrid from "../components/services-product-grid";
import ServicesComparison from "../components/services-comparison";
import ServicesFaq from "../components/services-faq";
import ServicesCta from "../components/services-cta";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesFeatures />
      <ServicesProductGrid />
      <ServicesComparison />
      <ServicesFaq />
      <ServicesCta />
    </>
  );
}
