"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const faqs = [
  {
    question: "Which metros get same-week pickup?",
    answer:
      "Columbus, Cleveland, Cincinnati, and Dayton are served by our Ohio logistics network with same-week pickup on standard production runs. Indianapolis, Detroit, Pittsburgh, and Chicago are scheduled on routed freight lanes, typically within the same week for stocked materials.",
  },
  {
    question: "Do you handle material sourcing regionally?",
    answer:
      "Yes. We source certified stock from regional mills and distributors across the United States, including aluminum, stainless, tool steel, and engineering polymers. Material certifications and traceability documentation ship with every order.",
  },
  {
    question: "Is engineering support available outside Ohio?",
    answer:
      "Our engineering team supports customers nationwide by phone, video review, and shared CAD workflows. DFM feedback, tolerance reviews, and prototype iterations are handled remotely so regional partners keep projects moving without travel.",
  },
  {
    question: "How are regional quotes scoped and priced?",
    answer:
      "Quotes are scoped from your drawings, material callouts, quantities, and delivery schedule. Regional freight is itemized transparently, and repeat production runs are priced with volume tiers so costs stay predictable across metros.",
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Answers
        </p>
        <h2
          id="service-areas-faq-heading"
          className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
        >
          Service Area Questions
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
          Logistics, sourcing, and support answers for regional manufacturing
          partners.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                className="border-b border-[#cbd5e1]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-areas-faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-opacity hover:opacity-80"
                >
                  <span className="font-display text-base font-semibold text-[#0f172a] md:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#1d4ed8] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`service-areas-faq-panel-${i}`}
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 md:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <form
          className="mt-10 rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            setStatus("sent");
          }}
        >
          <Label
            htmlFor="service-areas-faq-question"
            className="font-display text-sm font-semibold text-[#0f172a]"
          >
            Have a question or need a quote?
          </Label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <Input
              id="service-areas-faq-question"
              name="question"
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setStatus("idle");
              }}
              placeholder="Ask about lead times, materials, or regional coverage"
              className="h-11 flex-1 border-[#cbd5e1] bg-[#f8fafc] text-[#0f172a] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
            />
            <Button
              type="submit"
              className="h-11 shrink-0 whitespace-nowrap bg-[#1d4ed8] px-6 text-[var(--primary-foreground)] hover:bg-[#1e40af]"
            >
              <Send aria-hidden="true" className="mr-2 h-4 w-4" />
              Ask a Question
            </Button>
          </div>
          <p aria-live="polite" className="mt-3 text-sm text-slate-600">
            {status === "sent"
              ? "Thanks, your question has been received. Our team will follow up shortly, or you can reach us directly through our contact page."
              : "Prefer to talk it through? "}
            {status !== "sent" && (
              <Link
                href="/contact"
                className="font-semibold text-[#1d4ed8] underline-offset-4 hover:underline"
              >
                Contact Northwell Precision Manufacturing
              </Link>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
