import Link from "next/link";
import { Check } from "lucide-react";
import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

const keyPoints = [
  "ISO-grade tolerance control",
  "5-axis CNC and EDM in-house",
  "Engineering review on every job",
];

export default function ServicesHero() {
  return (
    <section
      className="wlr-bg-grid relative isolate overflow-hidden bg-[#0f172a] bg-[var(--color-neutral-dark)]"
      aria-labelledby="services-hero-heading"
    >
      {/* Background photo layer */}
      <div className="absolute inset-0 z-0">
        <GeneratedImage_a53_services__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Directional ink gradient: solid on the left copy side, fading out before the subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-transparent md:via-[#0f172a]/60"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Precision Manufacturing Services
            </p>
            <h1
              id="services-hero-heading"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance md:text-5xl"
            >
              Industrial Manufacturing, Precision Engineering &amp; CNC
            </h1>
            <p className="mt-5 max-w-prose text-base text-slate-200 md:text-lg">
              Northwell Precision delivers complex components, rapid
              prototyping, and verified precision engineering for industrial
              buyers who cannot tolerate downtime or inconsistent quality.
            </p>

            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/25"
                  >
                    <Check className="h-3.5 w-3.5 text-blue-400" strokeWidth={2.5} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
              <Link
                href="/service-areas"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-slate-500/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-300 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Explore Service Areas
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
