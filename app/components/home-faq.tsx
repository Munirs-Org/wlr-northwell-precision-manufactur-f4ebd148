import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What tolerances can you hold?",
    a: "Our CNC milling and turning centers routinely hold tolerances to ±0.0005 in, with tighter capabilities available for critical aerospace and medical components. We confirm achievable tolerances with you during design review before any material is cut.",
  },
  {
    q: "What file formats do you accept?",
    a: "We work from STEP, IGES, SolidWorks, DXF, and PDF drawings. If you only have a sample part or a sketch, our engineering team can help with reverse engineering and design for manufacturability feedback.",
  },
  {
    q: "What are typical lead times?",
    a: "Rapid prototyping parts are commonly shipped in 3 to 10 business days. Production runs are scheduled against your delivery window, and we provide firm timeline commitments at quotation so you can plan downstream assembly with confidence.",
  },
  {
    q: "Do you support low-volume and production runs?",
    a: "Yes. We machine one-off prototypes, bridge production batches, and ongoing production volumes for automotive, aerospace, medical equipment, and industrial machinery customers across the United States.",
  },
];

export default function HomeFaq() {
  return (
    <section
      id="faq"
      className="wlr-bg-grid w-full bg-[#f8fafc] py-20 md:py-28"
      aria-labelledby="home-faq-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
          {/* Left column: heading + supporting copy + contact link */}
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
              What buyers typically ask before sending drawings. If your
              question is not covered here, our engineering team is happy to
              talk through your project directly.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact Our Team
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right column: accordion of 4 questions with hairline dividers */}
          <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1]">
            {faqs.map((item, i) => (
              <details
                key={item.q}
                className="group py-5"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="text-balance">{item.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div
                  aria-live="polite"
                  className="mt-3 pr-8 text-sm leading-relaxed text-slate-600"
                >
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
