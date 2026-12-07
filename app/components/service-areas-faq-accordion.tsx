"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Send } from "lucide-react";

const FAQS = [
  {
    q: "Which metros get same-week pickup?",
    a: "Columbus, Cleveland, Cincinnati, and Dayton are inside our standard same-week pickup window for finished components. Indianapolis, Detroit, Pittsburgh, and Chicago are typically scheduled on a two-to-three-day freight cycle, and nationwide shipments across the United States are quoted with transit time included.",
  },
  {
    q: "Do you handle material sourcing regionally?",
    a: "Yes. Northwell Precision Manufacturing sources certified aluminum, stainless, tool steel, and engineering polymers through vetted regional distributors, so material lead times stay short and mill certifications accompany every production run.",
  },
  {
    q: "Is engineering support available outside Ohio?",
    a: "Engineering and DFM review is available to every customer we serve, from Indianapolis and Detroit to Pittsburgh, Chicago, and beyond. Reviews run by video call with digital drawings, and on-site visits can be scheduled for larger programs.",
  },
  {
    q: "How are regional quotes scoped and priced?",
    a: "Quotes are scoped from your drawings, material callouts, quantities, and delivery destination. You receive a line-item breakdown covering machining, finishing, inspection, and freight, with no hidden regional surcharges.",
  },
];

export default function ServiceAreasFaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  return (
    <section
      id="service-areas-faq"
      aria-labelledby="service-areas-faq-heading"
      className="w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2
            id="service-areas-faq-heading"
            className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]"
          >
            Service Area Questions
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
            Logistics, sourcing, and support answers for regional manufacturing
            partners.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-x-12 md:gap-y-2">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-areas-faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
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
                  id={`service-areas-faq-panel-${i}`}
                  className={`grid transition-all duration-200 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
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

        <div className="mt-8 rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-8">
          <form
            className="flex flex-col gap-4 md:flex-row md:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              setStatus("sent");
            }}
          >
            <div className="flex-1">
              <label
                htmlFor="service-areas-faq-question"
                className="mb-2 block text-sm font-semibold text-[#0f172a]"
              >
                Have a question or need a quote?
              </label>
              <input
                id="service-areas-faq-question"
                type="text"
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  setStatus("idle");
                }}
                placeholder="Ask about lead times, materials, or delivery to your region"
                className="w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              />
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Ask a Question
              <Send aria-hidden="true" className="h-4 w-4" />
            </Link>
          </form>
          <p aria-live="polite" className="mt-3 text-sm text-slate-600">
            {status === "sent"
              ? "Thanks. Your question is noted. Continue to the contact form to send it with your details."
              : "Prefer to talk it through? Call +1 (614) 555-0142 or use the contact form."}
          </p>
        </div>
      </div>
    </section>
  );
}
