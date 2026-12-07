import Link from "next/link";
import { ArrowRight, Cog, DraftingCompass, MapPin } from "lucide-react";

const SERVICE_AREAS = [
  "Columbus",
  "Cleveland",
  "Cincinnati",
  "Dayton",
  "Indianapolis",
  "Detroit",
  "Pittsburgh",
  "Chicago",
];

export default function ServiceAreasMosaicBand() {
  return (
    <section
      id="service-areas-capabilities"
      aria-labelledby="service-areas-capabilities-heading"
      className="wlr-bg-dots relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Capabilities
          </p>
          <h2
            id="service-areas-capabilities-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Key Capabilities and Regional Comparison
          </h2>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-neutral-300 md:text-base">
            Localized precision machining and rapid logistics in every served
            metro, backed by advanced CNC cells and engineering support at HQ.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Wide left editorial panel: Regional Service Focus */}
          <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-500/40 md:col-span-7">
            <div className="relative h-56 w-full overflow-hidden md:h-72">
              <img
                src="/assets/service-areas-mosaic-regional.webp"
                alt="Machined metal components arranged on a shop inspection table"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />
            </div>
            <div className="p-6 md:p-8">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-200">
                <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                Regional Service Focus
              </span>
              <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                Turnaround and component sourcing per region
              </h3>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-300">
                Each metro we serve gets a dedicated logistics lane and
                regional sourcing plan, so production runs arrive on schedule
                without inflated freight costs.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {SERVICE_AREAS.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-neutral-200"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Stacked right panels */}
          <div className="grid grid-cols-1 gap-6 md:col-span-5">
            <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-500/40">
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src="/assets/service-areas-mosaic-precision.webp"
                  alt="CNC machining cell cutting a precision metal part"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />
              </div>
              <div className="p-6">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-200">
                  <Cog className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  Precision
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  Tolerancing and precision fixturing in-house
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Tight-tolerance work is fixtured, cut, and verified under one
                  roof for consistent quality.
                </p>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-500/40">
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src="/assets/service-areas-mosaic-engineering.webp"
                  alt="Engineer reviewing CAD drawings at a workstation"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />
              </div>
              <div className="p-6">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-200">
                  <DraftingCompass
                    className="h-3.5 w-3.5 text-blue-400"
                    aria-hidden="true"
                  />
                  Engineering
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  Macro-lathe and CAD workstation documentation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Every job is documented at the CAD workstation, keeping
                  drawings, revisions, and inspection records aligned.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            Explore Capabilities
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
