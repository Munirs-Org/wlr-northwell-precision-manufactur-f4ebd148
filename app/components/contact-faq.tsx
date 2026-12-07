"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";

const FAQS = [
  {
    q: "What information do you need for a manufacturing quote?",
    a: "Share your part drawings or CAD files, target quantities, material preferences, and required delivery date. The more complete your specifications, the faster and more accurate your quote will be.",
  },
  {
    q: "What are your standard lead times?",
    a: "Rapid prototyping runs are typically quoted with expedited timelines, while production runs are scheduled around material availability and machine capacity. Every quote includes a firm, dependable production timeline.",
  },
  {
    q: "Do you work from CAD files or paper drawings?",
    a: "Both. We accept common CAD formats and can also work from detailed paper drawings, samples, or reverse-engineered parts when needed.",
  },
  {
    q: "What tolerances can you hold in production?",
    a: "Our precision machining and quality inspection processes hold tight, repeatable tolerances across prototypes and full production runs. Tell us your required tolerance and we will confirm capability during quoting.",
  },
];

export default function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="contact-faq" className="bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Before you send specs
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Quick FAQ
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Short answers on quoting, lead times, and onboarding.
            </p>
          </div>

          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="col-span-12 lg:col-span-6">
                <div className="h-full rounded-xl border border-[#cbd5e1] bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`contact-faq-panel-${i}`}
                    id={`contact-faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="text-base font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] text-blue-600 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    id={`contact-faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`contact-faq-trigger-${i}`}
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
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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
