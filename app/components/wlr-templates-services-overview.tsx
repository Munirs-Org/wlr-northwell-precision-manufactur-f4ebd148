import Link from "next/link";

const services = [
  {
    title: "CNC Milling",
    description:
      "Multi-axis milling for complex components with tight tolerances and repeatable accuracy.",
  },
  {
    title: "Precision Turning",
    description:
      "CNC turning expertise for cylindrical parts, from rapid prototypes to full production runs.",
  },
  {
    title: "Metal Fabrication",
    description:
      "Custom sheet metal and structural fabrication engineered for demanding industrial use.",
  },
  {
    title: "Engineering Solutions",
    description:
      "Design-for-manufacture support that reduces cost while protecting product quality.",
  },
  {
    title: "Assembly & Integration",
    description:
      "Sub-assembly and integration services delivered on dependable production timelines.",
  },
];

export default function WlrTemplatesServicesOverview() {
  return (
    <section
      id="wlr-templates-services-overview"
      aria-labelledby="wlr-templates-services-overview-heading"
      className="w-full bg-white py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2
          id="wlr-templates-services-overview-heading"
          className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl"
        >
          Explore Comprehensive Solutions
        </h2>
        <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex w-64 shrink-0 snap-start flex-col rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
            >
              <div className="h-36 w-full rounded-t-lg bg-[#f1f5f9]" aria-hidden="true" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0f172a]">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:underline"
                >
                  Learn more
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
