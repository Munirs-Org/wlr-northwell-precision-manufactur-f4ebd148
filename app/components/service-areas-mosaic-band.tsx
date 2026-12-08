import Link from "next/link";
import { ArrowRight, CheckCircle2, Crosshair, DraftingCompass } from "lucide-react";

const leftPoints = [
  "Turnaround and component sourcing per region",
  "Tolerancing and precision fixturing in-house",
  "Macro-lathe and CAD workstation documentation",
];

export default function ServiceAreasMosaicBand() {
  return (
    <section
      id="service-areas-capabilities"
      aria-labelledby="service-areas-capabilities-heading"
      className="wlr-bg-dots w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Capabilities
          </p>
          <h2
            id="service-areas-capabilities-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Key Capabilities and Regional Comparison
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300 md:text-base">
            Localized precision machining and rapid logistics in every served
            metro, backed by advanced CNC cells and engineering support at HQ.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Wide left editorial panel */}
          <article className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-8 transition-colors duration-200 hover:border-blue-400/40 md:col-span-7 md:p-10">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Crosshair className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                  Regional Service Focus
                </h3>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-300 md:text-base">
                  From Columbus to Chicago, each served metro is supported by
                  dedicated production scheduling, regional freight partners,
                  and a single point of engineering contact so quotes, revisions,
                  and deliveries stay on schedule.
                </p>
              </div>
            </div>
            <ul className="mt-8 space-y-3">
              {leftPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-neutral-200 md:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Explore Capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Stacked right panels */}
          <div className="grid grid-cols-1 gap-6 md:col-span-5">
            <article className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-8 transition-colors duration-200 hover:border-blue-400/40">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-white">
                <DraftingCompass className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-white">
                Precision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Tight-tolerance CNC milling and turning with in-process
                inspection on every production run.
              </p>
            </article>
            <article className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-8 transition-colors duration-200 hover:border-blue-400/40">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Crosshair className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-white">
                Engineering
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Design-for-manufacture review, fixturing, and documentation from
                our Columbus engineering team.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
