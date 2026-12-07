import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { siteConfig } from "../../site-config";

const servicesLinks = [
  { label: "All Services", href: "/services" },
];

const serviceAreaLinks = [
  { label: "All Service Areas", href: "/service-areas" },
  { label: "Columbus", href: "/contact?area=columbus" },
  { label: "Cleveland", href: "/contact?area=cleveland" },
  { label: "Cincinnati", href: "/contact?area=cincinnati" },
  { label: "Dayton", href: "/contact?area=dayton" },
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact;
  const logoSrc = siteConfig.footer?.logoImageSrc || "/assets/brand/logo.png";
  const siteName = siteConfig.footer?.siteName || "Northwell Precision Manufacturing";

  return (
    <footer className="w-full bg-[#f1f5f9] border-t border-[#cbd5e1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <img
                src={logoSrc}
                alt={siteName}
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">{siteName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#0f172a]/70">
              Custom precision machining, metal fabrication, and engineering
              solutions for industrial businesses across the United States.
            </p>
            {contact && (
              <div className="mt-6 space-y-3 text-sm text-[#0f172a]/80">
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 hover:text-[#1d4ed8] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                    {contact.phone}
                  </a>
                )}
                {contact.serviceAreas && contact.serviceAreas.length > 0 && (
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <span>Serving {contact.serviceAreas.join(", ")}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Services */}
          <nav aria-label="Footer services" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[#0f172a]">Services</h2>
            <ul className="mt-4 space-y-3">
              {servicesLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#0f172a]/70 hover:text-[#1d4ed8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Service Areas */}
          <nav aria-label="Footer service areas" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[#0f172a]">Service Areas</h2>
            <ul className="mt-4 space-y-3">
              {serviceAreaLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#0f172a]/70 hover:text-[#1d4ed8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Footer company" className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#0f172a]">Company</h2>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#0f172a]/70 hover:text-[#1d4ed8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-[#cbd5e1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-xs text-[#0f172a]/60">
            © 2026 {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
