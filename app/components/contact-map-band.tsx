import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

const LOCATIONS = [
  { label: "Columbus", q: "Columbus, Ohio" },
  { label: "Cleveland", q: "Cleveland, Ohio" },
  { label: "Cincinnati", q: "Cincinnati, Ohio" },
  { label: "Dayton", q: "Dayton, Ohio" },
  { label: "Indianapolis", q: "Indianapolis, Indiana" },
  { label: "Detroit", q: "Detroit, Michigan" },
  { label: "Pittsburgh", q: "Pittsburgh, Pennsylvania" },
  { label: "Chicago", q: "Chicago, Illinois" },
];

export default function ContactMapBand() {
  return (
    <section
      aria-labelledby="service-areas-map-heading"
      className="wlr-bg-grid relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8">
          <div className="col-span-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Delivery &amp; logistics
            </p>
            <h2
              id="service-areas-map-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              Service Areas Across the Midwest
            </h2>
            <p className="mt-4 text-base text-neutral-300">
              Daily delivery routes and freight partnerships cover Central Ohio
              and the broader Midwest manufacturing corridor.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-neutral-300">
              <li className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                />
                Columbus HQ with daily regional routes
              </li>
              <li className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                />
                LTL freight to surrounding states
              </li>
            </ul>
          </div>

          <div className="col-span-12">
            <div className="relative z-0 isolate w-full">
              <iframe
                title="Northwell Precision Manufacturing service area map covering Columbus, Cleveland, Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh and Chicago"
                src="https://maps.google.com/maps?q=Columbus,Ohio&z=6&output=embed"
                style={{ border: 0 }}
                className="h-[380px] w-full md:h-[460px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-2 p-4">
                {LOCATIONS.map((loc) => (
                  <a
                    key={loc.label}
                    href={`https://maps.google.com/maps?q=${encodeURIComponent(loc.q)}&z=10&output=embed`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${loc.label} service area on the map`}
                    className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0f172a]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition-colors hover:border-blue-400 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    {loc.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              View Service Areas
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
