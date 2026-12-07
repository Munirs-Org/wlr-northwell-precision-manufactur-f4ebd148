import Link from "next/link";
import { ArrowRight, Cog, Ruler, FileText } from "lucide-react";
import { GeneratedImage_a53_home__gallery_1 } from "@/components/generated-assets";
import { GeneratedImage_a53_home__gallery_2 } from "@/components/generated-assets";

const keyPoints = [
  {
    icon: Cog,
    title: "Turnaround and component sourcing per region",
    body: "Regional lead times and sourcing plans tuned to each metro we serve.",
  },
  {
    icon: Ruler,
    title: "Tolerancing and precision fixturing in-house",
    body: "Tight-tolerance work holding and inspection fixtures built at our Columbus facility.",
  },
  {
    icon: FileText,
    title: "Macro-lathe and CAD workstation documentation",
    body: "Full CAD models, drawings, and process documentation with every production run.",
  },
];

export default function ServiceAreasMosaicBand() {
  return (
    <section
      id="service-areas-capabilities"
      aria-labelledby="service-areas-capabilities-heading"
      className="wlr-bg-dots w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Capabilities
          </p>
          <h2
            id="service-areas-capabilities-heading"
            className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Key Capabilities and Regional Comparison
          </h2>
          <p className="mt-4 max-w-prose text-sm md:text-base leading-relaxed text-neutral-300">
            Localized precision machining and rapid logistics in every served
            metro, backed by advanced CNC cells and engineering support at HQ.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Wide left editorial panel */}
          <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-500/40 md:col-span-7">
            <div className="relative h-56 w-full md:h-72">
              <GeneratedImage_a53_home__gallery_1
                alt="CNC machining cell producing precision components on the shop floor"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-white">
                Regional Service Focus
              </h3>
              <p className="mt-3 max-w-prose text-sm md:text-base leading-relaxed text-neutral-300">
                From Columbus and Cleveland to Chicago and Pittsburgh, each
                region gets a dedicated sourcing and logistics plan so
                components arrive on schedule and to spec.
              </p>
              <ul className="mt-6 space-y-4">
                {keyPoints.map(({ icon: Icon, title, body }) => (
                  <li key={title} className="flex gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-600/15 text-blue-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Stacked right panels */}
          <div className="grid grid-cols-1 gap-6 md:col-span-5">
            <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-500/40">
              <div className="relative h-44 w-full">
                <GeneratedImage_a53_home__gallery_2
                  alt="Engineer inspecting a precision-machined part against a drawing"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold tracking-tight text-white">
                  Precision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Tight-tolerance CNC milling and turning with in-process
                  inspection on every critical dimension.
                </p>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-blue-500/40">
              <div className="p-6">
                <h3 className="font-display text-lg font-bold tracking-tight text-white">
                  Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Design-for-manufacture review, rapid prototyping, and reverse
                  engineering support from our engineering team.
                </p>
                <div className="mt-6">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
                  >
                    Explore Capabilities
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
