import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const keyPoints = [
  "Turnaround and component sourcing per region",
  "Tolerancing and precision fixturing in-house",
  "Macro-lathe and CAD workstation documentation",
];

export default function ServiceAreasMosaicBand() {
  return (
    <section
      id="service-areas-capabilities"
      aria-labelledby="service-areas-capabilities-heading"
      className="wlr-bg-dots relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 md:mb-14">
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
          {/* Wide left editorial panel */}
          <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-400/40 md:col-span-7">
            <div className="relative h-56 w-full overflow-hidden md:h-72">
              <img
                src="/assets/service-areas-mosaic-regional.webp"
                alt="Precision machining cell producing components for regional customers"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                Regional Service Focus
              </h3>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-300 md:text-base">
                From Columbus to Chicago, each served metro draws on the same
                disciplined production system: dedicated CNC cells, regional
                logistics partners, and a single point of engineering contact
                for every order.
              </p>
              <ul className="mt-5 space-y-3">
                {keyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-neutral-200"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600">
                      <Check className="h-3 w-3 text-white" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="relative z-10 mt-7 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Explore Capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Stacked right panels */}
          <div className="grid grid-cols-1 gap-6 md:col-span-5">
            <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-400/40">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="/assets/service-areas-mosaic-precision.webp"
                  alt="Machinist inspecting a tight-tolerance component with a precision gauge"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-white md:text-xl">
                  Precision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Tight-tolerance milling, turning, and finishing verified by
                  in-house quality inspection on every production run.
                </p>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-400/40">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="/assets/service-areas-mosaic-engineering.webp"
                  alt="Engineers reviewing CAD documentation at a workstation"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-white md:text-xl">
                  Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  CAD documentation, fixturing, and design-for-manufacture
                  support that shortens development cycles before first chip.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
