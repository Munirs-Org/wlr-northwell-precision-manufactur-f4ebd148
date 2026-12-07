import { Check } from "lucide-react";

const strengths = [
  "Tolerances held: ±0.0005 in on critical features",
  "Materials handled: exotic alloys and engineering polymers",
  "Certifications: documented inspection on every shipment",
  "Engineering review included, not billed as an extra",
];

const rows: { capability: string; northwell: string; industry: string }[] = [
  {
    capability: "Tolerance capability",
    northwell: "±0.0005 in on critical features",
    industry: "±0.005 in typical",
  },
  {
    capability: "Materials",
    northwell: "Exotic alloys and engineering polymers",
    industry: "Common metals only",
  },
  {
    capability: "Quality assurance",
    northwell: "Documented inspection on every shipment",
    industry: "Sampling on request",
  },
  {
    capability: "Engineering review",
    northwell: "Included with every project",
    industry: "Billed as an extra",
  },
];

export default function ServicesComparison() {
  return (
    <section
      id="services-capabilities-mosaic"
      aria-labelledby="services-capabilities-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left ink panel: key strengths */}
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Capabilities Overview
            </p>
            <h2
              id="services-capabilities-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              Key Capabilities, Measured Against the Standard
            </h2>
            <p className="mt-4 max-w-prose text-sm text-slate-300">
              Where Northwell&apos;s precision work sits relative to general
              industry practice.
            </p>
            <ul className="mt-8 space-y-4">
              {strengths.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-slate-200">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right comparison table */}
          <div className="md:col-span-7">
            <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900/60">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Northwell Precision Manufacturing capabilities compared with
                  general industry standards
                </caption>
                <thead>
                  <tr className="border-b border-slate-700">
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400"
                    >
                      Capability
                    </th>
                    <th
                      scope="col"
                      className="bg-blue-600/20 px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-blue-300"
                    >
                      Northwell
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400"
                    >
                      General Industry
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.capability}
                      className="border-b border-slate-800 last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 text-left font-medium text-white"
                      >
                        {row.capability}
                      </th>
                      <td className="bg-blue-600/10 px-5 py-4 tabular-nums text-slate-100">
                        {row.northwell}
                      </td>
                      <td className="px-5 py-4 tabular-nums text-slate-400">
                        {row.industry}
                      </td>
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
