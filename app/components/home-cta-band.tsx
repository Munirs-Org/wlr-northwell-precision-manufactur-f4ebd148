import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function HomeCtaBand() {
  return (
    <section
      aria-labelledby="home-cta-heading"
      className="wlr-bg-studio-glow relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 place-items-center gap-4 px-6 text-center md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Get Started
        </p>
        <h2
          id="home-cta-heading"
          className="text-3xl font-bold tracking-tight text-white text-balance md:text-5xl"
        >
          Request a Manufacturing Quote
        </h2>
        <p className="max-w-xl text-base text-slate-300">
          Send your drawings and specs, and our engineers will respond with
          pricing and lead time.
        </p>
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            data-open-quote
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="tel:+16145550142"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            +1 (614) 555-0142
          </a>
        </div>
      </div>
    </section>
  );
}
