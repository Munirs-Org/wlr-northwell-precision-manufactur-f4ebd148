"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What information do you need for a manufacturing quote?",
    answer:
      "Share your part drawings or CAD files, target quantities, material specifications, and required delivery dates. The more detail you provide, the faster and more accurate your quote will be.",
  },
  {
    question: "What are your standard lead times?",
    answer:
      "Rapid prototyping runs are typically quoted within 24 to 48 hours with short production windows. Production run timelines depend on volume and complexity, and we confirm a dependable schedule with every order.",
  },
  {
    question: "Do you work from CAD files or paper drawings?",
    answer:
      "Both. We accept native CAD files and standard formats such as STEP and IGES, and our engineering team can also work from paper drawings, sketches, or reverse-engineered samples.",
  },
  {
    question: "What tolerances can you hold in production?",
    answer:
      "Our precision machining and quality inspection processes hold tight tolerances consistently across prototypes and full production runs. Tell us your specification and we will confirm capability for your part.",
  },
];

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="contact-faq"
      aria-labelledby="contact-faq-heading"
      className="w-full bg-[#f8fafc] py-20 md:py-28 [&_*]:animate-none"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Before you send specs
            </p>
            <h2
              id="contact-faq-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
            >
              Quick FAQ
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Short answers on quoting, lead times, and onboarding.
            </p>
          </div>

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `contact-faq-panel-${index}`;
            const buttonId = `contact-faq-button-${index}`;
            return (
              <div
                key={faq.question}
                className="col-span-12 lg:col-span-6"
              >
                <div className="h-full rounded-xl border border-[#cbd5e1] bg-white">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="text-base font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] text-blue-600 transition-transform duration-200"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-5"
                    >
                      <p className="text-base leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="col-span-12 mt-2">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", {
                    detail: { target: "contact", mode: "inquiry" },
                  })
                )
              }
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Ask Our Engineers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}