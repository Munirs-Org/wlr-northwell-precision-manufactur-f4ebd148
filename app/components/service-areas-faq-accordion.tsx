"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FAQ_ITEMS = [
  {
    question: "Which metros get same-week pickup?",
    answer:
      "Columbus, Cleveland, Cincinnati, and Dayton are served by our own logistics fleet, so finished parts and raw stock can move same-week. Indianapolis, Detroit, Pittsburgh, and Chicago run on scheduled regional routes, and nationwide shipments ship via bonded freight with tracking.",
  },
  {
    question: "Do you handle material sourcing regionally?",
    answer:
      "Yes. Our Columbus, Ohio, United States sourcing desk qualifies aluminum, stainless, tool steel, and engineering polymers through vetted regional mills and distributors, so material lead times stay short and certifications travel with every lot.",
  },
  {
    question: "Is engineering support available outside Ohio?",
    answer:
      "Engineering support is available to every customer across the United States. DFM reviews, tolerance consultations, and prototype iterations run over video calls and shared CAD reviews, with on-site visits scheduled for larger production programs.",
  },
  {
    question: "How are regional quotes scoped and priced?",
    answer:
      "Each quote is scoped from your drawings, material callouts, quantities, and delivery window. Regional customers receive a line-item breakdown covering machining, finishing, inspection, and freight, with no hidden surcharges and a firm production timeline.",
  },
];

export default function ServiceAreasFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  return (
    <section
      id="service-areas-faq"
      aria-labelledby="service-areas-faq-heading"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2
            id="service-areas-faq-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl"
          >
            Service Area Questions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Logistics, sourcing, and support answers for regional manufacturing
            partners.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="border-b border-border"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-areas-faq-panel-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-opacity hover:opacity-80"
                >
                  <span className="font-display text-base font-semibold text-ink">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`service-areas-faq-panel-${index}`}
                  hidden={!isOpen}
                  className="pb-5"
                >
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <form
          className="mt-10 rounded-xl border border-border bg-surface p-6 md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setStatus("sent");
            setQuestion("");
          }}
        >
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1fr_auto]">
            <div>
              <Label
                htmlFor="service-areas-faq-question"
                className="text-sm font-semibold text-ink"
              >
                Have a question or need a quote?
              </Label>
              <Input
                id="service-areas-faq-question"
                name="question"
                value={question}
                onChange={(event) => {
                  setQuestion(event.target.value);
                  setStatus("idle");
                }}
                placeholder="Ask about materials, timelines, or regional coverage"
                className="mt-2 border-border bg-white text-ink placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-primary"
                required
              />
            </div>
            <Button
              type="submit"
              className="h-10 whitespace-nowrap bg-primary px-6 text-primary-foreground hover:bg-primary/90"
            >
              <Send aria-hidden="true" className="mr-2 h-4 w-4" />
              Ask a Question
            </Button>
          </div>
          <p aria-live="polite" className="mt-3 text-sm text-slate-600">
            {status === "sent" ? (
              <span>
                Thanks, your question is on its way. Our team replies within one
                business day, or you can{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  reach us directly
                </Link>
                .
              </span>
            ) : (
              <span>
                Prefer to talk it through?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Send a full inquiry
                </Link>{" "}
                or call +1 (614) 555-0142.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
