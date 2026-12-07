import Link from "next/link";
import {
  Cog,
  Anvil,
  Wrench,
  DraftingCompass,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

const points = [
  {
    icon: Cog,
    label: "Custom precision machining and turning",
    description:
      "Complex components machined to tight tolerances for demanding applications.",
  },
  {
    icon: Anvil,
    label: "Metal fabrication and welding",
    description:
      "Sheet metal, structural fabrication, and certified weld assemblies.",
  },
  {
    icon: Wrench,
    label: "Clean hoisting and contract solutions",
    description:
      "Reliable contract manufacturing support for industrial operations.",
  },
  {
    icon: DraftingCompass,
    label: "Business and process engineering support",
    description:
      "Engineering guidance that reduces cost and streamlines production.",
  },
  {
    icon: BadgeCheck,
    label: "Quality inspection with documented results",
    description:
      "Strict quality control with documented inspection on every run.",
  },
];

export default function HomeFeatures() {
  return (
    <section
      id="home-features"
      aria-labelledby="home-features-heading"
      className="w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={point.label}
                className="min-w-0 border-t border-[#cbd5e1] pt-8"
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#1d4ed8] transition-colors hover:bg-slate-50"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-slate-900">
                      {point.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="min-w-0 border-t border-[#cbd5e1] pt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
