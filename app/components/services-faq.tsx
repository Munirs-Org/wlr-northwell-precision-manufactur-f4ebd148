"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What tolerances can you hold?",
    a: "We consistently hold ±0.0005 in on critical dimensions, with every part verified on calibrated CMM equipment before it ships.",
  },
  {
    q: "What industries do you serve?",
    a: "We support aerospace, medical device, energy, robotics, and industrial automation programs, alongside automotive and general industrial machinery work.",
  },
  {
    q: "Do you handle custom rapid prototyping?",
    a: "Yes. First articles typically ship within five business days of drawing approval, so you can validate designs before committing to production runs.",
  },
  {
    q: "How do I request a quote?",
    a: "Submit your drawings or STEP files through our quote form and receive detailed pricing within one business day.",
  },
];

export default function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-[#f8fafc] py-20 md:py-28">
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
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-[#cbd5e1] bg-white p-6 transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`services-faq-panel-${i}`}
                  id={`services-faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 rounded-md"
                >
                  <span className="font-display text-base font-semibold text-[#0f172a]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] text-[#1d4ed8] transition-transform duration-200"
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  id={`services-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`services-faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="mt-3 text-base leading-relaxed text-slate-600"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-base text-slate-600">
          Have a question we did not cover?{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#1d4ed8] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] rounded"
          >
            Contact our engineering team
          </Link>{" "}
          and we will respond within one business day.
        </p>
      </div>
    </section>
  );
}
