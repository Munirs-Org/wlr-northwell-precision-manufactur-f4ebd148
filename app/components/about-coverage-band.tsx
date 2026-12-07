import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

const coveragePoints = [
  "Columbus, Ohio production hub",
  "Regional freight programs for repeat orders",
  "Nationwide shipping on verified schedules",
];

const locations = [
  "Columbus",
  "Cleveland",
  "Cincinnati",
  "Dayton",
  "Indianapolis",
  "Detroit",
  "Pittsburgh",
  "Chicago",
];

export default function AboutCoverageBand() {
  return (
    <section
      id="about-coverage-band"
      aria-labelledby="about-coverage-heading"
      className="wlr-bg-grid w-full bg-[#f1f5f9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12">
          {/* Copy column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Coverage
            </p>
            <h2
              id="about-coverage-heading"
              className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]"
            >
              Serving industrial teams nationwide
            </h2>
            <p className="mt-4 max-w-[65ch] text-base text-slate-600">
              Headquartered in Columbus, Ohio with reliable fulfillment across
              the United States.
            </p>
            <ul className="mt-6 space-y-3">
              {coveragePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                  />
                  <span className="text-sm text-[#0f172a]">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 rounded-[8px] bg-blue-600 px-6 py-3 text-sm font-semibold text-[#14161a] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                View Service Areas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Map panel */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-white">
              <div className="relative z-0 isolate h-full min-h-[320px]">
                <iframe
                  title="Map of Northwell Precision Manufacturing coverage centered on Columbus, Ohio"
                  src="https://www.google.com/maps?q=Columbus,Ohio&z=6&output=embed"
                  style={{ border: 0 }}
                  className="h-full min-h-[320px] w-full"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-2 p-4">
                {locations.map((loc) => (
                  <span
                    key={loc}
                    className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white/95 px-3 py-1.5 text-xs font-medium text-[#0f172a] shadow-sm"
                  >
                    <MapPin className="h-3 w-3 text-blue-600" aria-hidden="true" />
                    {loc}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-600">
              Map showing coverage from our Columbus, Ohio hub across the
              United States.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
