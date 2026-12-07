import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { MapPin, Cog, Ruler, ShieldCheck, ArrowRight, ChevronRight } from "lucide-react";

export interface ServiceAreaSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value: string; label: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

export interface ServiceAreaData {
  title: string;
  slug: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  sections?: ServiceAreaSection[];
  overview?: string[];
  features?: Array<{ title: string; description: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title: string; description: string }> };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label: string; href: string }>;
  availableServices?: Array<{ label: string; href: string }>;
  parentService?: { label: string; href: string };
  parentArea?: { label: string; href: string };
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
}

function safeImageSrc(src?: string): string | undefined {
  if (!src) return undefined;
  if (src.includes("/api/sites/") || src.includes("localhost")) return undefined;
  return src;
}

function safeHref(href?: string): string {
  if (!href || !href.startsWith("/")) return "/contact";
  return href;
}

function synthesizeSections(data: ServiceAreaData): ServiceAreaSection[] {
  const sections: ServiceAreaSection[] = [];
  if (data.overview?.length) {
    sections.push({ id: "overview", eyebrow: "Overview", heading: "Precision Manufacturing Capability Overview", paragraphs: data.overview });
  }
  if (data.features?.length) {
    sections.push({
      id: "capabilities",
      eyebrow: "Capabilities",
      heading: "Core Machining & Fabrication Capabilities",
      paragraphs: ["Every capability below is backed by documented process controls, in-process inspection, and engineering review before the first chip is cut."],
      bullets: data.features.map((f) => `${f.title} — ${f.description}`),
    });
  }
  if (data.process?.steps?.length) {
    sections.push({
      id: "process",
      eyebrow: "Workflow",
      heading: "From RFQ to Shipped Parts: Our Production Workflow",
      paragraphs: ["A disciplined, gated workflow keeps tolerances honest and timelines predictable — whether you need five prototype parts or a sustained production run."],
      table: {
        headers: ["Stage", "Step", "What Happens"],
        rows: data.process.steps.map((s) => [String(s.stepNumber ?? ""), s.title, s.description]),
      },
    });
  }
  return sections;
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const heroHeadline = data.hero?.headline || data.title;
  const heroSub = data.hero?.subheadline || data.seoMetadata?.metaDescription || "";
  const ctaText = data.hero?.ctaText || "Request a Quote";
  const ctaLink = safeHref(data.hero?.ctaLink || "/contact");
  const sections: ServiceAreaSection[] =
    data.sections && data.sections.length > 0 ? data.sections : synthesizeSections(data);
  const imageUrl = safeImageSrc(data.featuredImageUrl);
  const closingCta = data.cta;

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px 300px at 30% 20%, rgba(29,78,216,0.25), transparent 70%)" }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24 grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            {data.category && (
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-blue-300 mb-4">
                <Cog className="h-4 w-4" aria-hidden="true" />
                {data.category}
              </p>
            )}
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white">{heroHeadline}</h1>
            {heroSub && <p className="mt-5 text-neutral-200 max-w-2xl text-base md:text-lg">{heroSub}</p>}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={ctaLink}
                data-open-quote={data.title}
                className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
              >
                {ctaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-md font-semibold hover:bg-white/10 transition-colors"
              >
                Send Engineering Drawings
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={`Precision CNC machining work serving ${data.title}`}
                loading="eager"
                decoding="sync"
                className="rounded-lg border border-white/15 shadow-2xl object-cover w-full h-72"
              />
            ) : (
              <div className="rounded-lg border border-white/15 bg-white/5 p-8 space-y-4">
                {[
                  { icon: Ruler, label: "Tight-tolerance CNC milling & turning" },
                  { icon: ShieldCheck, label: "ISO-aligned quality control" },
                  { icon: MapPin, label: "Serving industrial clients nationwide" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-neutral-200">
                    <item.icon className="h-5 w-5 text-blue-400" aria-hidden="true" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contextual breadcrumb links */}
      {(data.parentService || data.parentArea) && (
        <nav aria-label="Context" className="max-w-6xl mx-auto w-full px-6 pt-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
            {data.parentService && (
              <li className="flex items-center gap-2">
                <Link href={safeHref(data.parentService.href)} className="hover:text-[var(--primary)] underline-offset-4 hover:underline">
                  {data.parentService.label}
                </Link>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </li>
            )}
            {data.parentArea && (
              <li className="flex items-center gap-2">
                <Link href={safeHref(data.parentArea.href)} className="hover:text-[var(--primary)] underline-offset-4 hover:underline">
                  {data.parentArea.label}
                </Link>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </li>
            )}
            <li aria-current="page" className="text-[var(--foreground)] font-medium">{data.title}</li>
          </ol>
        </nav>
      )}

      {/* Numbered chapter rail + deep dives */}
      <div className="max-w-6xl mx-auto w-full px-6 py-12 md:py-16 flex-1">
        {sections.length > 1 && (
          <nav aria-label="Section index" className="mb-12 border-y border-[var(--border)] py-4">
            <ol className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id || i}>
                  <a href={`#${s.id || `section-${i + 1}`}`} className="group inline-flex items-baseline gap-2 hover:text-[var(--primary)]">
                    <span className="font-mono text-xs text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="underline-offset-4 group-hover:underline">{s.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="space-y-16 md:space-y-24">
          {sections.map((section, i) => {
            const anchor = section.id || `section-${i + 1}`;
            const dark = i % 2 === 1;
            return (
              <section
                key={anchor}
                id={anchor}
                className={`scroll-mt-24 rounded-xl border p-6 md:p-10 ${
                  dark
                    ? "bg-[#0f172a] border-[#0f172a] text-white"
                    : "bg-white border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                <div className="grid gap-8 md:grid-cols-[auto_1fr]">
                  <div className={`font-mono text-4xl md:text-5xl font-bold ${dark ? "text-blue-400" : "text-[var(--primary)]/30"}`} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    {section.eyebrow && (
                      <p className={`text-xs uppercase tracking-widest mb-2 ${dark ? "text-blue-300" : "text-[var(--primary)]"}`}>
                        {section.eyebrow}
                      </p>
                    )}
                    <h2 className={`text-2xl md:text-3xl font-bold ${dark ? "text-white" : "text-[var(--foreground)]"}`}>
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((p, pi) => (
                      <p key={pi} className={`mt-4 leading-relaxed ${dark ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                        {p}
                      </p>
                    ))}

                    {section.stats && section.stats.length > 0 && (
                      <dl className={`mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 rounded-lg p-5 ${dark ? "bg-white/5" : "bg-[var(--background)] border border-[var(--border)]"}`}>
                        {section.stats.map((stat, si) => (
                          <div key={si}>
                            <dt className={`text-xs ${dark ? "text-neutral-300" : "text-[var(--muted-foreground)]"}`}>{stat.label}</dt>
                            <dd className={`text-2xl font-bold mt-1 ${dark ? "text-blue-300" : "text-[var(--primary)]"}`}>{stat.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className={`mt-6 space-y-3 ${dark ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                        {section.bullets.map((b, bi) => (
                          <li key={bi} className="flex gap-3">
                            <ShieldCheck className={`h-4 w-4 mt-1 shrink-0 ${dark ? "text-blue-400" : "text-[var(--primary)]"}`} aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.table && (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full text-left text-sm min-w-[480px]">
                          {section.table.headers && (
                            <thead className={dark ? "bg-white/10" : "bg-[var(--background)]"}>
                              <tr>
                                {section.table.headers.map((h, hi) => (
                                  <th key={hi} scope="col" className={`px-4 py-3 font-semibold ${dark ? "text-white" : "text-[var(--foreground)]"}`}>
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody>
                            {section.table.rows.map((row, ri) => (
                              <tr key={ri} className={dark ? "border-t border-white/10" : "border-t border-[var(--border)]"}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className={`px-4 py-3 align-top ${dark ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Contextual cross-links */}
        {(data.relatedLinks?.length || data.availableServices?.length) ? (
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {data.availableServices && data.availableServices.length > 0 && (
              <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                <h2 className="text-lg font-bold text-[var(--foreground)]">Services Available Here</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {data.availableServices.map((s, i) => (
                    <li key={i}>
                      <Link href={safeHref(s.href)} className="text-[var(--primary)] hover:underline underline-offset-4">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {data.relatedLinks && data.relatedLinks.length > 0 && (
              <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                <h2 className="text-lg font-bold text-[var(--foreground)]">Related Pages</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {data.relatedLinks.map((l, i) => (
                    <li key={i}>
                      <Link href={safeHref(l.href)} className="text-[var(--primary)] hover:underline underline-offset-4">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : null}

        {/* FAQ */}
        {data.faqs && data.faqs.length > 0 && (
          <section id="faq" className="mt-16 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)]">Frequently Asked Questions</h2>
            <div className="mt-6 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
              {data.faqs.map((faq, i) => (
                <details key={i} className="group px-6 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-[var(--foreground)] list-none">
                    <span>{faq.question}</span>
                    <span className="text-[var(--primary)] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related service areas feed */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">Related Service Areas</h2>
          <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: data.slug, tags: data.tags ?? [] }} limit={3} />
        </section>
      </div>

      {/* Closing conversion band */}
      <section className="wlr-bg-grid bg-[#0f172a] text-white">
        <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white">
            {closingCta?.headline || `Start Your ${data.category || "Precision Machining"} Project`}
          </h2>
          <p className="mt-4 text-neutral-200 max-w-2xl mx-auto">
            {closingCta?.description ||
              "Send your drawings or specs and receive a detailed quote with lead time, material options, and inspection plan — typically within one business day."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={safeHref(closingCta?.buttonLink || "/contact")}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-8 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
            >
              {closingCta?.buttonText || "Request a Quote"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center border border-white/30 text-white px-8 py-3 rounded-md font-semibold hover:bg-white/10 transition-colors"
            >
              Talk to an Engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
