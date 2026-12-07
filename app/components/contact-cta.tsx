import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function ContactCta() {
  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 text-center md:col-span-8 md:col-start-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              Next step
            </p>
            <h2
              id="contact-cta-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl"
            >
              Request a Manufacturing Quote
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-300">
              Send your drawings and quantities. Our quoting engineers respond
              within one business day.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-7 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] active:scale-[0.99]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:+16145550142"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-600 px-7 py-3 text-sm font-semibold text-white transition hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">+1 (614) 555-0142</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
