import Link from "next/link";

const sidebarLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

export default function WlrTemplatesServiceAreasOverview() {
  return (
    <section className="w-full bg-[#0f172a]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:gap-10 md:px-8">
        {/* Sidebar navigation */}
        <nav aria-label="Section navigation" className="md:w-56 md:shrink-0">
          <ul className="flex flex-wrap gap-2 md:flex-col md:gap-1">
            {sidebarLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center rounded-[6px] px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hero banner */}
        <div className="relative isolate flex-1 overflow-hidden rounded-[8px] border border-[#e2e8f0]/20">
          {/* Dark industrial surface with directional edge gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,15,25,0.95) 0%, rgba(10,15,25,0.55) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 wlr-bg-grid opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 80% at 25% 40%, rgba(37,99,235,0.18) 0%, rgba(10,15,25,0) 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col gap-6 px-6 py-12 md:px-10 md:py-16">
            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white md:text-[40px] md:leading-[1.2]">
              Industrial Manufacturing, Precision Engineering &amp; CNC
              Machining in Columbus, Ohio, United States
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
              Northwell Precision Manufacturing delivers custom precision
              machining, metal fabrication, and engineering solutions for
              industrial businesses across the United States, with dependable
              timelines and strict quality control on every production run.
            </p>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[6px] bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
