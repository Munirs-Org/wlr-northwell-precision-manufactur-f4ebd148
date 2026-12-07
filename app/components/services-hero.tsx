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
      aria-labelledby="services-hero-heading"
      className="wlr-bg-grid relative isolate w-full overflow-hidden bg-[#0f172a]"
    >
      {/* Background photo layer */}
      <div className="absolute inset-0 z-0">
        <GeneratedImage_a53_services__hero_1 />
      </div>
      {/* Directional ink gradient: solid on the left where copy sits, fading right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-[#0f172a]/20 md:via-[#0f172a]/70"
      />

      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-7xl items-center px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="min-w-0 md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Precision Manufacturing Services
            </p>
            <h1
              id="services-hero-heading"
              className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance md:text-5xl"
            >
              Industrial Manufacturing, Precision Engineering &amp; CNC
              Machining Services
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
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
            </div>
          </div>
          <div className="hidden md:col-span-5 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
