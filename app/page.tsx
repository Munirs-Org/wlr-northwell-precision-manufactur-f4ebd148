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
    id: "home__gallery-1",
    title: "Precision CNC Milling",
    caption: "5-axis milling cells holding tolerances to ±0.0005 in across production runs.",
    alt: "5-axis CNC milling cell machining a precision metal component",
    Image: GeneratedImage_a53_home__gallery_1,
  },
  {
    id: "home__gallery-2",
    title: "Metal Fabrication",
    caption: "Laser cutting, forming, and welding under one roof for faster turnarounds.",
    alt: "Laser cutting table forming sheet metal in the fabrication shop",
    Image: GeneratedImage_a53_home__gallery_2,
  },
  {
    id: "home__gallery-3",
    title: "Rapid Prototyping",
    caption: "Design-to-part in days with DFM feedback baked into every quote.",
    alt: "Engineer inspecting a freshly machined rapid prototype part",
    Image: GeneratedImage_a53_home__gallery_3,
  },
  {
    id: "home__gallery-4",
    title: "Production Machining",
    caption: "Scalable volume capacity with full lot traceability and in-process inspection.",
    alt: "Production machining line running high-volume precision parts",
    Image: GeneratedImage_a53_home__gallery_4,
  },
  {
    id: "home__gallery-5",
    title: "Engineering Support",
    caption: "Senior engineers partner with your team from first article through launch.",
    alt: "Senior manufacturing engineers reviewing CAD drawings together",
    Image: GeneratedImage_a53_home__gallery_5,
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFeatures />
      <HomeServicesGrid />
      <HomeMosaicHighlights />
      <section
        id="home-gallery"
        aria-label="Facility and capability gallery"
        className="w-full bg-[var(--muted)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--primary)]">
              Inside the Shop
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-4xl">
              Capabilities you can see
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted-foreground)]">
              A look across the floor: milling, fabrication, prototyping, production, and the
              engineering team behind every part.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map(({ id, title, caption, alt, Image }) => (
              <figure
                key={id}
                className="group overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    alt={alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    loading="eager"
                    decoding="sync"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <HomeFaq />
      <HomeCtaBand />
    </>
  );
}
