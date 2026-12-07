import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const sidebarLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

export default function WlrTemplatesServiceAreasOverview() {
  return (
    <section
      id="wlr-templates-service-areas-overview"
      className="relative w-full overflow-hidden bg-[#0f172a]"
    >
      {/* Background layer: deep ink with drafting-grid texture and directional edge gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 wlr-bg-grid"
        style={{
          backgroundImage:
            "linear-gradient(rgba(203,213,225,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(203,213,225,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,15,25,0.92) 0%, rgba(10,15,25,0.75) 45%, rgba(10,15,25,0.35) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 30% 40%, rgba(29,78,216,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-16 md:flex-row md:gap-12 md:py-24">
        {/* Sidebar navigation — left column */}
        <nav
          aria-label="Section navigation"
          className="w-full shrink-0 md:w-52"
        >
          <ul className="flex flex-col gap-1 border-l border-[#cbd5e1]/25">
            {sidebarLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block border-l-2 border-transparent py-2 pl-4 text-sm text-[#cbd5e1] transition-colors hover:border-[#1d4ed8] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hero content — right of sidebar, left-aligned text */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#93c5fd]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Columbus, Ohio, United States
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.2] text-white md:text-[2.5rem]">
            Industrial Manufacturing, Precision Engineering &amp; CNC Machining
            in Columbus, Ohio, United States
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#cbd5e1]">
            Northwell Precision Manufacturing delivers custom precision
            machining, metal fabrication, and engineering solutions for
            industrial businesses across the region, with dependable timelines
            and strict quality control on every production run.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request a Manufacturing Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
