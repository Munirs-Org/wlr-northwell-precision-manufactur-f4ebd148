import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GeneratedImage_a53_about__content_1 } from "../../components/generated-assets";

export default function AboutEditorialSplit() {
  return (
    <section
      id="about-content"
      aria-labelledby="about-content-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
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
              Today our team pairs advanced CNC technology with hands-on
              engineering judgment, delivering precision parts for automotive,
              aerospace, medical, and industrial machinery programs on
              dependable timelines.
            </p>
            <div className="mt-8">
              <Button asChild className="bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-[#1d4ed8]/90">
                <Link href="/services" className="whitespace-nowrap">
                  Explore Our Services
                </Link>
              </Button>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#cbd5e1] bg-[#f1f5f9]">
              <GeneratedImage_a53_about__content_1 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
