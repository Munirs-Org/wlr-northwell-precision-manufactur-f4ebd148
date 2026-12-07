import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomeCtaBand() {
  return (
    <section
      id="home-cta"
      aria-labelledby="home-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 place-items-center gap-4 px-6 text-center md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Get Started
        </p>
        <h2
          id="home-cta-heading"
          className="text-3xl font-bold tracking-tight text-white text-balance md:text-5xl"
        >
          Request a Manufacturing Quote
        </h2>
        <p className="mx-auto max-w-xl text-base text-slate-300">
          Send your drawings and specs, and our engineers will respond with
          pricing and lead time.
        </p>
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            asChild
            className="bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-[#1d4ed8]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
          >
            <Link href="/contact">
              Request a Quote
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
    </section>
  );
}
