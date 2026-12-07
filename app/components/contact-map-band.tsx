import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

const LOCATIONS = [
  { name: "Columbus", q: "Columbus, Ohio" },
  { name: "Cleveland", q: "Cleveland, Ohio" },
  { name: "Cincinnati", q: "Cincinnati, Ohio" },
  { name: "Dayton", q: "Dayton, Ohio" },
  { name: "Indianapolis", q: "Indianapolis, Indiana" },
  { name: "Detroit", q: "Detroit, Michigan" },
  { name: "Pittsburgh", q: "Pittsburgh, Pennsylvania" },
  { name: "Chicago", q: "Chicago, Illinois" },
];

export default function ContactMapBand() {
  return (
    <section
      aria-labelledby="service-areas-map-heading"
      className="wlr-bg-grid relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8">
          <div className="col-span-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Delivery &amp; logistics
            </p>
            <h2
              id="service-areas-map-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              Service Areas Across the Midwest
            </h2>
            <p className="mt-4 max-w-2xl text-base text-neutral-300">
              Daily delivery routes and freight partnerships cover Central Ohio
              and the broader Midwest manufacturing corridor.
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-0 isolate mt-10 w-full">
        <iframe
          title="Map of Northwell Precision Manufacturing service areas across the Midwest"
          src="https://maps.google.com/maps?q=Columbus,Ohio&z=6&output=embed"
          style={{ border: 0 }}
          className="h-[380px] w-full md:h-[460px]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-2 p-4 md:p-6">
          {LOCATIONS.map((loc) => (
            <a
              key={loc.name}
              href={`https://maps.google.com/maps?q=${encodeURIComponent(loc.q)}&z=7&output=embed`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${loc.name} service area on the map`}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0f172a]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition-colors hover:border-blue-400 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {loc.name}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ul className="space-y-2 text-sm text-neutral-300">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Columbus HQ with daily regional routes
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              LTL freight to surrounding states
            </li>
          </ul>
          <Link
            href="/service-areas"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            View Service Areas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
