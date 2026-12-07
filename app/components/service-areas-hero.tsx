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
      className="wlr-bg-diagonal relative isolate overflow-hidden bg-[#0f172a]"
    >
      {/* Right full-height machining-floor photograph with low-opacity ink overlay */}
      <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block" aria-hidden="true">
        <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0f172a 0%, rgba(15,23,42,0.85) 22%, rgba(15,23,42,0.35) 60%, rgba(15,23,42,0.25) 100%)",
          }}
        />
      </div>
      {/* Mobile background layer */}
      <div className="absolute inset-0 md:hidden" aria-hidden="true">
        <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0f172a]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28 min-h-[85svh] flex items-center">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-7">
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
              Columbus-based CNC machining, metal fabrication, and engineering support delivered
              to industrial partners across Ohio and neighboring states.
            </p>

            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
