import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const strengths = [
  "Tolerances held: ±0.0005 in on critical features",
  "Materials handled: exotic alloys and engineering polymers",
  "Certifications: documented inspection on every shipment",
  "Engineering review included, not billed as an extra",
];

const rows = [
  { label: "Tolerance capability", northwell: "±0.0005 in", standard: "±0.005 in" },
  { label: "Material range", northwell: "Exotic alloys & polymers", standard: "Common metals" },
  { label: "Quality documentation", northwell: "Every shipment", standard: "On request" },
  { label: "Engineering review", northwell: "Included", standard: "Billed extra" },
  { label: "Prototype to production", northwell: "Single partner", standard: "Multiple vendors" },
];

export default function ServicesComparison() {
  return (
    <section className="wlr-bg-editorial-rules relative w-full bg-[#0f172a] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left ink panel: key strengths */}
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Capabilities Overview
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Key Capabilities, Measured Against the Standard
            </h2>
            <p className="mt-4 text-sm text-slate-300">
              Where Northwell&apos;s precision work sits relative to general industry practice.
            </p>
            <ul className="mt-8 space-y-4">
              {strengths.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <Check className="h-3 w-3 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-slate-200">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Request a Manufacturing Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right comparison table */}
          <div className="md:col-span-7">
            <div className="overflow-x-auto rounded-xl border border-slate-700 bg-white">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Northwell capabilities compared with general industry standards
                </caption>
                <thead>
                  <tr className="border-b border-slate-200">
                    <th scope="col" className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Capability
                    </th>
                    <th scope="col" className="bg-blue-700 px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider text-white">
                      Northwell
                    </th>
                    <th scope="col" className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
                      General Industry
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-b border-slate-100 last:border-b-0">
                      <th scope="row" className="px-5 py-4 font-medium text-slate-700">
                        {row.label}
                      </th>
                      <td className="bg-blue-50 px-5 py-4 font-semibold tabular-nums text-blue-800">
                        {row.northwell}
                      </td>
                      <td className="px-5 py-4 tabular-nums text-slate-500">{row.standard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
