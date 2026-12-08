import Link from "next/link";
import {
  Cog,
  Hammer,
  DraftingCompass,
  Factory,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const points = [
  {
    icon: Cog,
    label: "Custom precision machining and turning",
    description:
      "Complex components machined to tight tolerances on modern CNC equipment.",
  },
  {
    icon: Hammer,
    label: "Metal fabrication and welding",
    description:
      "Sheet metal, structural weldments, and assemblies built to specification.",
  },
  {
    icon: DraftingCompass,
    label: "Rapid prototyping and engineering support",
    description:
      "Design-for-manufacturing guidance that shortens development cycles.",
  },
  {
    icon: Factory,
    label: "Production runs for demanding industries",
    description:
      "Reliable volumes for automotive, aerospace, medical, and industrial machinery.",
  },
  {
    icon: ClipboardCheck,
    label: "Quality inspection with documented results",
    description:
      "Strict quality control and dependable production timelines on every order.",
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
          Why Northwell
        </p>
        <h2
          id="home-features-heading"
          className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
        >
          Why Choose Northwell Precision Manufacturing
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          One accountable shop for machining, fabrication, and engineering,
          built around tolerance discipline and on-time delivery.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={point.label}
                className={`flex min-w-0 items-start gap-5 border-t border-[#cbd5e1] py-8 ${
                  index === points.length - 1 ? "md:border-b md:pb-8" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[#cbd5e1] bg-white text-[#1d4ed8] transition-colors hover:bg-slate-50"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-[#0f172a]">
                    {point.label}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Explore Our Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
