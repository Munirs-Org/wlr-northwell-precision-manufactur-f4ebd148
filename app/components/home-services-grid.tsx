import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  GeneratedImage_a53_home__services_1,
  GeneratedImage_a53_home__services_2,
  GeneratedImage_a53_home__services_3,
  GeneratedImage_a53_home__services_4,
  GeneratedImage_a53_home_services_grid,
  GeneratedImage_a53_home_services_grid_2,
  GeneratedImage_a53_home_services_grid_3,
  GeneratedImage_a53_home_services_grid_4,
} from "../../components/generated-assets";

const services = [
  {
    title: "Custom Precision Machining",
    description:
      "Tight-tolerance CNC milling and turning for complex components in automotive, aerospace, and medical applications.",
    href: "/services/precision-machining",
    badge: "CNC Machining",
    alt: "CNC lathe machining a precision metal part",
    Image: GeneratedImage_a53_home__services_1,
  },
  {
    title: "Metal Fabrication",
    description:
      "Sheet metal fabrication, welding, and laser cutting for durable industrial assemblies and enclosures.",
    href: "/services/sheet-metal-fabrication",
    badge: "Fabrication",
    alt: "Welding sparks during metal fabrication work",
    Image: GeneratedImage_a53_home__services_2,
  },
  {
    title: "Engineering Solutions",
    description:
      "CAD design, reverse engineering, and design-for-manufacture support that de-risks your production programs.",
    href: "/services/reverse-engineering",
    badge: "Engineering",
    alt: "Engineer inspecting fabricated metal components",
    Image: GeneratedImage_a53_home__services_3,
  },
  {
    title: "Production Machining",
    description:
      "Scalable production runs with strict quality control and dependable timelines that keep costs predictable.",
    href: "/services/industrial-component-manufacturing",
    badge: "Production",
    alt: "CAD engineering design on a monitor",
    Image: GeneratedImage_a53_home__services_4,
  },
];

const mosaic = [
  {
    Image: GeneratedImage_a53_home_services_grid,
    alt: "Macro of a milled aluminum part held in a machining vise",
  },
  {
    Image: GeneratedImage_a53_home_services_grid_2,
    alt: "Welding sparks of fabrication on steel under cool industrial lighting",
  },
  {
    Image: GeneratedImage_a53_home_services_grid_3,
    alt: "Engineer at a CAD workstation reviewing a machined part model",
  },
  {
    Image: GeneratedImage_a53_home_services_grid_4,
    alt: "Milling head cutting metal with coolant mist",
  },
];

export default function HomeServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Core Offerings
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            What We Machine and Build
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300 md:text-base">
            Four core capabilities, one quality standard. Every part we ship is
            backed by engineering expertise, strict inspection, and dependable
            production timelines.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, href, badge, alt, Image }) => (
            <article
              key={title}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Image
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  alt={alt}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-5">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-md bg-[#f1f5f9] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#1d4ed8]">
                  {badge}
                </span>
                <h3 className="text-base font-bold leading-snug text-[#0f172a]">
                  {title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 pt-1">
                  <Link
                    href={href}
                    aria-label={`Learn more about ${title}`}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-lg bg-[#1d4ed8] px-4 py-2 text-center text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/contact"
                    aria-label={`Request a quote for ${title}`}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-center text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
              <Link
                href={href}
                aria-label={`View ${title} services`}
                className="after:absolute after:inset-0 after:z-0"
              />
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {mosaic.map(({ Image, alt }, i) => (
            <div
              key={i}
              className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10"
            >
              <Image className="h-full w-full object-cover" alt={alt} />
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
