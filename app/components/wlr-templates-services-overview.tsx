import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Precision Turning",
    description:
      "Milling expertise paired with precision turning for tight-tolerance turned components and production runs.",
  },
  {
    title: "Metal Fabrication",
    description:
      "Metal fabrication and forming for engineering-grade assemblies, weldments, and structural parts.",
  },
  {
    title: "Engineering Solutions",
    description:
      "Engineering solutions that move designs from prototype to production with manufacturable, cost-effective results.",
  },
  {
    title: "Assembly & Integration",
    description:
      "Assembly and integration services delivering finished, tested components ready for your production line.",
  },
  {
    title: "CNC Machining",
    description:
      "Multi-axis CNC machining of complex components for automotive, aerospace, medical, and industrial machinery.",
  },
];

export default function WlrTemplatesServicesOverview() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0f172a] md:text-[30px]">
          Explore Comprehensive Solutions
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#475569]">
          From precision turning to full assembly and integration, Northwell
          Precision Manufacturing covers every stage of your component
          production under one roof.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
            >
              <div className="h-36 w-full bg-gradient-to-br from-[#f1f5f9] via-[#e2e8f0] to-[#cbd5e1]" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0f172a]">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
