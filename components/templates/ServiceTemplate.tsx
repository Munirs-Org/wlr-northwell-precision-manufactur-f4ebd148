import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Cog, Gauge, ShieldCheck, ArrowRight, Layers, Ruler, Factory, ChevronRight } from "lucide-react";

export interface ServiceSectionStat {
  value: string;
  label: string;
}

export interface ServiceSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: ServiceSectionStat[];
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

export interface ServiceData {
  title: string;
  slug: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  sections?: ServiceSection[];
  overview?: string[];
  features?: { title: string; description: string }[];
  process?: { steps: { stepNumber: number; title: string; description: string }[] };
  seoMetadata?: {
    metaTitle?: string;
    metaDescription?: string;
    firstH2?: string;
  };
  faqs?: { question: string; answer: string }[];
  relatedLinks?: { label: string; href: string }[];
  availableServices?: { label: string; href: string }[];
  parentService?: { label: string; href: string } | string;
  parentArea?: { label: string; href: string } | string;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
}

function safeImage(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.includes("/api/sites/") || url.includes("localhost")) return undefined;
  return url;
}

function linkHref(item: { label: string; href: string } | string | undefined): { label: string; href: string } | undefined {
  if (!item) return undefined;
  if (typeof item === "string") return { label: item, href: "/services" };
  return item;
}

function synthesizeSections(data: ServiceData): ServiceSection[] {
  const sections: ServiceSection[] = [];
  if (data.overview && data.overview.length > 0) {
    sections.push({ id: "overview", eyebrow: "Capability Brief", heading: `${data.title} at Northwell Precision Manufacturing`, paragraphs: data.overview });
  }
  if (data.features && data.features.length > 0) {
    sections.push({
      id: "capabilities",
      eyebrow: "Capabilities",
      heading: `Core ${data.title} Capabilities`,
      paragraphs: data.features.map((f) => `${f.title}: ${f.description}`),
      bullets: data.features.map((f) => `${f.title} — ${f.description}`),
    });
  }
  if (data.process && Array.isArray(data.process.steps) && data.process.steps.length > 0) {
    sections.push({
      id: "process",
      eyebrow: "Production Workflow",
      heading: `Our ${data.title} Workflow`,
      paragraphs: data.process.steps.map((s) => `Step ${s.stepNumber} — ${s.title}: ${s.description}`),
      table: {
        headers: ["Step", "Stage", "What Happens"],
        rows: data.process.steps.map((s) => [String(s.stepNumber).padStart(2, "0"), s.title, s.description]),
      },
    });
  }
  return sections;
}

