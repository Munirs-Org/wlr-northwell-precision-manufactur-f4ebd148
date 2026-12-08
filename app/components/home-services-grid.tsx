import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
      "Complex, tight-tolerance components machined to print for demanding applications.",
    badge: "CNC Machining",
    href: "/services/precision-machining",
    Photo: GeneratedImage_a53_home__services_1,
    alt: "CNC lathe machining a precision metal part",
  },
  {
    title: "Metal Fabrication",
    description:
      "Weldment and sheet metal fabrication built to specification, from one-off to volume.",
    badge: "Fabrication",
    href: "/services/sheet-metal-fabrication",
    Photo: GeneratedImage_a53_home__services_2,
    alt: "Welding sparks during metal fabrication",
  },
  {
    title: "Engineering Solutions",
    description:
      "Design-for-manufacture support, CAD modeling, and reverse engineering expertise.",
    badge: "Engineering",
    href: "/services/reverse-engineering",
    Photo: GeneratedImage_a53_home__services_3,
    alt: "Engineer inspecting fabricated metal components",
  },
  {
    title: "Production Machining",
    description:
      "Reliable production runs with strict quality control and dependable timelines.",
    badge: "Production",
    href: "/services/cnc-milling",
    Photo: GeneratedImage_a53_home__services_4,
    alt: "CAD engineering design on a monitor",
  },
];

const floorPhotos = [
  {
    Photo: GeneratedImage_a53_home_services_grid,
    alt: "Macro of a milled aluminum part held in a machining vise",
  },
  {
    Photo: GeneratedImage_a53_home_services_grid_2,
    alt: "Welding sparks of fabrication on steel under cool industrial lighting",
  },
  {
    Photo: GeneratedImage_a53_home_services_grid_3,
    alt: "Engineer at a CAD workstation reviewing a machined part model",
  },
  {
    Photo: GeneratedImage_a53_home_services_grid_4,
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
            Four core capabilities, one quality standard. From rapid prototypes
            to full production runs, every part ships with documented
            inspection and on-time delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, badge, href, Photo, alt }) => (
            <Card
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-700 bg-[#1e293b] transition-opacity duration-200 hover:opacity-95 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 focus-within:ring-offset-[#0f172a]"
            >
              <Link
                href={href}
                aria-label={`Learn more about ${title}`}
                className="after:absolute after:inset-0 after:z-0"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <Photo className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105" />
                </div>
              </Link>
              <CardHeader className="flex-col items-start gap-1.5 p-5">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full truncate rounded-md bg-slate-700 text-[11px] font-semibold uppercase tracking-wide text-neutral-200"
                >
                  {badge}
                </Badge>
                <CardTitle className="line-clamp-2 text-balance text-lg font-bold text-white">
                  {title}
                </CardTitle>
                <CardDescription className="text-sm text-neutral-300">
                  {description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto p-5 pt-0">
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/contact"
                    className="relative z-10 inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e293b]"
                  >
                    Request Quote
                  </Link>
                  <a
                    href="tel:+16145550142"
                    className="relative z-10 inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-md border border-slate-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e293b]"
                  >
                    Call Us
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {floorPhotos.map(({ Photo, alt }, i) => (
            <div
              key={i}
              className="aspect-[4/3] min-h-[120px] w-full overflow-hidden rounded-lg border border-slate-700"
            >
              <Photo className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
