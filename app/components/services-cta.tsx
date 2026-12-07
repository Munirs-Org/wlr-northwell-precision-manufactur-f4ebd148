"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesCta() {
  return (
    <section
      id="services-cta"
      aria-labelledby="services-cta-heading"
      className="wlr-bg-studio-glow relative w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Start Your Job
          </p>
          <h2
            id="services-cta-heading"
            className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Request a Manufacturing Quote
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Send your drawings and receive verified pricing within one business
            day.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-[#1d4ed8]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              <Link href="/contact">
                Request a Manufacturing Quote
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border border-slate-600 bg-transparent text-white hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              <a href="tel:+16145550142">
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                Call +1 (614) 555-0142
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
