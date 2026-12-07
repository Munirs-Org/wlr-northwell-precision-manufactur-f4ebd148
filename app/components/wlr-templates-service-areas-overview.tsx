import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Timer,
  Cog,
  Layers,
  Factory,
  Ruler,
} from "lucide-react";

const BRAND = "Northwell Precision Manufacturing";
const PHONE = "+1 (614) 555-0142";

const serviceAreas = [
  "Columbus",
  "Cleveland",
  "Cincinnati",
  "Dayton",
  "Indianapolis",
  "Detroit",
  "Pittsburgh",
  "Chicago",
  "United States",
];

const features = [
  {
    icon: Cog,
    title: "Precision CNC Machining",
    body: "Multi-axis milling and turning hold tight tolerances on complex components for automotive, aerospace, and medical equipment programs.",
  },
  {
    icon: Layers,
    title: "Metal Fabrication",
    body: "Custom fabrication and assembly work that integrates cleanly with your existing production lines and engineering specifications.",
  },
  {
    icon: Ruler,
    title: "Rapid Prototyping",
    body: "Fast iteration from CAD model to first article, so your team validates designs before committing to full production runs.",
  },
  {
    icon: Factory,
    title: "Production Runs",
    body: "Dependable repeat production with strict quality control, consistent timelines, and reduced manufacturing costs at scale.",
  },
];

const capabilities = [
  {
    icon: ShieldCheck,
    title: "Strict Quality Control",
    body: "Every part is inspected against your drawings before it ships, keeping product quality consistent across every order.",
  },
  {
    icon: Timer,
    title: "Dependable Timelines",
    body: "Clear production schedules and dependable delivery dates you can plan your own operations around.",
  },
];

const localServices = [
  {
    title: "CNC Milling & Turning",
    body: "Precision machined components built to print for regional industrial and automotive suppliers.",
  },
  {
    title: "Custom Metal Fabrication",
    body: "Weldments, brackets, and assemblies fabricated to specification for machinery and equipment builders.",
  },
  {
    title: "Engineering Support",
    body: "Design-for-manufacturing guidance that reduces cost and improves part performance before production.",
  },
  {
    title: "Rapid Prototyping",
    body: "Short-lead prototype parts that let engineering teams test and refine designs quickly.",
  },
];

const stats = [
  { value: "9", label: "Service regions covered" },
  { value: "4", label: "Core industries served" },
  { value: "100%", label: "Parts inspected to print" },
  { value: "1", label: "Point of contact per order" },
];

const faqs = [
  {
    q: "Which regions does Northwell Precision Manufacturing serve?",
    a: "We serve industrial businesses across Columbus, Cleveland, Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh, Chicago, and throughout the United States.",
  },
  {
    q: "What industries do you support?",
    a: "We manufacture for automotive, aerospace, medical equipment, and industrial machinery applications, from one-off prototypes to repeat production runs.",
  },
  {
    q: "How do I request a manufacturing quote?",
    a: "Send your drawings and requirements through our contact page or call us directly, and our engineering team will respond with a detailed quote.",
  },
];

export default function WlrTemplatesServiceAreasOverview() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a]">
      {/* Hero */}
      <section className="relative isolate w-full overflow-hidden bg-[#0f172a]">
        <div
          aria-hidden="true"
          className="absolute inset-0 wlr-bg-grid opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,15,25,0.92) 0%, rgba(10,15,25,0.55) 60%, rgba(10,15,25,0.15) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/2"
          style={{
            background:
              "radial-gradient(60% 60% at 70% 40%, rgba(37,99,235,0.25) 0%, rgba(10,15,25,0) 70%)",
          }}
        />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6 px-6 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-neutral-200">
            Service Areas
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white md:text-5xl">
            Industrial Manufacturing, Precision Engineering &amp; CNC Machining
            in Columbus, Ohio, United States
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            {BRAND} delivers custom precision machining, metal fabrication, and
            engineering solutions for industrial businesses across the region
            and nationwide.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]"
            >
              Request a Manufacturing Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Why choose / features */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 className="max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold leading-snug md:text-3xl">
          Why Choose {BRAND} for Industrial Manufacturing, Precision
          Engineering &amp; CNC Machining in Columbus, Ohio, United States
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-lg border border-[#e2e8f0] bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f5f9] text-[#2563eb]">
                <f.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Available local services grid */}
      <section className="border-y border-[#e2e8f0] bg-[#f1f5f9] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug md:text-3xl">
            Available Local Services
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {localServices.map((s) => (
              <div
                key={s.title}
                className="flex flex-col rounded-lg border border-[#e2e8f0] bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
              >
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {s.body}
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:underline"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key capabilities */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug md:text-3xl">
          Key Capabilities
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="flex gap-4 rounded-lg border border-[#e2e8f0] bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#2563eb]">
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {c.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Local coverage stats */}
      <section className="bg-[#0f172a] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-white md:text-3xl">
            Local Coverage &amp; Response Highlights
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-slate-700 bg-slate-900/60 p-6"
              >
                <p className="font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums text-neutral-200">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-slate-300">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug md:text-3xl">
          Local FAQ
        </h2>
        <div className="mt-8 divide-y divide-[#e2e8f0] rounded-lg border border-[#e2e8f0] bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-display)] text-base font-semibold">
                {f.q}
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#2563eb] transition-transform group-open:rotate-90"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <div className="rounded-xl bg-[#0f172a] px-6 py-12 md:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white md:text-3xl">
                Request a Manufacturing Quote
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                Share your drawings and requirements, and our engineering team
                will respond with a detailed quote and dependable production
                timeline.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]"
            >
              Request a Manufacturing Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300"
              >
                <MapPin className="h-3 w-3 text-[#3b82f6]" aria-hidden="true" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
