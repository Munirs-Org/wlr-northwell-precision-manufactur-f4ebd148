import Link from "next/link";
import {
  Cog,
  Hammer,
  Factory,
  DraftingCompass,
  ClipboardCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  label: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Cog,
    label: "Custom precision machining and turning",
    description:
      "Complex components machined to tight tolerances for demanding applications.",
  },
  {
    icon: Hammer,
    label: "Metal fabrication and welding",
    description:
      "Sheet metal, structural weldments, and assemblies built to specification.",
  },
  {
    icon: Factory,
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
    icon: ClipboardCheck,
    label: "Quality inspection with documented results",
    description:
      "Strict quality control with documented inspection at every stage.",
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
          className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
        >
          Why Choose Northwell Precision Manufacturing
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          One accountable shop for machining, fabrication, and engineering,
          built around tolerance discipline and on-time delivery.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.label}
                className={`min-w-0 py-6 md:py-8 ${
                  index < features.length - 1
                    ? "border-b border-[#cbd5e1] md:[&:nth-last-child(2)]:border-b-0"
                    : ""
                }`}
              >
                <div className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#1d4ed8] transition-colors hover:bg-slate-50"
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-[#0f172a]">
                      {feature.label}
                    </h3>
                    <p className="mt-1.5 text-base text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Explore Our Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
