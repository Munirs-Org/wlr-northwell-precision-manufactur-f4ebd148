import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

const coveragePoints = [
  "Columbus, Ohio production hub",
  "Regional freight programs for repeat orders",
  "Nationwide shipping on verified schedules",
];

export default function AboutCoverageBand() {
  return (
    <section
      id="about-coverage-band"
      aria-labelledby="about-coverage-heading"
      className="wlr-bg-grid w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left copy column */}
          <div className="md:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
              Coverage
            </p>
            <h2
              id="about-coverage-heading"
              className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]"
            >
              Serving industrial teams nationwide
            </h2>
            <p className="mt-4 text-base text-slate-600 max-w-[65ch]">
              Headquartered in Columbus, Ohio with reliable fulfillment across
              the United States.
            </p>

            <ul className="mt-8 space-y-4">
              {coveragePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]/10"
                  >
                    <MapPin className="h-3 w-3 text-[#1d4ed8]" />
                  </span>
                  <span className="text-base text-[#0f172a]">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                View Service Areas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right full-height map panel */}
          <div className="md:col-span-7">
            <div className="relative h-72 md:h-full min-h-[320px] overflow-hidden rounded-xl border border-[#cbd5e1] bg-[#f1f5f9]">
              <iframe
                title="Map of Northwell Precision Manufacturing service coverage across the United States"
                src="https://www.google.com/maps?q=Columbus,Ohio&z=5&output=embed"
                style={{ border: 0 }}
                className="absolute inset-0 h-full w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4">
                {["Columbus", "Cleveland", "Cincinnati", "Dayton", "Indianapolis", "Detroit", "Pittsburgh", "Chicago"].map(
                  (city) => (
                    <span
                      key={city}
                      className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white/95 px-3 py-1 text-xs font-medium text-[#0f172a] shadow-sm"
                    >
                      <MapPin className="h-3 w-3 text-[#1d4ed8]" aria-hidden="true" />
                      {city}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
