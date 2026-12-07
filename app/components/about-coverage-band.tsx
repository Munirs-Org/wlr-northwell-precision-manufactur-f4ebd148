import Link from "next/link";
import { MapPin, Truck, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const coveragePoints = [
  {
    icon: MapPin,
    title: "Columbus, Ohio production hub",
    body: "Our machining and fabrication floor in Columbus anchors every program we run.",
  },
  {
    icon: Truck,
    title: "Regional freight programs for repeat orders",
    body: "Scheduled freight lanes serve Cleveland, Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh, and Chicago.",
  },
  {
    icon: PackageCheck,
    title: "Nationwide shipping on verified schedules",
    body: "Production runs ship across the United States with dependable, tracked delivery timelines.",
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
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12">
          {/* Left copy column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
              Coverage
            </p>
            <h2
              id="about-coverage-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
            >
              Serving industrial teams nationwide
            </h2>
            <p className="mt-4 max-w-[65ch] text-base text-slate-600">
              Headquartered in Columbus, Ohio with reliable fulfillment across
              the United States.
            </p>

            <ul className="mt-8 space-y-6">
              {coveragePoints.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]/10 text-[#1d4ed8]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0f172a]">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Button
              asChild
              className="mt-10 inline-flex rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              <Link href="/service-areas">View Service Areas</Link>
            </Button>
          </div>

          {/* Right full-height map panel */}
          <div className="lg:col-span-7">
            <div className="relative z-0 isolate h-full min-h-[320px] overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-[#f1f5f9]">
              <iframe
                title="Map of Northwell Precision Manufacturing coverage centered on Columbus, Ohio"
                src="https://www.google.com/maps?q=Columbus,Ohio&output=embed"
                style={{ border: 0 }}
                className="absolute inset-0 h-full w-full"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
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
