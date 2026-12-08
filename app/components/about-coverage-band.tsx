"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Check } from "lucide-react";
import { useState } from "react";

const LOCATIONS = [
  { label: "Columbus, Ohio", query: "Columbus,Ohio" },
  { label: "Cleveland", query: "Cleveland,Ohio" },
  { label: "Cincinnati", query: "Cincinnati,Ohio" },
  { label: "Dayton", query: "Dayton,Ohio" },
  { label: "Indianapolis", query: "Indianapolis,Indiana" },
  { label: "Detroit", query: "Detroit,Michigan" },
  { label: "Pittsburgh", query: "Pittsburgh,Pennsylvania" },
  { label: "Chicago", query: "Chicago,Illinois" },
  { label: "United States", query: "United States" },
];

const KEY_POINTS = [
  "Columbus, Ohio production hub",
  "Regional freight programs for repeat orders",
  "Nationwide shipping on verified schedules",
];

export default function AboutCoverageBand() {
  const [active, setActive] = useState(0);
  const current = LOCATIONS[active];

  return (
    <section
      id="about-coverage-band"
      className="wlr-bg-grid w-full bg-[#f8fafc] py-20 md:py-28"
      aria-label="Service coverage"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12">
          {/* Left copy column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Coverage
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]">
              Serving industrial teams nationwide
            </h2>
            <p className="mt-4 text-base text-slate-600 max-w-[65ch]">
              Headquartered in Columbus, Ohio with reliable fulfillment across
              the United States.
            </p>

            <ul className="mt-8 space-y-4">
              {KEY_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/10">
                    <Check className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#0f172a]">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button asChild className="rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                <Link href="/service-areas">View Service Areas</Link>
              </Button>
            </div>
          </div>

          {/* Right full-height map panel */}
          <div className="lg:col-span-7">
            <div className="relative h-72 md:h-full min-h-[320px] overflow-hidden rounded-xl border border-[#cbd5e1] bg-[#f1f5f9]">
              <iframe
                title={`Northwell Precision Manufacturing service coverage map: ${current.label}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(current.query)}&output=embed`}
                style={{ border: 0 }}
                className="absolute inset-0 h-full w-full"
              />
              {/* Floating location selector pills */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3">
                <div className="pointer-events-auto flex flex-wrap gap-2">
                  {LOCATIONS.map((loc, i) => (
                    <button
                      key={loc.label}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={i === active}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        i === active
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-[#cbd5e1] bg-white/90 text-[#0f172a] hover:border-blue-600"
                      }`}
                    >
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {loc.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
