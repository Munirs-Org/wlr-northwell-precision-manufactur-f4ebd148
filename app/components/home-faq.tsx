import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What tolerances can you hold?",
    a: "Our CNC milling and turning centers routinely hold tolerances to ±0.0005 in, with tighter capability available for critical aerospace and medical components after engineering review.",
  },
  {
    q: "What file formats do you accept?",
    a: "We work from STEP, IGES, SolidWorks, and DXF files, along with 2D PDF drawings. Send what you have and our engineering team will confirm manufacturability before quoting.",
  },
  {
    q: "What are typical lead times?",
    a: "Rapid prototyping parts often ship in 3 to 7 business days. Production runs are scheduled against material availability and quantity, with dependable timelines confirmed at order entry.",
  },
  {
    q: "Do you support low-volume and production runs?",
    a: "Yes. We manufacture one-off prototypes, bridge builds, and recurring production quantities for automotive, aerospace, medical equipment, and industrial machinery customers.",
  },
];

export default function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="wlr-bg-grid bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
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
              question is not covered here, our team is one message away.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Contact Our Team
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {faqs.map((item, i) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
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
