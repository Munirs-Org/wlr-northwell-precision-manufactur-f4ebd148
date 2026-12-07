import HomeCtaBand from "./components/home-cta-band";
import HomeFaq from "./components/home-faq";
import HomeFeatures from "./components/home-features";
import HomeHero from "./components/home-hero";
import HomeMosaicHighlights from "./components/home-mosaic-highlights";
import HomeServicesGrid from "./components/home-services-grid";
import {
  GeneratedImage_a53_home__gallery_1,
  GeneratedImage_a53_home__gallery_2,
  GeneratedImage_a53_home__gallery_3,
  GeneratedImage_a53_home__gallery_4,
  GeneratedImage_a53_home__gallery_5,
} from "../components/generated-assets";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFeatures />
      <HomeServicesGrid />
      <HomeMosaicHighlights />
      <section aria-label="Machining floor gallery" className="w-full bg-[#f8fafc] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1]">
              <GeneratedImage_a53_home__gallery_1 />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1]">
              <GeneratedImage_a53_home__gallery_2 />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1]">
              <GeneratedImage_a53_home__gallery_3 />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1]">
              <GeneratedImage_a53_home__gallery_4 />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] sm:col-span-2 lg:col-span-2">
              <GeneratedImage_a53_home__gallery_5 />
            </div>
          </div>
        </div>
      </section>
      <HomeFaq />
      <HomeCtaBand />
    </>
  );
}
