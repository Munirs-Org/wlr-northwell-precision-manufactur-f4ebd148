import {
  Cog,
  Zap,
  Boxes,
  Ruler,
  FileCheck2,
  Layers,
  ShieldCheck,
  Timer,
} from "lucide-react";

const cells = [
  {
    icon: Cog,
    title: "Custom CNC Machining",
    body: "Turning, milling, and multi-axis work machined precisely to your print.",
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    body: "First articles in days, not weeks, so development stays on schedule.",
  },
  {
    icon: Boxes,
    title: "Complex Component Manufacturing",
    body: "Deep-pocket, thin-wall geometries produced repeatably at volume.",
  },
  {
    icon: Ruler,
    title: "Precision Engineering",
    body: "DFM review before a single chip is cut, catching issues early.",
  },
  {
    icon: FileCheck2,
    title: "Procurement-Ready Documentation",
    body: "Full traceability and material certs with every shipment.",
  },
  {
    icon: Layers,
    title: "Material Expertise",
    body: "Stainless, titanium, Inconel, and engineering polymers in stock.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Quality Control",
    body: "In-process and final inspection on every production run.",
  },
  {
    icon: Timer,
    title: "Dependable Timelines",
    body: "Reliable lead times that keep your assembly lines moving.",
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
          className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-ink text-balance"
        >
          Why Choose Northwell Precision Manufacturing for Industrial
        </h2>
        <p className="mt-4 text-base text-slate-600 max-w-prose">
          Eight reasons industrial buyers route tight-tolerance work to our
          floor.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {cells.map((cell) => (
            <div
              key={cell.title}
              className="group flex min-w-0 items-start gap-5 border-t border-border pt-8 transition-transform duration-200 hover:-translate-y-0.5 md:border-t-0 md:pt-0"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface text-blue-600 transition-opacity duration-200 group-hover:opacity-80"
              >
                <cell.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-ink line-clamp-2 text-balance">
                  {cell.title}
                </h3>
                <p className="mt-2 text-base text-slate-600">{cell.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
