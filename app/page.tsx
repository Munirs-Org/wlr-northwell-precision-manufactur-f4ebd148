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

      <section id="process-highlights" className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <HomeMosaicHighlights />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e2e8f0]">
              <GeneratedImage_a53_home__gallery_1 className="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e2e8f0]">
              <GeneratedImage_a53_home__gallery_2 className="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e2e8f0]">
              <GeneratedImage_a53_home__gallery_3 className="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e2e8f0]">
              <GeneratedImage_a53_home__gallery_4 className="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e2e8f0] sm:col-span-2">
              <GeneratedImage_a53_home__gallery_5 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <HomeFaq />

      <HomeCtaBand />
    </>
  );
}
