import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

const LOCATIONS = [
  "Columbus, Ohio, United States",
  "Cleveland",
  "Cincinnati",
  "Dayton",
  "Indianapolis",
  "Detroit",
  "Pittsburgh",
  "Chicago",
  "United States",
];

export default function ContactMapBand() {
  return (
    <section
      aria-labelledby="service-areas-map-heading"
      className="wlr-bg-grid relative z-0 isolate w-full bg-[#0f172a] py-20 md:py-28 [&_*]:animate-none"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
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
          <ul className="mt-6 space-y-2">
            <li className="flex items-center gap-2 text-sm text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Columbus HQ with daily regional routes
            </li>
            <li className="flex items-center gap-2 text-sm text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              LTL freight to surrounding states
            </li>
          </ul>
        </div>
      </div>

      {/* Full-bleed edge-to-edge live map */}
      <div className="relative z-0 isolate mt-10 w-full">
        <iframe
          src="https://www.google.com/maps?q=Columbus%2C%20Ohio%2C%20United%20States&z=6&output=embed"
          title="Map of Northwell Precision Manufacturing service areas across the Midwest"
          className="h-[420px] w-full md:h-[520px]"
          style={{ border: 0 }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4">
          {LOCATIONS.map((city) => (
            <span
              key={city}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0f172a]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur"
            >
              <MapPin className="h-3 w-3 text-blue-400" aria-hidden="true" />
              {city}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mt-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            View Service Areas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
