"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "What tolerances can you hold?",
    answer:
      "We consistently hold ±0.0005 in on critical dimensions, with every part verified on our coordinate measuring machines (CMM) before it ships.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We manufacture components for aerospace, medical device, energy, robotics, and industrial automation programs, alongside general industrial machinery work.",
  },
  {
    question: "Do you handle custom rapid prototyping?",
    answer:
      "Yes. Our prototyping cell produces first articles quickly, with most first articles shipping within five business days of drawing approval.",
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
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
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
                  className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                >
                  <span className="font-display text-base font-semibold text-[#0f172a]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] text-blue-600 transition-transform duration-200"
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

        <p className="mt-8 text-base text-slate-600">
          Have a question we did not cover?{" "}
          <Link
            href="/contact"
            className="font-semibold text-blue-600 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            Contact our team
          </Link>{" "}
          or call{" "}
          <a
            href="tel:+16145550142"
            className="font-semibold text-blue-600 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            +1 (614) 555-0142
          </a>
          .
        </p>
      </div>
    </section>
  );
}
