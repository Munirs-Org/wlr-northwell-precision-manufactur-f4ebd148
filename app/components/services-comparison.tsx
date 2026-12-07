import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const strengths = [
  "Tolerances held: ±0.0005 in on critical features",
  "Materials handled: exotic alloys and engineering polymers",
  "Certifications: documented inspection on every shipment",
  "Engineering review included, not billed as an extra",
];

const rows: { capability: string; northwell: string; industry: string }[] = [
  {
    capability: "Tolerances",
    northwell: "±0.0005 in on critical features",
    industry: "±0.005 in typical shop floor",
  },
  {
    capability: "Materials",
    northwell: "Exotic alloys and engineering polymers",
    industry: "Common aluminum and steel grades",
  },
  {
    capability: "Quality assurance",
    northwell: "Documented inspection on every shipment",
    industry: "Sampling inspection on volume runs",
  },
  {
    capability: "Engineering review",
    northwell: "Included with every engagement",
    industry: "Billed as a separate service",
  },
  {
    capability: "Prototyping",
    northwell: "Rapid prototyping with production handoff",
    industry: "Prototype shop separate from production",
  },
];

export default function ServicesComparison() {
  return (
    <section
      id="services-capabilities-mosaic"
      aria-labelledby="services-capabilities-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12">
          {/* Left ink panel: key strengths */}
          <div className="relative overflow-hidden rounded-xl bg-[#1d4ed8] p-8 md:p-10 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(600px 300px at 20% 0%, rgba(255,255,255,0.18), transparent 70%)",
              }}
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                Capabilities Overview
              </p>
              <h2
                id="services-capabilities-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
              >
                Key Capabilities, Measured Against the Standard
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100">
                Where Northwell&apos;s precision work sits relative to general
                industry practice.
              </p>
              <ul className="mt-8 space-y-4">
                {strengths.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-white">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-10 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#1d4ed8] transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d4ed8]"
              >
                Request a Manufacturing Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: comparison table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-white/[0.04]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <caption className="sr-only">
                    Northwell Precision Manufacturing capabilities compared with
                    general industry standards
                  </caption>
                  <thead>
                    <tr className="border-b border-white/15">
                      <th
                        scope="col"
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-300"
                      >
                        Capability
                      </th>
                      <th
                        scope="col"
                        className="bg-[#1d4ed8] px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white"
                      >
                        Northwell
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-300"
                      >
                        General Industry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr
                        key={row.capability}
                        className="border-b border-white/10 last:border-b-0"
                      >
                        <th
                          scope="row"
                          className="px-5 py-4 align-top text-sm font-semibold text-white"
                        >
                          {row.capability}
                        </th>
                        <td className="bg-[#1d4ed8]/20 px-5 py-4 align-top text-sm font-medium tabular-nums text-blue-100">
                          {row.northwell}
                        </td>
                        <td className="px-5 py-4 align-top text-sm tabular-nums text-slate-300">
                          {row.industry}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Comparison reflects typical general industry practice for contract
              machining; actual project capabilities are confirmed during
              engineering review.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
