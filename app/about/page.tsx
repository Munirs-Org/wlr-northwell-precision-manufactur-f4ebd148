import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutEditorialSplit from "../components/about-editorial-split";
import AboutPrinciplesGrid from "../components/about-principles-grid";
import AboutCoverageBand from "../components/about-coverage-band";
import AboutCta from "../components/about-cta";

export const metadata: Metadata = {
  title: "About Northwell Precision Manufacturing: Northwell",
  description:
    "Discover about northwell precision manufacturing with Northwell Precision Manufacturing. Providing verified options across Columbus. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutEditorialSplit />
      <AboutPrinciplesGrid />
      <AboutCoverageBand />
      <AboutCta />
    </>
  );
}
