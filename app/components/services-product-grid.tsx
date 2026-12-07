import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServicesProductGrid() {
  return (
    <section
      id="services-offerings"
      aria-labelledby="services-offerings-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Capabilities
          </p>
          <h2
            id="services-offerings-heading"
            className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Core Service Lines
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Four production disciplines, one accountable shop. From complex
            5-axis geometries to welded assemblies, every line runs under the
            same strict quality control and dependable production timelines.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            Request a Manufacturing Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/services/industrial-component-manufacturing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            Explore Industrial Component Manufacturing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
