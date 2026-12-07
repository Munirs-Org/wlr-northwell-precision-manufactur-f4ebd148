import Link from "next/link";
import { Check } from "lucide-react";
import {
  GeneratedImage_a53_about__hero_1,
  GeneratedImage_a53_about_hero,
} from "../../components/generated-assets";

const keyPoints = [
  "CNC machining and metal fabrication under one roof",
  "Engineering-led, data-driven production",
  "Serving industrial leaders across the United States",
];

export default function AboutHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#0f172a] wlr-bg-grid">
      {/* Right-anchored machining photo layer with directional ink overlay */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 hidden w-[62%] md:block">
          <GeneratedImage_a53_about_hero
            className="h-full w-full object-cover object-center"
            eager
          />
        </div>
        <GeneratedImage_a53_about__hero_1
          className="absolute inset-0 h-full w-full object-cover md:[mask-image:linear-gradient(to_right,transparent_0%,transparent_30%,black_60%)]"
          eager
        />
        {/* Directional ink gradient: solid left edge fading partway across, leaving the subject clean */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent md:via-[#0f172a]/70 md:to-[#0f172a]/20" />
        {/* Soft radial shop-light glow behind the headline */}
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#1d4ed8]/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28 lg:min-h-[85svh] lg:flex lg:items-center">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              <span className="h-px w-10 bg-blue-400" aria-hidden="true" />
              Who We Are
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
              About Northwell Precision Manufacturing
            </h1>
            <p className="mt-6 max-w-xl text-base text-slate-300 md:text-lg">
              Custom precision machining, metal fabrication, and engineering
              solutions for demanding industrial teams, engineered from our
              Columbus facility.
            </p>
            <ul className="mt-8 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]">
                    <Check className="h-3 w-3 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-slate-300">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Request a Manufacturing Quote
              </Link>
            </div>
          </div>
          <div className="md:col-span-7" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
