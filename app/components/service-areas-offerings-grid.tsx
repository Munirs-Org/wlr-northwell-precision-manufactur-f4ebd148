import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasOfferingsGrid() {
  return (
    <section
      id="service-areas-why-choose"
      aria-labelledby="service-areas-why-choose-heading"
      className="w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Regional Coverage
          </p>
          <h2
            id="service-areas-why-choose-heading"
            className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a] text-center"
          >
            Why Choose Northwell Precision Manufacturing for Service
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 leading-relaxed">
            One Columbus headquarters, four primary metros served with dedicated
            logistics and engineering support.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              Columbus, Cleveland, Cincinnati, Dayton primary metros
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              Extended reach: Indianapolis, Detroit, Pittsburgh, Chicago
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              Dedicated freight partners per region
            </span>
          </div>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              View Full Coverage Map
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
