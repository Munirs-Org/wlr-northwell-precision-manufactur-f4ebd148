import Link from "next/link";
import { Check } from "lucide-react";
import {
  GeneratedImage_a53_home__hero_1,
  GeneratedImage_a53_home_hero,
} from "../../components/generated-assets";

const keyPoints = [
  "ISO-grade tight-tolerance machining",
  "In-house metal fabrication",
  "Engineering support from CAD to cut",
];

export default function HomeHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-[#0f172a]"
      aria-labelledby="home-hero-heading"
    >
      {/* Hero background layers */}
      <div className="absolute inset-0" aria-hidden="true">
        <GeneratedImage_a53_home__hero_1 className="absolute inset-0 h-full w-full object-cover object-center" />
        <GeneratedImage_a53_home_hero className="absolute inset-0 h-full w-full object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 md:text-sm">
            Columbus, Ohio
          </p>
          <h1
            id="home-hero-heading"
            className="mt-4 max-w-3xl text-balance text-4xl font-bold tracking-tight text-white md:text-6xl"
          >
            Precision CNC Machining, Done Right
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 md:text-lg">
            Northwell Precision Manufacturing delivers tight-tolerance
            machining, fabrication, and engineering support for demanding
            industrial programs.
          </p>

          <ul className="mt-7 flex flex-col items-center gap-2.5">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-white/90 md:text-base"
              >
                <Check
                  className="h-4 w-4 shrink-0 text-blue-400"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Request a Manufacturing Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
