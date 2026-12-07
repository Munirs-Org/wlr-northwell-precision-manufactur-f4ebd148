"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What tolerances can you hold?",
    answer:
      "We consistently hold ±0.0005 in on critical dimensions, verified on every production lot with calibrated CMM inspection and full dimensional reporting.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We manufacture for aerospace, medical device, energy, robotics, and industrial automation programs, with material and process controls matched to each sector's requirements.",
  },
  {
    question: "Do you handle custom rapid prototyping?",
    answer:
      "Yes. Our prototyping cell produces first articles from your drawings or CAD models, typically shipping within five business days of design release.",
  },
  {
    question: "How do I request a quote?",
    answer:
      "Submit your drawings or STEP files through the quote form on our contact page and our engineering team will return detailed pricing within one business day.",
  },
];

export default function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="services-faq" className="w-full bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
          FAQ
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Straight answers on tolerances, industries, prototyping, and quoting.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-[#cbd5e1] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`services-faq-panel-${i}`}
                  id={`services-faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                >
                  <span className="font-display text-base font-semibold text-[#0f172a]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] text-[#1d4ed8] transition-transform duration-200"
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div
                  id={`services-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`services-faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-5"
                >
                  <p className="text-base leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Request a Manufacturing Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
