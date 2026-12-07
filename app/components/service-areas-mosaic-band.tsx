import Link from "next/link";
import { ArrowRight, MapPin, Ruler, FileText } from "lucide-react";

const keyPoints = [
  {
    icon: MapPin,
    text: "Turnaround and component sourcing per region",
  },
  {
    icon: Ruler,
    text: "Tolerancing and precision fixturing in-house",
  },
  {
    icon: FileText,
    text: "Macro-lathe and CAD workstation documentation",
  },
];

function MosaicPlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="h-full w-full bg-[#1e293b]"
    >
      <div className="flex h-full w-full items-center justify-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function ServiceAreasMosaicBand() {
  return (
    <section
      id="service-areas-capabilities"
      aria-labelledby="service-areas-capabilities-heading"
      className="wlr-bg-dots w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Wide left editorial panel */}
          <article className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-primary/40 md:col-span-7">
            <div className="relative h-56 w-full md:h-72">
              <MosaicPlaceholder label="Regional service areas" />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent"
              />
            </div>
            <div className="p-6 md:p-8">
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
                Localized precision machining and rapid logistics in every
                served metro, backed by advanced CNC cells and engineering
                support at HQ.
              </p>
              <ul className="mt-6 space-y-3">
                {keyPoints.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3">
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                    />
                    <span className="text-sm text-neutral-300 md:text-base">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
                >
                  Explore Capabilities
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Stacked right panels */}
          <div className="grid grid-cols-1 gap-6 md:col-span-5">
            <article className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-primary/40">
              <div className="relative h-44 w-full">
                <MosaicPlaceholder label="Precision machining" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  Precision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Tight-tolerance CNC milling and turning cells hold
                  consistent, inspectable quality across every production run.
                </p>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-primary/40">
              <div className="relative h-44 w-full">
                <MosaicPlaceholder label="Engineering support" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  In-house engineers translate drawings into manufacturable
                  designs, fixturing, and documented process plans.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
