import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { siteConfig } from "../../site-config";

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Services",
    links: [{ label: "All Services", href: "/services" }],
  },
  {
    title: "Service Areas",
    links: [
      { label: "All Service Areas", href: "/service-areas" },
      { label: "Columbus", href: "/contact?area=columbus" },
      { label: "Cleveland", href: "/contact?area=cleveland" },
      { label: "Cincinnati", href: "/contact?area=cincinnati" },
      { label: "Dayton", href: "/contact?area=dayton" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const serviceAreas = contact?.serviceAreas ?? [];

  return (
    <footer className="w-full bg-[#f1f5f9] text-[#0f172a] border-t border-[#cbd5e1]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="Northwell Precision Manufacturing"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">Northwell Precision Manufacturing</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#0f172a]/70">
              Custom precision machining, metal fabrication, and engineering
              solutions for industrial businesses across the United States.
            </p>
            {contact && (
              <div className="mt-5 space-y-2 text-sm">
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 text-[#0f172a]/80 hover:text-[#1d4ed8]"
                  >
                    <Phone className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                    {contact.phone}
                  </a>
                )}
                {contact.serviceAreas && contact.serviceAreas.length > 0 && (
                  <p className="flex items-start gap-2 text-[#0f172a]/80">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <span>Serving {serviceAreas.join(", ")}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="lg:col-span-2"
            >
              <h3 className="text-sm font-semibold tracking-wide text-[#0f172a]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#0f172a]/70 transition-colors hover:text-[#1d4ed8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-[#cbd5e1]">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <p className="text-xs text-[#0f172a]/60">
            {siteConfig.footer?.legal ??
              "© 2026 Northwell Precision Manufacturing. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
