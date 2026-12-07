import Link from "next/link";
import { Check } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

const keyPoints = [
  "Same-week quotes from Columbus HQ",
  "ISO-conformant CNC and fabrication cells",
  "Regional delivery across 8 metros",
];

export default function ServiceAreasHero() {
  return (
    <section
      aria-labelledby="service-areas-hero-heading"
      className="wlr-bg-diagonal relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          {/* Copy column */}
          <div className="min-w-0 md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Service Areas
            </p>
            <h1
              id="service-areas-hero-heading"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl"
            >
              Precision Machining Across the Midwest
            </h1>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-slate-300 md:text-lg">
              Columbus-based CNC machining, metal fabrication, and engineering
              support delivered to industrial partners across Ohio and
              neighboring states.
            </p>
            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  />
                  <span className="text-sm text-slate-200">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
            </div>
          </div>

          {/* Photo column */}
          <div className="relative min-h-[280px] overflow-hidden rounded-[14px] md:col-span-6 md:min-h-[420px]">
            <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0f172a]/40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
