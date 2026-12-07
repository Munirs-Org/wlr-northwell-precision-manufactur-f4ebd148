"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const siteName = siteConfig?.header?.siteName ?? "Northwell Precision Manufacturing";
  const logoSrc = siteConfig?.header?.logoImageSrc ?? "/assets/brand/logo.png";

  return (
    <header
      className="sticky top-0 z-50 isolate border-b border-[var(--color-border,#cbd5e1)] bg-[var(--color-background,#f8fafc)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-background,#f8fafc)]/85 [transform:translateZ(0)]"
      style={{ fontFamily: "var(--font-body, Inter, sans-serif)" }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand lockup */}
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#1d4ed8)] focus-visible:ring-offset-2 rounded-md"
          aria-label={siteName}
        >
          <img
            src={logoSrc}
            alt={`${siteName} logo`}
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        {/* Centered nav */}
        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center gap-x-5 gap-y-1.5 md:flex md:flex-wrap"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-md px-2 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#1d4ed8)] focus-visible:ring-offset-2 ${
                  active
                    ? "text-[var(--color-primary,#1d4ed8)]"
                    : "text-[var(--color-neutral-dark,#0f172a)] hover:text-[var(--color-primary,#1d4ed8)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[var(--color-primary,#1d4ed8)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a46c4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#1d4ed8)] focus-visible:ring-offset-2 sm:inline-flex"
          >
            Request a Manufacturing Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border,#cbd5e1)] text-[var(--color-neutral-dark,#0f172a)] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#1d4ed8)]"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-t border-[var(--color-border,#cbd5e1)] bg-[var(--color-background,#f8fafc)] transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-4">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-[var(--color-surface,#f1f5f9)] text-[var(--color-primary,#1d4ed8)]"
                    : "text-[var(--color-neutral-dark,#0f172a)] hover:bg-[var(--color-surface,#f1f5f9)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg bg-[var(--color-primary,#1d4ed8)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a Manufacturing Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
