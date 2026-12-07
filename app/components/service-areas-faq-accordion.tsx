import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "Which metros get same-week pickup?",
    a: "Columbus, Cleveland, Cincinnati, and Dayton are served by our Ohio logistics network with same-week pickup on stocked materials. Indianapolis, Detroit, Pittsburgh, and Chicago typically run on scheduled weekly routes, and nationwide shipments move via bonded freight.",
  },
  {
    q: "Do you handle material sourcing regionally?",
    a: "Yes. We source certified aluminum, stainless, tool steel, and engineering polymers through vetted regional distributors, and we can manage full material procurement and certification paperwork for your program.",
  },
  {
    q: "Is engineering support available outside Ohio?",
    a: "Our engineering team supports customers across the United States by phone, video review, and shared CAD collaboration. On-site visits are scheduled for regional partners when a program requires them.",
  },
  {
    q: "How are regional quotes scoped and priced?",
    a: "Quotes are scoped from your drawings, material callouts, quantities, and tolerance requirements. Regional customers receive a written estimate with lead time and freight terms, typically within one to two business days.",
  },
];

export default function ServiceAreasFaqAccordion() {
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
          <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
            Logistics, sourcing, and support answers for regional manufacturing
            partners.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
          {faqs.map((item, i) => (
            <details
              key={item.q}
              className="group rounded-xl border border-[#cbd5e1] bg-white px-5 py-4 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-base font-semibold text-[#0f172a] [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#1d4ed8] transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {item.a}
              </p>
              <span className="sr-only" aria-hidden="true">
                {`FAQ item ${i + 1}`}
              </span>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-8">
          <form
            className="flex flex-col gap-4 md:flex-row md:items-end"
            action="/contact"
          >
            <div className="flex-1">
              <label
                htmlFor="service-areas-faq-question"
                className="block text-sm font-medium text-[#0f172a]"
              >
                Have a question about your region?
              </label>
              <input
                id="service-areas-faq-question"
                name="question"
                type="text"
                placeholder="Ask about lead times, sourcing, or pickup in your area"
                className="mt-2 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:outline-none"
              />
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Ask a Question
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </form>
        </div>
      </div>
    </section>
  );
}
