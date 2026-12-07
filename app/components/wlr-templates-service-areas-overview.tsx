import Link from "next/link";

const sidebarLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function WlrTemplatesServiceAreasOverview() {
  return (
    <section
      id="service-areas-overview"
      className="w-full scroll-mt-24 bg-[#f8fafc] py-12 md:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-[220px_1fr] md:px-6">
        {/* Sidebar navigation */}
        <nav aria-label="Section navigation" className="md:pt-2">
          <ul className="flex flex-row flex-wrap gap-2 md:flex-col md:gap-1">
            {sidebarLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[#0f172a] transition-colors hover:bg-[#e2e8f0] hover:text-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hero banner */}
        <div className="relative isolate overflow-hidden rounded-lg bg-[#0f172a]">
          {/* Directional edge gradient over deep ink, fading toward the right */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,15,25,0.92) 0%, rgba(10,15,25,0.55) 55%, rgba(10,15,25,0.15) 100%)",
            }}
          />
          {/* Faint drafting grid texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="relative z-10 flex min-h-[280px] flex-col justify-center gap-6 px-6 py-12 md:min-h-[320px] md:px-10">
            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
              Industrial Manufacturing, Precision Engineering &amp; CNC
              Machining in Columbus, Ohio, United States
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
              Northwell Precision Manufacturing delivers custom precision
              machining, metal fabrication, and engineering solutions for
              industrial businesses across Columbus and the surrounding region.
            </p>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request a Manufacturing Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
