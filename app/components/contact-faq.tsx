"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "What information do you need for a manufacturing quote?",
    a: "Share your part drawings or CAD files, target quantities, material preferences, and required tolerances. Our engineering team reviews every submission and returns a detailed quote with pricing and lead time.",
  },
  {
    q: "What are your standard lead times?",
    a: "Rapid prototyping runs typically ship within days, while production runs are scheduled around material availability and part complexity. Every quote includes a dependable, clearly stated production timeline.",
  },
  {
    q: "Do you work from CAD files or paper drawings?",
    a: "Both. We accept native CAD files and standard formats such as STEP and IGES, and our engineers can also work from paper drawings, sketches, or reverse-engineered samples.",
  },
  {
    q: "What tolerances can you hold in production?",
    a: "Our precision machining and quality inspection processes hold tight, repeatable tolerances across prototypes and full production runs. Tell us your specification and we will confirm capability for your part.",
  },
];

export default function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="contact-faq"
      aria-labelledby="contact-faq-heading"
      className="w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Before you send specs
            </p>
            <h2
              id="contact-faq-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
            >
              Quick FAQ
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Short answers on quoting, lead times, and onboarding.
            </p>
          </div>

          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="col-span-12 lg:col-span-6">
                <div className="h-full rounded-xl border border-[#cbd5e1] bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`contact-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-t-xl px-6 py-5 text-left transition-colors duration-200 hover:bg-[#f1f5f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="text-base font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] text-blue-600"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  <div
                    id={`contact-faq-panel-${i}`}
                    hidden={!isOpen}
                    className="px-6 pb-6"
                  >
                    <p className="text-base leading-relaxed text-slate-600">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="col-span-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Ask Our Engineers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
