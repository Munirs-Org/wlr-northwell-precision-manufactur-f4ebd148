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
} from "@/components/generated-assets";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFeatures />
      <HomeServicesGrid />
      <HomeMosaicHighlights />
      <section
        aria-labelledby="home-gallery-heading"
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <h2
          id="home-gallery-heading"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Inside the workshop
        </h2>
        <p className="mt-2 max-w-[65ch] text-base text-muted-foreground">
          A closer look at the machines, materials, and hands behind every
          precision job we deliver.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <figure className="relative overflow-hidden rounded-lg border border-border sm:col-span-2 lg:row-span-2">
            <div className="aspect-[16/10] h-full w-full">
              <GeneratedImage_a53_home__gallery_1 />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white">
              Large CNC milling machine cutting metal
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-lg border border-border">
            <div className="aspect-[4/3] h-full w-full">
              <GeneratedImage_a53_home__gallery_2 />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white">
              Machinist operating lathe
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-lg border border-border">
            <div className="aspect-[4/3] h-full w-full">
              <GeneratedImage_a53_home__gallery_3 />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white">
              Close-up of drilling operation
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-lg border border-border">
            <div className="aspect-[4/3] h-full w-full">
              <GeneratedImage_a53_home__gallery_4 />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white">
              Machined metal part detail
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-lg border border-border">
            <div className="aspect-[4/3] h-full w-full">
              <GeneratedImage_a53_home__gallery_5 />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white">
              Vertical machining center in workshop
            </figcaption>
          </figure>
        </div>
      </section>
      <HomeFaq />
      <HomeCtaBand />
    </>
  );
}