const chapterIcons = [Cog, Gauge, Layers, Ruler, ShieldCheck, Factory];

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const hero = data.hero ?? {};
  const headline = hero.headline || data.title;
  const sections: ServiceSection[] =
    data.sections && data.sections.length > 0 ? data.sections : synthesizeSections(data);
  const image = safeImage(data.featuredImageUrl);
  const cta = data.cta;
  const parentService = linkHref(data.parentService);
  const parentArea = linkHref(data.parentArea);

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band — deep ink with drafting grid */}
      <section className="wlr-bg-grid relative bg-[var(--surface-alt)] text-white">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(60% 80% at 30% 20%, rgba(29,78,216,0.28), transparent 70%)" }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-neutral-400 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link href="/services" className="hover:text-white">Services</Link>
            {parentService && (
              <>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                <Link href={parentService.href} className="hover:text-white">{parentService.label}</Link>
              </>
            )}
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-neutral-200">{data.title}</span>
          </nav>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              {data.category && (
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300 mb-4">
                  <Cog className="h-4 w-4" aria-hidden="true" />
                  {data.category}
                </p>
              )}
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">{headline}</h1>
              {hero.subheadline && (
                <p className="mt-5 text-lg text-neutral-200 max-w-2xl leading-relaxed">{hero.subheadline}</p>
              )}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={hero.ctaLink || "/contact"}
                  data-open-quote={data.title}
                  className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  {hero.ctaText || "Request a Quote"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-neutral-600 text-white px-6 py-3 rounded-md font-semibold text-sm hover:bg-neutral-800 transition-colors"
                >
                  Talk to an Engineer
                </Link>
              </div>
              {data.tags && data.tags.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {data.tags.map((tag) => (
                    <li key={tag} className="text-xs bg-neutral-800 text-neutral-200 border border-neutral-700 px-3 py-1 rounded-full">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="lg:col-span-5">
              {image ? (
                <img
                  src={image}
                  alt={`${data.title} precision machining at Northwell Precision Manufacturing`}
                  loading="eager"
                  decoding="sync"
                  className="w-full rounded-lg border border-neutral-700 shadow-2xl object-cover aspect-[4/3]"
                />
              ) : (
                <div className="rounded-lg border border-neutral-700 bg-neutral-900 aspect-[4/3] flex items-center justify-center">
                  <Factory className="h-16 w-16 text-blue-400" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter rail + deep dives */}
      {sections.length > 0 && (
        <section className="wlr-bg-grid max-w-6xl mx-auto w-full px-6 py-16">
          <div className="grid lg:grid-cols-12 gap-10">
            <aside className="lg:col-span-3">
              <nav aria-label="Section index" className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-4">Chapter Index</p>
                <ol className="space-y-3 border-l border-[var(--border)]">
                  {sections.map((s, i) => (
                    <li key={s.id || i} className="pl-4 -ml-px border-l-2 border-transparent">
                      <a href={`#${s.id || `section-${i + 1}`}`} className="group flex items-baseline gap-3 text-sm">
                        <span className="font-mono text-xs text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors">{s.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
            <div className="lg:col-span-9 space-y-16">
              {sections.map((section, i) => {
                const Icon = chapterIcons[i % chapterIcons.length];
                const alt = i % 2 === 1;
                const sectionId = section.id || `section-${i + 1}`;
                return (
                  <article
                    key={sectionId}
                    id={sectionId}
                    className={`scroll-mt-24 rounded-xl border border-[var(--border)] p-8 md:p-10 ${alt ? "bg-[#eef2f7]" : "bg-white"}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-mono text-sm text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                      <Icon className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                      {section.eyebrow && (
                        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)]">{section.eyebrow}</span>
                      )}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">{section.heading}</h2>
                    {section.paragraphs && section.paragraphs.length > 0 && (
                      <div className="mt-5 space-y-4">
                        {section.paragraphs.map((p, pi) => (
                          <p key={pi} className="text-[var(--muted-foreground)] leading-relaxed">{p}</p>
                        ))}
                      </div>
                    )}
                    {section.stats && section.stats.length > 0 && (
                      <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {section.stats.map((stat, si) => (
                          <div key={si} className="rounded-lg border border-[var(--border)] bg-white p-4">
                            <dt className="text-2xl font-bold text-[var(--primary)]">{stat.value}</dt>
                            <dd className="mt-1 text-xs text-[var(--muted-foreground)]">{stat.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                        {section.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-start gap-3 text-sm text-[var(--muted-foreground)]">
                            <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.table && section.table.rows && section.table.rows.length > 0 && (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full text-sm">
                          {section.table.headers && (
                            <thead className="bg-[var(--surface-alt)] text-white">
                              <tr>
                                {section.table.headers.map((h, hi) => (
                                  <th key={hi} scope="col" className="text-left font-semibold px-4 py-3 whitespace-nowrap">{h}</th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody className="divide-y divide-[var(--border)] bg-white text-[var(--muted-foreground)]">
                            {section.table.rows.map((row, ri) => (
                              <tr key={ri} className="hover:bg-[#eef2f7] transition-colors">
                                {row.map((cell, ci) => (
                                  <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-semibold text-[var(--foreground)]" : ""}`}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Contextual cross-links */}
      {(data.relatedLinks?.length || data.availableServices?.length || parentArea) && (
        <section className="max-w-6xl mx-auto w-full px-6 pb-16">
          <div className="grid md:grid-cols-2 gap-8">
            {data.availableServices && data.availableServices.length > 0 && (
              <div className="rounded-xl border border-[var(--border)] bg-white p-8">
                <h2 className="text-xl font-bold text-[var(--foreground)]">Available Services</h2>
                <ul className="mt-4 space-y-2">
                  {data.availableServices.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex items-center gap-2 text-sm text-[var(--primary)] hover:underline">
                        {l.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(data.relatedLinks?.length || parentArea) ? (
              <div className="rounded-xl border border-[var(--border)] bg-white p-8">
                <h2 className="text-xl font-bold text-[var(--foreground)]">Related Resources</h2>
                {parentArea && (
                  <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                    Serving this capability across{" "}
                    <Link href={parentArea.href} className="text-[var(--primary)] hover:underline">{parentArea.label}</Link>.
                  </p>
                )}
                {data.relatedLinks && data.relatedLinks.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {data.relatedLinks.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="inline-flex items-center gap-2 text-sm text-[var(--primary)] hover:underline">
                          {l.label}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* FAQ */}
      {data.faqs && data.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto w-full px-6 pb-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">Frequently Asked Questions</h2>
          <div className="mt-6 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
            {data.faqs.map((faq, i) => (
              <details key={i} className="group px-6 py-4">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-[var(--foreground)] list-none">
                  {faq.question}
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related services feed */}
      <section className="max-w-6xl mx-auto w-full px-6 pb-16">
        <div className="rounded-xl border border-[var(--border)] bg-white p-8">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Related Services</h2>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">Explore adjacent precision manufacturing capabilities from Northwell.</p>
          <div className="mt-6">
            <DynamicPostFeed postTypeSlug="services" contextual={{ currentSlug: data.slug, tags: data.tags ?? [] }} limit={3} />
          </div>
        </div>
      </section>

      {/* Closing conversion band */}
      <section className="wlr-bg-grid relative bg-[var(--surface-alt)] text-white mt-auto">
        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{cta?.headline || `Ready to Start Your ${data.title} Project?`}</h2>
          <p className="mt-4 text-neutral-200 max-w-2xl mx-auto leading-relaxed">
            {cta?.description || "Send us your drawings or specifications and receive a detailed quote with lead time from our engineering team within one business day."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={cta?.buttonLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-8 py-3.5 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              {cta?.buttonText || "Request a Quote"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-neutral-600 text-white px-8 py-3.5 rounded-md font-semibold text-sm hover:bg-neutral-800 transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
