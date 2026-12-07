import {
  Cog,
  Zap,
  Boxes,
  Ruler,
  FileCheck2,
  Layers,
  Factory,
  ShieldCheck,
} from "lucide-react";

const capabilities = [
  {
    icon: Cog,
    title: "Custom CNC Machining",
    body: "Turning, milling, and multi-axis work machined precisely to print.",
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    body: "First articles in days, not weeks, so development stays on schedule.",
  },
  {
    icon: Boxes,
    title: "Complex Component Manufacturing",
    body: "Deep-pocket, thin-wall geometries produced with repeatable accuracy.",
  },
  {
    icon: Ruler,
    title: "Precision Engineering",
    body: "DFM review before a single chip is cut, catching issues early.",
  },
  {
    icon: FileCheck2,
    title: "Procurement-Ready Documentation",
    body: "Full traceability and material certs with every production run.",
  },
  {
    icon: Layers,
    title: "Material Expertise",
    body: "Stainless, titanium, Inconel, and engineering polymers handled daily.",
  },
  {
    icon: Factory,
    title: "Scalable Production Runs",
    body: "From short pilot batches to sustained volume without quality drift.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Quality Control",
    body: "In-process inspection and dependable timelines on every order.",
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
          Eight reasons industrial buyers route tight-tolerance work to our
          floor.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {capabilities.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group min-w-0 border-t border-border pt-8 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-90 md:border-t-0 md:pt-0"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-600/10">
                <Icon className="h-5 w-5 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-2 max-w-prose text-base text-slate-600">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
