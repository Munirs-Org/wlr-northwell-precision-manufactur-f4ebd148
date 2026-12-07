import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-grid relative isolate w-full overflow-hidden bg-[#0f172a]"
    >
      {/* Hero background layers */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <GeneratedImage_a53_about__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        <GeneratedImage_a53_about_hero className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity" />
        {/* Directional left-edge ink gradient fading into the clear subject */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-transparent md:via-[#0f172a]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_25%_40%,rgba(29,78,216,0.18),transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-7xl items-center px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              <span className="inline-block h-px w-8 bg-blue-400" aria-hidden="true" />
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
                <li key={point} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/20 text-blue-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button
                asChild
                className="rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
              >
                <Link href="/contact">Request a Manufacturing Quote</Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:col-span-7 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
