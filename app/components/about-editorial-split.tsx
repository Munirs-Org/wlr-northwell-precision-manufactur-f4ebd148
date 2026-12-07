import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GeneratedImage_a53_about__content_1 } from "../../components/generated-assets";

export default function AboutEditorialSplit() {
  return (
    <section
      id="about-content"
      aria-labelledby="about-content-heading"
      className="bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
              Our Story
            </p>
            <h2
              id="about-content-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
            >
              Built on machining discipline
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-600">
              From a single machining cell to full-service manufacturing
              capabilities, Northwell grew by solving complex component problems
              other shops declined.
            </p>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Today our team pairs advanced CNC technology with strict quality
              control, delivering precision machining, metal fabrication, and
              engineering support for automotive, aerospace, medical, and
              industrial machinery programs across the United States.
            </p>
            <div className="mt-8">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[#cbd5e1] bg-[#f1f5f9]">
              <GeneratedImage_a53_about__content_1 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
