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
      id="service-areas-hero"
      className="wlr-bg-diagonal relative isolate w-full overflow-hidden bg-[var(--color-neutral-dark)] py-20 md:py-28"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:px-12">
        {/* Copy column */}
        <div className="relative z-10 min-w-0 md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Service Areas
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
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
                <span className="text-sm text-slate-200 md:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
            >
              Request a Manufacturing Quote
            </Link>
          </div>
        </div>

        {/* Photographic column */}
        <div className="relative min-w-0 md:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-auto md:h-full md:min-h-[420px]">
            <GeneratedImage_a53_service_areas__hero_1 />
          </div>
        </div>
      </div>
    </section>
  );
}
