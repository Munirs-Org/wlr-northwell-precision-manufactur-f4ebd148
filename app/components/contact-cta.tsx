"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export default function ContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="text-center md:col-span-8 md:col-start-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              Next step
            </p>
            <h2
              id="contact-cta-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl"
            >
              Request a Manufacturing Quote
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-300">
              Send your drawings and quantities. Our quoting engineers respond
              within one business day.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-[#1d4ed8]/90 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border border-slate-600 bg-transparent text-white hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                <a href="tel:+16145550142">
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                  Call +1 (614) 555-0142
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
