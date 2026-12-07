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
      id="service-areas-map"
      aria-label="Service areas across the Midwest"
      className="wlr-bg-grid relative isolate w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8">
          <div className="col-span-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Delivery &amp; logistics
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Service Areas Across the Midwest
            </h2>
            <p className="mt-4 text-base text-neutral-300">
              Daily delivery routes and freight partnerships cover Central Ohio
              and the broader Midwest manufacturing corridor.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-neutral-300">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                Columbus HQ with daily regional routes
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                LTL freight to surrounding states
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-0 isolate mt-10 w-full">
        <iframe
          title="Map of Northwell Precision Manufacturing service areas across the Midwest"
          src="https://maps.google.com/maps?q=Columbus,Ohio&z=6&output=embed"
          style={{ border: 0 }}
          className="h-[380px] w-full md:h-[460px]"
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-2 p-4 md:p-6">
          {LOCATIONS.map((loc) => (
            <span
              key={loc.label}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0f172a]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:border-blue-400/60"
            >
              <MapPin className="h-3 w-3 text-blue-400" aria-hidden="true" />
              {loc.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Link
          href="/service-areas"
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
        >
          View Service Areas
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
