import {
  Cog,
  Zap,
  Layers,
  DraftingCompass,
  FileCheck2,
  FlaskConical,
  ShieldCheck,
  Timer,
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
    body: "Deep-pocket, thin-wall geometries and demanding part families produced at production scale.",
  },
  {
    icon: DraftingCompass,
    title: "Precision Engineering",
    body: "A DFM review before a single chip is cut, catching cost and tolerance risks early.",
  },
  {
    icon: FileCheck2,
    title: "Procurement-Ready Documentation",
    body: "Full traceability, material certs, and inspection reports packaged for your procurement team.",
  },
  {
    icon: FlaskConical,
    title: "Material Expertise",
    body: "Stainless, titanium, Inconel, and engineering polymers machined with proven process parameters.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Quality Control",
    body: "In-process and final inspection on calibrated equipment keeps every lot consistent.",
  },
  {
    icon: Timer,
    title: "Dependable Timelines",
    body: "Realistic lead times we commit to and hit, so your assembly lines stay scheduled.",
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
          className="mt-3 font-display text-3xl font-bold tracking-tight text-ink text-balance md:text-4xl"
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
              className="group flex min-w-0 gap-5 border-t border-border pt-8 transition-transform duration-200 hover:-translate-y-0.5 md:border-t-0 md:pt-0"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-blue-600/10 text-blue-600 transition-opacity duration-200 group-hover:opacity-80"
              >
                <cell.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-ink line-clamp-2 text-balance">
                  {cell.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cell.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
