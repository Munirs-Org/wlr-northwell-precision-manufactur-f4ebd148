import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const strengths = [
  {
    title: "Tolerances held",
    detail: "±0.0005 in on critical features, verified on every production run.",
  },
  {
    title: "Materials handled",
    detail: "Exotic alloys and engineering polymers, from titanium to PEEK.",
  },
  {
    title: "Documented inspection",
    detail: "Dimensional reports and material certs ship with every order.",
  },
  {
    title: "Engineering review included",
    detail: "Design-for-manufacture feedback at no additional charge.",
  },
];

const rows = [
  { capability: "Critical-feature tolerance", northwell: "±0.0005 in", industry: "±0.005 in" },
  { capability: "Prototype lead time", northwell: "5 to 10 business days", industry: "3 to 6 weeks" },
  { capability: "Material traceability", northwell: "Full mill certs on every lot", industry: "On request only" },
  { capability: "First-article inspection", northwell: "Included as standard", industry: "Billed separately" },
  { capability: "Engineering review", northwell: "Included, not billed as an extra", industry: "Hourly add-on" },
];

export default function ServicesComparison() {
  return (
    <section
      aria-labelledby="services-comparison-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left ink panel: key strengths */}
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Capabilities Overview
            </p>
            <h2
              id="services-comparison-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              Key Capabilities, Measured Against the Standard
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Where Northwell&apos;s precision work sits relative to general
              industry practice.
            </p>
            <ul className="mt-8 space-y-5">
              {strengths.map((s) => (
                <li key={s.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]">
                    <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Request a Manufacturing Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right: comparison table */}
          <div className="md:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-700 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Northwell Precision Manufacturing capabilities compared with general industry standards
                  </caption>
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Capability
                      </th>
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#1d4ed8]">
                        Northwell
                      </th>
                      <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        General Industry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.capability} className="border-b border-slate-100 last:border-b-0">
                        <th scope="row" className="px-5 py-4 text-sm font-medium text-[#0f172a]">
                          {r.capability}
                        </th>
                        <td className="px-5 py-4 tabular-nums text-sm font-semibold text-[#1d4ed8]">
                          {r.northwell}
                        </td>
                        <td className="px-5 py-4 tabular-nums text-sm text-slate-600">
                          {r.industry}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Comparison reflects typical quoted capabilities for comparable
              precision machining work; specific project requirements are
              confirmed during engineering review.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
