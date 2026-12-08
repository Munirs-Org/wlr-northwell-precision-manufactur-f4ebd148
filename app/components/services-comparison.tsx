import { Check } from "lucide-react";

const keyPoints = [
  {
    title: "Tolerances held",
    detail: "±0.0005 in on critical features",
  },
  {
    title: "Materials handled",
    detail: "Exotic alloys and engineering polymers",
  },
  {
    title: "Certifications",
    detail: "Documented inspection on every shipment",
  },
  {
    title: "Engineering review",
    detail: "Included, not billed as an extra",
  },
];

const rows = [
  { capability: "Tolerances", northwell: "±0.0005 in on critical features", standard: "±0.005 in typical" },
  { capability: "Materials", northwell: "Exotic alloys, titanium, engineering polymers", standard: "Common aluminum and steel grades" },
  { capability: "Quality assurance", northwell: "Documented inspection on every shipment", standard: "Sampling inspection on request" },
  { capability: "Engineering review", northwell: "Included with every engagement", standard: "Billed as a separate service" },
  { capability: "Prototyping", northwell: "Rapid prototyping with production handoff", standard: "Prototype shops separate from production" },
];

export default function ServicesComparison() {
  return (
    <section
      id="services-capabilities-mosaic"
      aria-labelledby="services-capabilities-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f1f5f9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
          Capabilities Overview
        </p>
        <h2
          id="services-capabilities-heading"
          className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
        >
          Key Capabilities, Measured Against the Standard
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Where Northwell&apos;s precision work sits relative to general industry practice.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left ink panel: key strengths list */}
          <div className="relative isolate overflow-hidden rounded-xl bg-[#0f172a] p-8 md:col-span-5 md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 50% at 30% 20%, rgba(29,78,216,0.35), transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <h3 className="font-display text-xl font-bold text-white">
                What sets Northwell apart
              </h3>
              <ul className="mt-6 space-y-5">
                {keyPoints.map((point) => (
                  <li key={point.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]">
                      <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {point.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-slate-300">
                        {point.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right comparison table */}
          <div className="md:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Comparison of Northwell Precision Manufacturing capabilities against general
                    industry standards
                  </caption>
                  <thead>
                    <tr className="border-b border-[#cbd5e1]">
                      <th
                        scope="col"
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500"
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
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500"
                      >
                        General Industry Standard
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr
                        key={row.capability}
                        className="border-b border-[#e2e8f0] last:border-b-0 focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                      >
                        <th
                          scope="row"
                          className="px-5 py-4 align-top font-semibold text-[#0f172a]"
                        >
                          {row.capability}
                        </th>
                        <td className="bg-[#f1f5f9] px-5 py-4 align-top tabular-nums text-[#0f172a]">
                          <span className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                              aria-hidden="true"
                            />
                            {row.northwell}
                          </span>
                        </td>
                        <td className="px-5 py-4 align-top tabular-nums text-slate-600">
                          {row.standard}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
