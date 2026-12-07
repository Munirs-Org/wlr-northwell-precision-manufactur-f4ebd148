import Link from "next/link";
import {
  Cog,
  Anvil,
  DraftingCompass,
  Factory,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const items = [
  {
    icon: Cog,
    title: "Custom Precision Machining and Turning",
    description:
      "Complex components machined to tight tolerances on modern CNC equipment.",
  },
  {
    icon: Anvil,
    title: "Metal Fabrication and Welding",
    description:
      "Sheet metal, structural weldments, and assemblies built to specification.",
  },
  {
    icon: DraftingCompass,
    title: "Engineering and Process Support",
    description:
      "Design-for-manufacture guidance that reduces cost and shortens lead times.",
  },
  {
    icon: Factory,
    title: "Rapid Prototyping and Production Runs",
    description:
      "From first article to full production with dependable, documented timelines.",
  },
  {
    icon: ClipboardCheck,
    title: "Quality Inspection with Documented Results",
    description:
      "In-process and final inspection backed by recorded measurement data.",
  },
];

export default function HomeFeatures() {
  return (
    <section
      id="home-features"
      aria-labelledby="home-features-heading"
      className="bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          Why Northwell
        </p>
        <h2
          id="home-features-heading"
          className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
        >
          Why Choose Northwell Precision Manufacturing
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          One accountable shop for machining, fabrication, and engineering,
          built around tolerance discipline and on-time delivery.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-12">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex min-w-0 items-start gap-5 border-t border-[#cbd5e1] py-8 ${
                  index === items.length - 1 ? "md:border-b" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white text-blue-600 transition-colors hover:bg-slate-50"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
          <div className="hidden border-t border-[#cbd5e1] md:block" aria-hidden="true" />
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Explore Our Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
