import Link from "next/link";
import {
  Cog,
  Zap,
  Layers,
  DraftingCompass,
  FileCheck2,
  Atom,
  Ruler,
  Clock,
  ArrowRight,
} from "lucide-react";

const cells = [
  {
    icon: Cog,
    title: "Custom CNC Machining",
    body: "Turning, milling, and multi-axis work machined to print with tight, repeatable tolerances.",
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    body: "First articles in days, not weeks, so your development schedule never waits on the shop floor.",
  },
  {
    icon: Layers,
    title: "Complex Component Manufacturing",
    body: "Deep-pocket, thin-wall geometries and intricate features produced reliably at production volume.",
  },
  {
    icon: DraftingCompass,
    title: "Precision Engineering",
    body: "A DFM review before a single chip is cut, catching cost and tolerance risks early.",
  },
  {
    icon: FileCheck2,
    title: "Procurement-Ready Documentation",
    body: "Full material traceability, inspection reports, and certifications with every shipment.",
  },
  {
    icon: Atom,
    title: "Material Expertise",
    body: "Stainless, titanium, Inconel, and engineering polymers machined by specialists who know their behavior.",
  },
  {
    icon: Ruler,
    title: "Strict Quality Control",
    body: "In-process and final inspection on calibrated equipment keeps every part within specification.",
  },
  {
    icon: Clock,
    title: "Dependable Production Timelines",
    body: "Realistic lead times and consistent delivery schedules you can build your own planning around.",
  },
];

export default function ServicesFeatures() {
  return (
    <section
      id="services-why-choose"
      aria-labelledby="services-why-choose-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          Why Northwell
        </p>
        <h2
          id="services-why-choose-heading"
          className="mt-3 max-w-3xl font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a] text-balance"
        >
          Why Choose Northwell Precision Manufacturing for Industrial
        </h2>
        <p className="mt-4 max-w-prose text-base text-slate-600">
          Eight reasons industrial buyers route tight-tolerance work to our floor.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {cells.map((cell) => (
            <div
              key={cell.title}
              className="group min-w-0 border-t border-[#cbd5e1] pt-6 transition duration-200 hover:-translate-y-0.5 hover:opacity-90 md:pt-8"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1d4ed8]/10">
                <cell.icon className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0f172a]">
                {cell.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{cell.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
