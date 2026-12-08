import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Cog,
  ShieldCheck,
  Clock,
  MapPin,
  ChevronRight,
  Phone,
  ArrowRight,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

const FEATURES = [
  {
    icon: Cog,
    title: "Precision You Can Verify",
    body: "Tight-tolerance CNC machining and fabrication backed by in-process inspection on every production run.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Without Compromise",
    body: "Documented quality control from first article through final shipment for automotive, aerospace, and medical work.",
  },
  {
    icon: Clock,
    title: "Dependable Timelines",
    body: "Rapid prototyping and production scheduling built around your launch dates, not our convenience.",
  },
  {
    icon: MapPin,
    title: "Coverage Across the Region",
    body: "Serving Columbus, Cleveland, Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh, and Chicago.",
  },
];

const SERVICES = [
  {
    title: "CNC Milling & Turning",
    body: "Complex, tight-tolerance components in production quantities with repeatable accuracy.",
  },
  {
    title: "Metal Fabrication",
    body: "Custom weldments, assemblies, and formed metalwork engineered to your drawings.",
  },
  {
    title: "Rapid Prototyping",
    body: "Fast iteration from CAD model to first article so you can validate designs sooner.",
  },
  {
    title: "Production Runs",
    body: "Scalable manufacturing programs that hold cost and quality steady at volume.",
  },
];

const STATS = [
  { value: "8+", label: "Metro areas served across the Midwest" },
  { value: "100%", label: "In-process inspection on production runs" },
  { value: "4", label: "Core industries: automotive, aerospace, medical, industrial" },
];

const FAQS = [
  {
    q: "Which regions does Northwell Precision Manufacturing serve?",
    a: "We deliver precision machining and fabrication programs across Columbus, Cleveland, Cincinnati, Dayton, Indianapolis, Detroit, Pittsburgh, and Chicago, with shipping available throughout the United States.",
  },
  {
    q: "Can you work from our existing CAD files and drawings?",
    a: "Yes. Send your CAD models or engineering drawings and our engineering team will review manufacturability, quote the program, and produce a first article for your approval.",
  },
  {
    q: "Do you support both prototypes and full production runs?",
    a: "We do. Rapid prototyping, short runs, and scalable production programs are all handled in-house with the same quality control standards.",
  },
];

export default function WlrTemplatesServiceAreasOverview() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a]">
      {/* Hero band with left sidebar nav */}
      <section className="w-full bg-[#0f172a]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 md:grid-cols-[220px_1fr] md:px-6">
          <nav aria-label="Section navigation" className="order-2 md:order-1">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="order-1 md:order-2">
            <Badge className="mb-4 inline-flex bg-[#1d4ed8] text-white">
              Service Areas
            </Badge>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-white md:text-4xl">
              Industrial Manufacturing, Precision Engineering &amp; CNC Machining in Columbus, Ohio, United States
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Northwell Precision Manufacturing delivers custom precision machining, metal
              fabrication, and engineering solutions for industrial businesses across the
              United States, from rapid prototypes to dependable production runs.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af]"
              >
                Request a Manufacturing Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose features grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold md:text-[26px]">
          Why Choose Northwell Precision Manufacturing in Columbus, Ohio
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          Advanced manufacturing technology, engineering expertise, and strict quality
          control combine to reduce your manufacturing costs while holding consistent
          product quality.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <Card key={f.title} className="rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
              <CardHeader>
                <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1d4ed8]/10 text-[#1d4ed8]">
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <CardTitle className="text-base font-semibold text-[#0f172a]">{f.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed text-slate-600">
                  {f.body}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Available local services grid */}
      <section className="border-y border-[#e2e8f0] bg-[#f1f5f9]">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold md:text-[26px]">
            Available Local Services
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <Card key={s.title} className="flex flex-col rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-[#0f172a]">{s.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600">
                    {s.body}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Link
                    href="/contact"
                    className="grid w-full grid-cols-1 place-items-center rounded-md bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af]"
                  >
                    Request a Quote
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Local coverage & response highlights */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold md:text-[26px]">
          Local Coverage &amp; Response Highlights
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STATS.map((s) => (
            <Card key={s.label} className="rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
              <CardContent className="pt-6">
                <p className="font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums text-[#1d4ed8]">
                  {s.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Local FAQ */}
      <section className="border-t border-[#e2e8f0] bg-[#f1f5f9]">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold md:text-[26px]">
            Local FAQ
          </h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border border-[#e2e8f0] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#0f172a]">
                  {f.q}
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#1d4ed8] transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA band */}
      <section className="w-full bg-[#0f172a]">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white md:text-[26px]">
              Request a Manufacturing Quote
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Tell us about your component, drawings, or production goals and our team
              will respond with a clear, dependable quote.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af]"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+16145550142"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              +1 (614) 555-0142
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
