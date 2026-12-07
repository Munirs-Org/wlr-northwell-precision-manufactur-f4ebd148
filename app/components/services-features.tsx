import {
  Cog,
  Zap,
  Layers,
  DraftingCompass,
  FileCheck2,
  Atom,
  ShieldCheck,
  Timer,
} from "lucide-react";

const capabilities = [
  {
    icon: Cog,
    title: "Custom CNC Machining",
    body: "Turning, milling, and multi-axis work machined precisely to your print.",
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    body: "First articles in days, not weeks, so development schedules hold.",
  },
  {
    icon: Layers,
    title: "Complex Component Manufacturing",
    body: "Deep-pocket, thin-wall geometries produced repeatably at volume.",
  },
  {
    icon: DraftingCompass,
    title: "Precision Engineering",
    body: "DFM review before a single chip is cut, catching issues early.",
  },
  {
    icon: FileCheck2,
    title: "Procurement-Ready Documentation",
    body: "Full traceability and material certs packaged with every shipment.",
  },
  {
    icon: Atom,
    title: "Material Expertise",
    body: "Stainless, titanium, Inconel, and engineering polymers handled daily.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Quality Control",
    body: "In-process and final inspection keep every run within specification.",
  },
  {
    icon: Timer,
    title: "Dependable Timelines",
    body: "Realistic lead times and dependable delivery you can plan around.",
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
          className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-ink text-balance md:text-4xl"
        >
          Why Choose Northwell Precision Manufacturing for Industrial
        </h2>
        <p className="mt-4 max-w-prose text-base text-slate-600">
          Eight reasons industrial buyers route tight-tolerance work to our
          floor.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {capabilities.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group min-w-0 border-t border-border pt-8 transition-transform duration-200 hover:-translate-y-0.5 md:border-t-0 md:pt-0"
            >
              <div className="flex items-start gap-4">
                <Icon
                  aria-hidden="true"
                  className="mt-0.5 h-6 w-6 shrink-0 text-blue-600 transition-opacity duration-200 group-hover:opacity-80"
                  strokeWidth={1.5}
                />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">
                    {body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
