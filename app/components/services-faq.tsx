"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What tolerances can you hold?",
    answer:
      "We consistently hold ±0.0005 in on critical dimensions, with every part verified on calibrated CMM equipment before it ships.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We support aerospace, medical device, energy, robotics, and industrial automation programs, from single prototypes to full production runs.",
  },
  {
    question: "Do you handle custom rapid prototyping?",
    answer:
      "Yes. First articles typically ship within five business days of drawing approval, so you can validate designs before committing to production.",
  },
  {
    question: "How do I request a quote?",
    answer:
      "Submit your drawings or STEP files through our contact form and our engineering team will return pricing within one business day.",
  },
];

export default function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          FAQ
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Straight answers on tolerances, industries, prototyping, and quoting.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-border bg-white p-6"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`services-faq-panel-${i}`}
                  id={`services-faq-trigger-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
                >
                  <span className="font-display text-base font-semibold text-ink">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-blue-600 transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(180deg)" : "none" }}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <div
                  id={`services-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`services-faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="mt-3 text-base text-slate-600"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Request a Manufacturing Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
