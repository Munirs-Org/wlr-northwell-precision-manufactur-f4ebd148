import Link from "next/link";
import { Check } from "lucide-react";
import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

const keyPoints = [
  "Same-day quote triage",
  "ISO-grade tolerance work",
  "Central Ohio facility",
];

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-grid relative overflow-hidden bg-[#0f172a]"
    >
      <div className="relative flex min-h-[78svh] items-end">
        <div className="absolute inset-0">
          <GeneratedImage_a53_contact__hero_1 />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/80 via-[#0f172a]/45 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                Columbus, Ohio
              </p>
              <h1
                id="contact-hero-heading"
                className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl"
              >
                Contact Northwell Precision Manufacturing
              </h1>
              <p className="mt-5 max-w-xl text-base text-slate-200 md:text-lg">
                CNC machining, milling, and fabrication quotes from our Central
                Ohio facility. Send your specs and our engineers respond within
                one business day.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {keyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm font-medium text-white"
                  >
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-blue-300"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
                >
                  Request a Manufacturing Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
