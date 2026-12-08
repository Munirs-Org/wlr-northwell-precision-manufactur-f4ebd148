"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What tolerances can you hold?",
    answer:
      "We consistently hold ±0.0005 in on critical dimensions, with every part verified on our in-house CMM before it ships.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We support aerospace, medical device, energy, robotics, and industrial automation programs, from single prototypes to full production runs.",
  },
  {
    question: "Do you handle custom rapid prototyping?",
    answer:
      "Yes. First articles typically ship within five business days of drawing approval, so your team can validate designs without slowing the program.",
  },
  {
    question: "How do I request a quote?",
    answer:
      "Submit your drawings or STEP files through our quote form and our engineering team will return pricing within one business day.",
  },
];

export default function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-background py-20 md:py-28">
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
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-border bg-surface p-6 transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`services-faq-panel-${i}`}
                  id={`services-faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
                >
                  <span className="font-display text-base font-semibold text-ink">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-ink transition-transform duration-200"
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
                  className="mt-3 text-base leading-relaxed text-slate-600"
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
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
          >
            Have a different question? Contact our team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
