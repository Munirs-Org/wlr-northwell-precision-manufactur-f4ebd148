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

const galleryItems = [
  {
    Component: GeneratedImage_a53_home__gallery_1,
    alt: "CNC milling machine cutting a precision aluminum part",
    caption: "CNC milling",
  },
  {
    Component: GeneratedImage_a53_home__gallery_2,
    alt: "Machinist operating a manual lathe in the shop",
    caption: "Precision turning",
  },
  {
    Component: GeneratedImage_a53_home__gallery_3,
    alt: "Close-up of a drilling operation on a metal workpiece",
    caption: "Drilling & tapping",
  },
  {
    Component: GeneratedImage_a53_home__gallery_4,
    alt: "Detail of a freshly machined part with tight tolerances",
    caption: "Machined part detail",
  },
  {
    Component: GeneratedImage_a53_home__gallery_5,
    alt: "Vertical machining center in operation on the shop floor",
    caption: "Vertical machining center",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFeatures />
      <HomeServicesGrid />
      <section
        aria-labelledby="home-gallery-heading"
        className="w-full bg-background py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2
            id="home-gallery-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Inside the shop
          </h2>
          <p className="mt-2 max-w-[65ch] text-base text-muted-foreground">
            A look at the equipment and craftsmanship behind every job we run.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map(({ Component, alt, caption }) => (
              <li
                key={caption}
                className="group overflow-hidden rounded-lg border border-border bg-card"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <Component
                    alt={alt}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                    decoding="sync"
                  />
                </div>
                <p className="px-4 py-3 text-sm font-medium text-foreground">
                  {caption}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <HomeMosaicHighlights />
      <HomeFaq />
      <HomeCtaBand />
    </>
  );
}
