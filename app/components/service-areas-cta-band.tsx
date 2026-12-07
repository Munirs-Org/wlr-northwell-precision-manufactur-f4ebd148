import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function ServiceAreasCtaBand() {
  return (
    <section
      id="service-areas-cta"
      aria-labelledby="service-areas-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Next Step
          </p>
          <h2
            id="service-areas-cta-heading"
            className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Request a Manufacturing Quote
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            Send drawings or specs and receive a scoped regional quote within
            one business day.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Request a Manufacturing Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Contact Our Team
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <a
                href="tel:+16145550142"
                className="tabular-nums hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                +1 (614) 555-0142
              </a>
            </span>
            <span>1-business-day quote turnaround</span>
            <span>Talk to a Columbus engineer directly</span>
          </div>
        </div>
      </div>
    </section>
  );
}
