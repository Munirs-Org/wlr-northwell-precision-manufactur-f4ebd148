import Link from "next/link";
import { ArrowRight, Cog, Layers, Wrench, DraftingCompass, Settings2 } from "lucide-react";

type ServiceCard = {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const cards: ServiceCard[] = [
  {
    title: "CNC Machining",
    description: "Multi-axis milling and turning for complex, tight-tolerance components.",
    href: "/services",
    icon: Cog,
  },
  {
    title: "Precision Turning",
    description: "Milling expertise paired with precision turning for rotational parts.",
    href: "/services/precision-turning",
    icon: Settings2,
  },
  {
    title: "Metal Fabrication",
    description: "Sheet metal and structural fabrication engineered for demanding builds.",
    href: "/services/metal-fabrication",
    icon: Layers,
  },
  {
    title: "Engineering Solutions",
    description: "Design-for-manufacture support from prototype through production.",
    href: "/services/engineering-solutions",
    icon: DraftingCompass,
  },
  {
    title: "Assembly & Integration",
    description: "Sub-assembly and integration services delivered production-ready.",
    href: "/services/assembly-integration",
    icon: Wrench,
  },
];

export default function WlrTemplatesServicesOverview() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-[#0f172a] md:text-[30px]">
              Explore Comprehensive Solutions
            </h2>
            <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-[#475569]">
              Five core capabilities that carry a project from first cut to finished assembly.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_4px_14px_rgba(15,23,42,0.10)] sm:w-auto"
              >
                <div className="flex h-32 items-center justify-center bg-[#f1f5f9]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#2563eb] ring-1 ring-[#e2e8f0]">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-semibold text-[#0f172a]">{card.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#475569]">
                    {card.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb]">
                    Learn more
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
