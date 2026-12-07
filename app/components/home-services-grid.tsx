import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  GeneratedImage_a53_home__services_1,
  GeneratedImage_a53_home__services_2,
  GeneratedImage_a53_home__services_3,
  GeneratedImage_a53_home__services_4,
} from "@/components/generated-assets";

const services = [
  {
    title: "Custom Precision Machining",
    badge: "Precision Machining",
    description:
      "Tight-tolerance CNC milling and turning for complex components in aerospace, medical, and industrial applications.",
    href: "/services/precision-machining",
    Image: GeneratedImage_a53_home__services_1,
    alt: "CNC lathe machining a precision metal part",
  },
  {
    title: "Metal Fabrication",
    badge: "Fabrication",
    description:
      "Sheet metal fabrication, welding, and assembly of durable structures built to demanding industrial specifications.",
    href: "/services/sheet-metal-fabrication",
    Image: GeneratedImage_a53_home__services_2,
    alt: "Welding sparks during metal fabrication",
  },
  {
    title: "Engineering Solutions",
    badge: "Engineering & CAD",
    description:
      "Design support, CAD modeling, and reverse engineering that turn concepts into manufacturable, cost-effective parts.",
    href: "/services/reverse-engineering",
    Image: GeneratedImage_a53_home__services_3,
    alt: "Engineer inspecting fabricated metal components",
  },
  {
    title: "Production Machining",
    badge: "Production Runs",
    description:
      "Rapid prototyping through full production runs with dependable timelines and consistent, repeatable quality.",
    href: "/services/rapid-prototyping",
    Image: GeneratedImage_a53_home__services_4,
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
            to repeat production runs, every part leaves our floor inspected and
            on schedule.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, badge, description, href, Image, alt }) => (
            <article
              key={title}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-white"
            >
              <Link
                href={href}
                aria-label={`${title} service details`}
                className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#e2e8f0]">
                  <Image
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    alt={alt}
                  />
                </div>
              </Link>
              <div className="flex min-w-0 flex-1 flex-col p-5">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-md bg-[#f1f5f9] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#1d4ed8]">
                  {badge}
                </span>
                <h3 className="text-base font-bold leading-snug text-[#0f172a]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    data-open-quote={title}
                    data-quote-mode="quote"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-lg bg-[#1d4ed8] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    Request Quote
                  </button>
                  <a
                    href="tel:+16145550142"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-center text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#f1f5f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
