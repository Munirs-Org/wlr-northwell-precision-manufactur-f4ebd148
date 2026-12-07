import Link from "next/link";
import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      className="wlr-bg-grid relative isolate overflow-hidden bg-[#0f172a]"
      aria-labelledby="services-hero-heading"
    >
      {/* Full-height machining-floor photograph as background layer */}
      <div className="absolute inset-0 z-0">
        <GeneratedImage_a53_services__hero_1 />
        {/* Directional ink overlay: solid on the left where copy sits, fading right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-[#0f172a]/30"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-7xl items-center px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="min-w-0 md:col-span-6">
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
              {[
                "ISO-grade tolerance control",
                "5-axis CNC and EDM in-house",
                "Engineering review on every job",
              ].map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-blue-400"
                  />
                  <span className="text-sm font-medium text-slate-100">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
              <Link
                href="/service-areas"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-slate-400/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Explore Service Areas
              </Link>
            </div>
          </div>
          {/* Right column intentionally open so the machining-floor photograph
              reads cleanly behind the directional gradient. */}
          <div aria-hidden="true" className="hidden md:col-span-6 md:block" />
        </div>
      </div>
    </section>
  );
}
