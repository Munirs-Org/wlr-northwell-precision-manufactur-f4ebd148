"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "What tolerances can you hold?",
    a: "Our CNC milling and turning centers routinely hold tolerances to ±0.0005 in, with tighter capability available for critical aerospace and medical components. Every part is verified on calibrated inspection equipment before it ships.",
  },
  {
    q: "What file formats do you accept?",
    a: "We work from STEP, IGES, SolidWorks, DXF, and PDF drawings. Send what you have and our engineering team will confirm manufacturability, flag any issues, and quote from your native files.",
  },
  {
    q: "What are typical lead times?",
    a: "Rapid prototyping runs are commonly quoted in days, while production runs are scheduled against material availability and quantity. We commit to dependable production timelines up front and keep you updated at every stage.",
  },
  {
    q: "Do you support low-volume and production runs?",
    a: "Yes. We manufacture one-off prototypes, short bridge runs, and ongoing production volumes for automotive, aerospace, medical equipment, and industrial machinery customers across the United States.",
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="wlr-bg-grid w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
          {/* Left column: heading + supporting sentence + contact link */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
              FAQ
            </p>
            <h2
              id="home-faq-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
            >
              Questions, Answered
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-600">
              What buyers typically ask before sending drawings. If your
              question is not covered here, our team is one message away.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1d4ed8] hover:text-[#1e40af]"
            >
              Contact Our Team
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Right column: accordion of 4 questions with hairline dividers */}
          <div className="divide-y divide-[#cbd5e1] border-t border-b border-[#cbd5e1]">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`home-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc]"
                  >
                    <span className="text-base font-semibold text-[#0f172a]">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#1d4ed8] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`home-faq-panel-${i}`}
                    aria-live="polite"
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 text-base leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
