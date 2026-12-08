import Link from "next/link";
import { Check } from "lucide-react";
import { GeneratedImage_a53_about__hero_1, GeneratedImage_a53_about_hero } from "../../components/generated-assets";

const keyPoints = [
  "CNC machining and metal fabrication under one roof",
  "Engineering-led, data-driven production",
  "Serving industrial leaders across the United States",
];

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-grid relative isolate w-full overflow-hidden bg-[#0f172a]"
    >
      {/* Hero background layer */}
      <div className="absolute inset-0" aria-hidden="true">
        <GeneratedImage_a53_about__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Directional ink gradient: solid on the left where copy sits, fading partway across */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-[#0f172a]/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Copy column */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              <span aria-hidden="true" className="h-px w-8 bg-blue-400" />
              Who We Are
            </p>
            <h1
              id="about-hero-heading"
              className="mt-5 font-display text-4xl font-bold tracking-tight text-white md:text-6xl"
            >
              About Northwell Precision Manufacturing
            </h1>
            <p className="mt-5 max-w-xl text-base text-slate-300 md:text-lg">
              Custom precision machining, metal fabrication, and engineering
              solutions for demanding industrial teams, engineered from our
              Columbus facility.
            </p>

            <ul className="mt-7 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-200 md:text-base">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <Check className="h-3 w-3 text-white" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
            </div>
          </div>

          {/* Media column */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 md:aspect-[16/10]">
              <GeneratedImage_a53_about_hero className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
