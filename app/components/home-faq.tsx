"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What tolerances can you hold?",
    a: "Our CNC milling and turning centers routinely hold tolerances to ±0.0005 in, with tighter capability available for critical aerospace and medical components depending on material and geometry.",
  },
  {
    q: "What file formats do you accept?",
    a: "We work from STEP, IGES, SolidWorks, and DXF files, along with 2D PDF drawings. If you only have a sample part, our reverse engineering team can produce a manufacturable model.",
  },
  {
    q: "What are typical lead times?",
    a: "Rapid prototyping parts often ship within days. Production runs are scheduled against confirmed material availability, and we commit to dependable timelines quoted up front.",
  },
  {
    q: "Do you support low-volume and production runs?",
    a: "Yes. We manufacture one-off prototypes, bridge production batches, and ongoing production volumes for automotive, aerospace, medical equipment, and industrial machinery customers.",
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="wlr-bg-grid w-full bg-[#f8fafc] py-20 md:py-28"
      aria-labelledby="home-faq-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              FAQ
            </p>
            <h2
              id="home-faq-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
            >
              Questions, Answered
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-600">
              What buyers typically ask before sending drawings. For anything
              more specific, our engineering team is one message away.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Contact Our Team
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="divide-y divide-[#cbd5e1] border-y border-[#cbd5e1]">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`home-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span className="text-base font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`home-faq-panel-${i}`}
                    aria-live="polite"
                    className={`overflow-hidden transition-[opacity,transform] duration-200 motion-reduce:transition-none ${
                      isOpen
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                    style={isOpen ? undefined : { display: "none" }}
                  >
                    <p className="pb-5 pr-8 text-base leading-relaxed text-slate-600">
                      {item.a}
                    </p>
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
