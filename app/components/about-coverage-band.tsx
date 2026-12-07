import Link from "next/link";
import { MapPin, Truck, PackageCheck } from "lucide-react";

const coveragePoints = [
  {
    icon: MapPin,
    title: "Columbus, Ohio production hub",
    body: "Our machining and fabrication floor is based in Columbus, keeping engineering and production under one roof.",
  },
  {
    icon: Truck,
    title: "Regional freight programs for repeat orders",
    body: "Scheduled freight runs serve Cleveland, Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh, and Chicago.",
  },
  {
    icon: PackageCheck,
    title: "Nationwide shipping on verified schedules",
    body: "Production runs ship across the United States with tracked timelines you can plan production around.",
  },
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
            <p className="mt-4 max-w-[65ch] text-base text-slate-600">
              Headquartered in Columbus, Ohio with reliable fulfillment across
              the United States.
            </p>

            <ul className="mt-8 space-y-6">
              {coveragePoints.map((point) => (
                <li key={point.title} className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#cbd5e1] bg-white text-[#1d4ed8]">
                    <point.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0f172a]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link
                href="/service-areas"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                View Service Areas
              </Link>
            </div>
          </div>

          {/* Right full-height map panel */}
          <div className="md:col-span-7">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-[#f1f5f9]">
              <iframe
                title="Map of Northwell Precision Manufacturing coverage, headquartered in Columbus, Ohio"
                src="https://www.google.com/maps?q=Columbus,Ohio&output=embed"
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
              />
              <p className="sr-only">
                Northwell Precision Manufacturing serves Columbus, Cleveland,
                Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh, Chicago,
                and customers across the United States from its Columbus, Ohio
                production hub.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
