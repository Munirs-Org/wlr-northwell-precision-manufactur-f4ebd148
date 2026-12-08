import { Check } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

const keyPoints = [
  "Same-week quotes from Columbus HQ",
  "ISO-conformant CNC and fabrication cells",
  "Regional delivery across 8 metros",
];

export default function ServiceAreasHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#0f172a] wlr-bg-diagonal">
      <div className="absolute inset-0 z-0">
        <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-[#0f172a]/40"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28 min-h-[85svh] flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">
          <div className="md:col-span-7 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Service Areas
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold tracking-tight text-white">
              Precision Machining Across the Midwest
            </h1>
            <p className="mt-5 text-base md:text-lg text-slate-300 leading-relaxed max-w-prose">
              Columbus-based CNC machining, metal fabrication, and engineering
              support delivered to industrial partners across Ohio and
              neighboring states.
            </p>

            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm md:text-base text-slate-200"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
