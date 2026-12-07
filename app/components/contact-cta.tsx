import Link from "next/link";

export default function ContactCta() {
  return (
    <section className="wlr-bg-studio-glow w-full bg-[#0f172a] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="text-center md:col-span-8 md:col-start-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              Next step
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
              Request a Manufacturing Quote
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-300">
              Send your drawings and quantities. Our quoting engineers respond
              within one business day.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-7 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] active:scale-[0.99]"
              >
                Request a Quote
              </Link>
              <a
                href="tel:+16145550142"
                className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-7 py-3 text-sm font-semibold text-white transition hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Call +1 (614) 555-0142
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
