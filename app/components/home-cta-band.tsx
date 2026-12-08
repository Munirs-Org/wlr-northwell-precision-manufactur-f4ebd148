import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomeCtaBand() {
  return (
    <section
      id="request-a-quote"
      className="wlr-bg-studio-glow relative w-full bg-[var(--neutral-dark)] py-20 md:py-28"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 place-items-center gap-6 px-6 text-center md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Get Started
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-white text-balance md:text-5xl">
          Request a Manufacturing Quote
        </h2>
        <p className="max-w-xl text-base text-slate-300">
          Send your drawings and specs, and our engineers will respond with
          pricing and lead time.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="rounded-[8px] text-white">
            <Link href="/contact">
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-[8px] border-slate-600 bg-transparent text-white hover:bg-white/10 hover:text-white"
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
