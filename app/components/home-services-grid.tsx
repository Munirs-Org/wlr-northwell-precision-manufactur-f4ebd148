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
    badge: "Precision Machining",
    title: "Custom Precision Machining",
    description:
      "Tight-tolerance CNC milling and turning for complex components in metals and engineering plastics.",
    href: "/services/precision-machining",
    Image: GeneratedImage_a53_home__services_1,
    alt: "CNC lathe machining a precision metal part",
  },
  {
    badge: "Fabrication",
    title: "Metal Fabrication",
    description:
      "Sheet metal forming, welding, and assembly of durable structures built to print and built to last.",
    href: "/services/sheet-metal-fabrication",
    Image: GeneratedImage_a53_home__services_2,
    alt: "Welding sparks during metal fabrication",
  },
  {
    badge: "Engineering",
    title: "Engineering Solutions",
    description:
      "CAD design, DFM review, and reverse engineering that turn concepts into manufacturable parts.",
    href: "/services/reverse-engineering",
    Image: GeneratedImage_a53_home__services_3,
    alt: "Engineer inspecting fabricated metal components",
  },
  {
    badge: "Production",
    title: "Production Machining",
    description:
      "Reliable prototype-to-production runs with consistent quality and dependable lead times.",
    href: "/services/rapid-prototyping",
    Image: GeneratedImage_a53_home__services_4,
    alt: "CAD engineering design on a monitor",
  },
  {
    badge: "CNC Milling",
    title: "CNC Milling",
    description:
      "Multi-axis milling of intricate geometries with repeatable accuracy across production volumes.",
    href: "/services/cnc-milling",
    Image: GeneratedImage_a53_home_services_grid,
    alt: "Milled aluminum part held in a machining vise",
  },
  {
    badge: "CNC Turning",
    title: "CNC Turning",
    description:
      "Precision turned shafts, fittings, and cylindrical components finished to exact specification.",
    href: "/services/cnc-turning",
    Image: GeneratedImage_a53_home_services_grid_2,
    alt: "Turning operation cutting steel on a CNC lathe",
  },
  {
    badge: "Tooling",
    title: "Custom Tooling",
    description:
      "Fixtures, jigs, and custom tooling engineered to streamline your assembly and machining lines.",
    href: "/services/custom-tooling",
    Image: GeneratedImage_a53_home_services_grid_3,
    alt: "Engineer at a CAD workstation reviewing a machined part model",
  },
  {
    badge: "Quality",
    title: "Quality Inspection",
    description:
      "Dimensional inspection and documented quality control on every batch, from first article to final.",
    href: "/services/quality-inspection",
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
          <p className="mt-4 text-sm text-neutral-300 md:text-base">
            Four core capabilities, one quality standard. From one-off prototypes
            to full production runs, every part leaves our floor inspected and
            documented.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ badge, title, description, href, Image, alt }) => (
            <article
              key={title}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#e2e8f0]">
                <Image
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="eager"
                  decoding="sync"
                  alt={alt}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-5">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-md bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#1d4ed8]">
                  {badge}
                </span>
                <h3 className="text-base font-bold leading-snug text-[#0f172a]">
                  <Link
                    href={href}
                    aria-label={`${title} service details`}
                    className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                  >
                    <span className="line-clamp-2 text-balance">{title}</span>
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                  {description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/contact"
                    className="relative z-10 inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-3 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                  >
                    Request Quote
                  </Link>
                  <a
                    href="tel:+16145550142"
                    className="relative z-10 inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#f1f5f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                  >
                    Call Us
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
