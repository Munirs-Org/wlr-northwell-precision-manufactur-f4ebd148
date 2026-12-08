import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "../../site-config";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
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
  const contact = siteConfig.footer?.contact;
  const serviceAreas = contact?.serviceAreas ?? [];

  return (
    <footer className="w-full border-t border-[#cbd5e1] bg-[#f1f5f9] text-[#0f172a]">
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-12">
          {/* Brand block */}
          <div className="min-w-0 lg:max-w-xs">
            <Link href="/" className="inline-flex items-center">
              <img
                src="/assets/brand/logo.png"
                alt="Northwell Precision Manufacturing"
                loading="eager"
                decoding="sync"
                className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
              />
              <span className="sr-only">Northwell Precision Manufacturing</span>
            </Link>
            <p className="mt-4 max-w-[26rem] text-sm leading-relaxed text-[#0f172a]/70">
              Custom precision machining, metal fabrication, and engineering
              solutions for industrial businesses across the United States.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="min-w-0">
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

          {/* Contact column — far right */}
          <div className="min-w-0">
            <h3 className="text-sm font-semibold tracking-wide text-[#0f172a]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#0f172a]/70">
              {contact?.phone ? (
                <li className="flex min-w-0 items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                    className="whitespace-nowrap transition-colors hover:text-[#1d4ed8]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li className="flex min-w-0 items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="min-w-0 break-all transition-colors hover:text-[#1d4ed8]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.address ? (
                <li className="flex min-w-0 items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                  <span className="min-w-0">{contact.address}</span>
                </li>
              ) : null}
              {contact?.hours ? (
                <li className="min-w-0">{contact.hours}</li>
              ) : null}
              {serviceAreas.length > 0 ? (
                <li className="flex min-w-0 flex-wrap gap-x-1.5 gap-y-1 pt-1">
                  {serviceAreas.map((area, i) => (
                    <span key={area} className="whitespace-nowrap">
                      {area}
                      {i < serviceAreas.length - 1 ? (
                        <span className="text-[#14161a]" aria-hidden="true">
                          {" "}
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#cbd5e1] pt-6">
          <p className="text-xs text-[#0f172a]/60">
            {siteConfig.footer?.legal ??
              "© 2026 Northwell Precision Manufacturing. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
