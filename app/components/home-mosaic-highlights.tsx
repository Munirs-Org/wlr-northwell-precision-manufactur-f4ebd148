import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  GeneratedImage_a53_home__gallery_1,
  GeneratedImage_a53_home__gallery_2,
  GeneratedImage_a53_home__gallery_3,
  GeneratedImage_a53_home__gallery_4,
  GeneratedImage_a53_home__gallery_5,
} from "@/components/generated-assets";

export default function HomeMosaicHighlights() {
  return (
    <section className="wlr-bg-editorial-rules w-full bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          On the Floor
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Process and Featured Highlights
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          A look inside the shop: turning, milling, inspection, and assembly
          under one roof.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Large 3:2 feature tile */}
          <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-6">
            <div className="aspect-[3/2] w-full">
              <GeneratedImage_a53_home__gallery_1 className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent pb-5 pl-5 pr-5 pt-16">
              <p className="text-sm font-semibold text-white">
                Turning and milling cells
              </p>
            </div>
          </article>

          {/* Two stacked smaller tiles */}
          <div className="grid grid-cols-1 gap-4 md:col-span-3">
            <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1]">
              <div className="aspect-[3/2] w-full md:aspect-auto md:h-full md:min-h-[180px]">
                <GeneratedImage_a53_home__gallery_2 className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90" />
              </div>
            </article>
            <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1]">
              <div className="aspect-[3/2] w-full md:aspect-auto md:h-full md:min-h-[180px]">
                <GeneratedImage_a53_home__gallery_3 className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90" />
              </div>
            </article>
          </div>

          {/* Tall 3:4 tile */}
          <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-3">
            <div className="aspect-[3/4] w-full md:h-full">
              <GeneratedImage_a53_home__gallery_4 className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90" />
            </div>
          </article>

          {/* Remaining gallery region */}
          <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-12">
            <div className="aspect-[21/9] w-full">
              <GeneratedImage_a53_home__gallery_5 className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent pb-5 pl-5 pr-5 pt-16">
              <p className="text-sm font-semibold text-white">
                Assembly and kitting
              </p>
            </div>
          </article>
        </div>

        <div className="mt-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            See Our Service Areas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
