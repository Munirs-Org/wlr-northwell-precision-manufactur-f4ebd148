import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "../../site-config";

const columns = [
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

  return (
    <footer className="w-full bg-[#f1f5f9] border-t border-[#cbd5e1]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <img
                src="/assets/brand/logo.png"
                alt="Northwell Precision Manufacturing"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">Northwell Precision Manufacturing</span>
            </Link>
            {contact && (
              <ul className="mt-5 space-y-2.5 text-sm text-[#0f172a]">
                {contact.phone && (
                  <li className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-[#1d4ed8]">
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li className="flex items-start gap-2">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <a href={`mailto:${contact.email}`} className="hover:text-[#1d4ed8] break-all">
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.serviceAreas && contact.serviceAreas.length > 0 && (
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <span>{contact.serviceAreas.join(", ")}</span>
                  </li>
                )}
              </ul>
            )}
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h2 className="text-sm font-semibold text-[#0f172a] font-[family-name:var(--font-display)]">
                {col.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[#0f172a]/80 hover:text-[#1d4ed8] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-[#cbd5e1] pt-6">
          <p className="text-xs text-[#0f172a]/70">
            © 2026 Northwell Precision Manufacturing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
