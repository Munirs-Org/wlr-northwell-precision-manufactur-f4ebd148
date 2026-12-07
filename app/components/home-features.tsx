import Link from "next/link";
import {
  Cog,
  Hammer,
  PackageCheck,
  DraftingCompass,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const items = [
  {
    icon: Cog,
    title: "Custom Precision Machining and Turning",
    description:
      "Complex components machined to tight tolerances for demanding industrial applications.",
  },
  {
    icon: Hammer,
    title: "Metal Fabrication and Welding",
    description:
      "Sheet metal and structural fabrication delivered with consistent, repeatable quality.",
  },
  {
    icon: PackageCheck,
    title: "Rapid Prototyping and Production Runs",
    description:
      "Fast first articles that scale smoothly into dependable production volumes.",
  },
  {
    icon: DraftingCompass,
    title: "Engineering and Process Support",
    description:
      "Design-for-manufacturing guidance that reduces cost and shortens lead times.",
  },
  {
    icon: ClipboardCheck,
    title: "Quality Inspection with Documented Results",
    description:
      "Every run verified against spec with inspection records you can hand to your customer.",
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
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="min-w-0 border-t border-[#cbd5e1] pt-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#1d4ed8] transition-colors hover:bg-slate-50">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-[#0f172a]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
                {index === items.length - 1 ? (
                  <div className="mt-8 border-t border-[#cbd5e1] pt-8">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                    >
                      Explore Our Services
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
