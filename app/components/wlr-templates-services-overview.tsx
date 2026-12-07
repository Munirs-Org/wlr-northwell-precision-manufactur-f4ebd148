import Link from "next/link";

const services = [
  {
    title: "Precision Turning",
    description:
      "CNC turning and milling expertise for tight-tolerance shafts, fittings, and rotating components.",
    href: "/services/precision-turning",
  },
  {
    title: "Metal Fabrication",
    description:
      "Sheet metal and structural fabrication engineered for demanding industrial applications.",
    href: "/services/metal-fabrication",
  },
  {
    title: "Engineering Solutions",
    description:
      "Design-for-manufacture support, rapid prototyping, and production engineering guidance.",
    href: "/services/engineering-solutions",
  },
  {
    title: "Assembly & Integration",
    description:
      "Sub-assembly, kitting, and integration services that streamline your production line.",
    href: "/services/assembly-integration",
  },
  {
    title: "CNC Machining",
    description:
      "Multi-axis CNC machining of complex components for automotive, aerospace, and medical equipment.",
    href: "/services",
  },
];

export default function WlrTemplatesServicesOverview() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-[#0f172a] md:text-[30px]">
          Explore Comprehensive Solutions
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#475569]">
          From precision turning to full assembly and integration, Northwell
          Precision Manufacturing delivers the capabilities industrial teams
          rely on across the United States.
        </p>
      </div>
      <div className="mt-10 w-full overflow-x-auto pb-4">
        <div className="flex w-max gap-5 px-4 sm:px-6 lg:mx-auto lg:px-[max(1.5rem,calc((100vw-72rem)/2))]">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex w-[260px] shrink-0 flex-col overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-colors hover:border-[#2563eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] md:w-[280px]"
            >
              <div className="h-40 w-full bg-[#f1f5f9]">
                <div className="h-full w-full bg-[linear-gradient(135deg,#e2e8f0_0%,#f1f5f9_55%,#cbd5e1_100%)]" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0f172a]">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#475569]">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb]">
                  Learn more
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
