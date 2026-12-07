"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Send } from "lucide-react";

const FAQS = [
  {
    q: "Which metros get same-week pickup?",
    a: "Columbus, Cleveland, Cincinnati, and Dayton are inside our standard regional logistics loop, so finished parts and raw stock can typically be picked up or delivered within the same week. Indianapolis, Detroit, Pittsburgh, and Chicago run on scheduled freight routes with dependable multi-day windows.",
  },
  {
    q: "Do you handle material sourcing regionally?",
    a: "Yes. We source certified aluminum, stainless, tool steel, and engineering plastics through vetted regional distributors, and we can consolidate material procurement with your production run so your team receives one predictable lead time instead of juggling separate suppliers.",
  },
  {
    q: "Is engineering support available outside Ohio?",
    a: "Absolutely. Our engineering team supports customers across Indianapolis, Detroit, Pittsburgh, Chicago, and the wider United States by phone, video review, and shared CAD packages, so design-for-manufacturing feedback does not depend on an on-site visit.",
  },
  {
    q: "How are regional quotes scoped and priced?",
    a: "Every quote is scoped from your drawings, material callouts, quantities, and tolerance requirements. Regional customers receive a line-itemed estimate covering machining, finishing, inspection, and freight, with no hidden logistics surcharges for the metros we already serve.",
  },
];

export default function ServiceAreasFaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("");

  function submitQuestion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!question.trim()) return;
    setStatus("Thanks, your question has been noted. Our team will follow up shortly.");
    setQuestion("");
  }

  return (
    <section id="service-areas-faq" className="w-full bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]">
            Service Area Questions
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
            Logistics, sourcing, and support answers for regional manufacturing partners.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-x-12 md:gap-y-2">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-[#cbd5e1] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm md:text-base font-semibold text-[#0f172a]">
                    {item.q}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#1d4ed8] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className={`grid transition-all duration-200 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={submitQuestion}
          className="mt-8 rounded-xl border border-[#cbd5e1] bg-white p-5 md:p-6"
        >
          <label
            htmlFor="faq-question-input"
            className="block text-sm font-semibold text-[#0f172a]"
          >
            Have a question about your region?
          </label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              id="faq-question-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about lead times, freight, or material sourcing"
              className="w-full flex-1 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-4 py-2.5 text-sm text-[#0f172a] placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              Ask a Question
            </button>
          </div>
          <p aria-live="polite" className="mt-3 text-sm text-slate-600">
            {status ? (
              status
            ) : (
              <>
                Prefer to talk it through?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#1d4ed8] underline-offset-4 hover:underline"
                >
                  Contact our team
                </Link>{" "}
                or call +1 (614) 555-0142.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
