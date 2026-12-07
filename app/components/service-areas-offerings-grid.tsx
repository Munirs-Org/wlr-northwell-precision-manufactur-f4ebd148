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
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Regional Coverage
          </p>
          <h2
            id="service-areas-why-choose-heading"
            className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]"
          >
            Why Choose Northwell Precision Manufacturing for Service
          </h2>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            One Columbus headquarters, four primary metros served with dedicated
            logistics and engineering support.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            View Full Coverage Map
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 text-sm text-slate-600 md:grid-cols-3">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
            <span>Columbus, Cleveland, Cincinnati, Dayton primary metros</span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
            <span>Extended reach: Indianapolis, Detroit, Pittsburgh, Chicago</span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
            <span>Dedicated freight partners per region</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
