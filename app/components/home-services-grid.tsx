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

type Service = {
  title: string;
  category: string;
  description: string;
  href: string;
  alt: string;
  Image: React.ComponentType<{ className?: string; alt?: string }>;
};

const services: Service[] = [
  {
    title: "Precision Machining",
    category: "CNC Machining",
    description: "Tight-tolerance milled and turned components for demanding applications.",
    href: "/services/precision-machining",
    alt: "CNC lathe machining a precision metal part",
    Image: GeneratedImage_a53_home__services_1,
  },
  {
    title: "Metal Fabrication",
    category: "Fabrication",
    description: "Welded assemblies and formed metalwork built to specification.",
    href: "/services/sheet-metal-fabrication",
    alt: "Welding sparks during metal fabrication",
    Image: GeneratedImage_a53_home__services_2,
  },
  {
    title: "Engineering Solutions",
    category: "Engineering",
    description: "Design support, CAD modeling, and manufacturability review.",
    href: "/services/reverse-engineering",
    alt: "Engineer inspecting fabricated metal components",
    Image: GeneratedImage_a53_home__services_3,
  },
  {
    title: "Production Machining",
    category: "Production",
    description: "Repeatable production runs with consistent quality control.",
    href: "/services/industrial-component-manufacturing",
    alt: "CAD engineering design on a monitor",
    Image: GeneratedImage_a53_home__services_4,
  },
  {
    title: "CNC Milling",
    category: "CNC Machining",
    description: "Multi-axis milling for complex geometries and fine finishes.",
    href: "/services/cnc-milling",
    alt: "Milled aluminum part held in a machining vise",
    Image: GeneratedImage_a53_home_services_grid,
  },
  {
    title: "CNC Turning",
    category: "CNC Machining",
    description: "Precision turned parts in prototype and production volumes.",
    href: "/services/cnc-turning",
    alt: "Welding sparks of fabrication on steel under industrial lighting",
    Image: GeneratedImage_a53_home_services_grid_2,
  },
  {
    title: "Rapid Prototyping",
    category: "Prototyping",
    description: "Fast iteration from CAD model to first article.",
    href: "/services/rapid-prototyping",
    alt: "Engineer at a CAD workstation reviewing a machined part model",
    Image: GeneratedImage_a53_home_services_grid_3,
  },
  {
    title: "Custom Tooling",
    category: "Tooling",
    description: "Fixtures, jigs, and custom tooling machined in house.",
    href: "/services/custom-tooling",
    alt: "Milling head cutting metal with coolant mist",
    Image: GeneratedImage_a53_home_services_grid_4,
  },
];

export default function HomeServicesGrid() {
  return (
    <section
      id="home-services"
      aria-labelledby="home-services-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Core Offerings
          </p>
          <h2
            id="home-services-heading"
            className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            What We Machine and Build
          </h2>
          <p className="mt-4 text-sm text-neutral-300">
            Four core capabilities, one quality standard. From single prototypes
            to full production runs, every part leaves our floor inspected,
            documented, and on schedule.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, category, description, href, alt, Image }) => (
            <Link
              key={href}
              href={href}
              aria-label={`${title} service details`}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Image
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  alt={alt}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-5">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-blue-700">
                  {category}
                </span>
                <h3 className="text-base font-bold tracking-tight text-slate-900 line-clamp-2 text-balance">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
