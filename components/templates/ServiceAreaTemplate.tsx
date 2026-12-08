import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { MapPin, Cog, Ruler, ShieldCheck, ArrowRight, Phone, Factory, Layers, CheckCircle2 } from "lucide-react";

export interface ServiceAreaData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string; title?: string }>;
  parentService?: { title?: string; href?: string } | string;
  parentArea?: { title?: string; href?: string } | string;
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  sections?: Array<{
    id?: string;
    eyebrow?: string;
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    stats?: Array<{ value: string; label: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number | string; title?: string; description?: string }> };
  faqs?: Array<{ question: string; answer: string }>;
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  content?: Record<string, any>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

function linkList(items?: Array<{ label?: string; href?: string; title?: string }>): Array<{ label: string; href: string }> {
  if (!Array.isArray(items)) return [];
  return items
    .filter((i): i is { label?: string; href?: string; title?: string } => Boolean(i))
    .map((i) => ({ label: i.label ?? i.title ?? "", href: i.href ?? "#" }))
    .filter((i) => i.label && i.href);
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections =
    Array.isArray(data.sections) && data.sections.length > 0
      ? data.sections
      : Array.isArray(content.sections)
      ? content.sections
      : [];
  const overview = Array.isArray(data.overview) ? data.overview : Array.isArray(content.overview) ? content.overview : [];
  const features = Array.isArray(data.features) ? data.features : Array.isArray(content.features) ? content.features : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : Array.isArray(content.faqs) ? content.faqs : [];
  const cta = data.cta ?? content.cta ?? {};

  const processSteps = Array.isArray((data.process ?? content.process)?.steps) ? (data.process ?? content.process).steps : [];

  const resolvedSections: NonNullable<ServiceAreaData["sections"]> =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [
                {
                  id: "overview",
                  eyebrow: "Overview",
                  heading: `Precision Machining Capability in ${data.title ?? "Your Region"}`,
                  paragraphs: overview,
                },
              ]
            : []),
          ...(features.length > 0
            ? [
                {
                  id: "capabilities",
                  eyebrow: "Capabilities",
                  heading: "Core Manufacturing Capabilities",
                  paragraphs: [],
                  bullets: features.map((f) => `${f.title ?? ""}${f.title && f.description ? " — " : ""}${f.description ?? ""}`),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  id: "process",
                  eyebrow: "Workflow",
                  heading: "From CAD Model to Finished Component",
                  paragraphs: [],
                  bullets: processSteps.map(
                    (s: { stepNumber?: number | string; title?: string; description?: string }) =>
                      `${s.stepNumber ? `${s.stepNumber}. ` : ""}${s.title ?? ""}${s.title && s.description ? " — " : ""}${s.description ?? ""}`
                  ),
                },
              ]
            : []),
        ];

  const heroHeadline = hero.headline ?? data.title ?? "Precision Manufacturing Services";
  const heroSub = hero.subheadline ?? "";
  const heroCtaText = hero.ctaText ?? "Request a Quote";
  const heroCtaLink = hero.ctaLink ?? "/contact";
  const featuredImage = safeImage(data.featuredImageUrl);
  const relatedLinks = linkList(data.relatedLinks as Array<{ label?: string; href?: string }>);
  const availableServices = linkList(data.availableServices as Array<{ label?: string; href?: string; title?: string }>);
  const parentService = typeof data.parentService === "string" ? { title: data.parentService, href: "#" } : data.parentService;
  const parentArea = typeof data.parentArea === "string" ? { title: data.parentArea, href: "#" } : data.parentArea;
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const ctaHeadline = cta.headline ?? "Start Your Precision Machining Project";
  const ctaDescription = cta.description ?? "";
  const ctaButtonText = cta.buttonText ?? "Request a Quote";
  const ctaButtonLink = cta.buttonLink ?? "/contact";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(60% 50% at 30% 20%, rgba(29,78,216,0.25), transparent 70%)" }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24 grid gap-10 md:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-blue-300 mb-4">
              <Factory className="w-4 h-4" aria-hidden="true" />
              {data.category ?? "Service Area"}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white">{heroHeadline}</h1>
            {heroSub ? <p className="mt-5 text-base md:text-lg text-neutral-200 max-w-2xl">{heroSub}</p> : null}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={heroCtaLink || "/contact"}
                data-open-quote={data.title}
                className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 rounded font-semibold hover:bg-blue-700 transition-colors"
              >
                {heroCtaText}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded font-semibold hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Talk to an Engineer
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            {featuredImage ? (
              <img
                src={featuredImage}
                alt={`Precision CNC machining operations for ${data.title ?? "Northwell Precision Manufacturing"}`}
                loading="eager"
                decoding="sync"
                className="w-full h-72 object-cover rounded-lg border border-white/10 shadow-2xl"
              />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Cog, label: "CNC Milling & Turning" },
                  { icon: Ruler, label: "Tight-Tolerance Work" },
                  { icon: Layers, label: "Rapid Prototyping" },
                  { icon: ShieldCheck, label: "ISO-Level QC" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/5 border border-white/10 rounded-lg p-5">
                    <item.icon className="w-6 h-6 text-blue-400 mb-3" aria-hidden="true" />
                    <p className="text-sm font-medium text-white">{item.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contextual breadcrumb links */}
      {(parentService?.title || parentArea?.title) && (
        <div className="border-b border-[var(--border)] bg-white">
          <div className="max-w-6xl mx-auto px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--muted-foreground)]">
            {parentService?.title && (
              <Link href={parentService.href ?? "#"} className="hover:text-[var(--primary)]">
                {parentService.title}
              </Link>
            )}
            {parentArea?.title && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <Link href={parentArea.href ?? "#"} className="hover:text-[var(--primary)]">
                  {parentArea.title}
                </Link>
              </span>
            )}
          </div>
        </div>
      )}

      {/* Numbered chapter rail sections */}
      <section className="wlr-bg-grid flex-1">
        <div className="max-w-6xl mx-auto px-6 py-16 space-y-0">
          {resolvedSections.map((section, idx) => {
            const heading = section.heading ?? "";
            const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets = Array.isArray(section.bullets) ? section.bullets : [];
            const stats = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders = section.table?.headers ?? [];
            const tableRows = section.table?.rows ?? [];
            const hasTable = tableHeaders.length > 0 && tableRows.length > 0;
            const dark = idx % 2 === 1;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={section.id ?? `section-${idx}`}
                id={section.id}
                className={`${dark ? "bg-[#0f172a] text-white" : "bg-white text-[var(--foreground)]"} rounded-xl border ${
                  dark ? "border-white/10" : "border-[var(--border)]"
                } p-8 md:p-12 mb-8 shadow-sm`}
              >
                <div className="grid gap-10 md:grid-cols-[auto_1fr]">
                  <div className="hidden md:flex flex-col items-start">
                    <span className={`text-5xl font-bold tabular-nums ${dark ? "text-blue-400" : "text-blue-200"}`}>{num}</span>
                    <span className={`mt-2 w-px flex-1 ${dark ? "bg-white/10" : "bg-[var(--border)]"}`} aria-hidden="true" />
                  </div>
                  <div>
                    {section.eyebrow ? (
                      <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${dark ? "text-blue-300" : "text-[var(--primary)]"}`}>
                        {section.eyebrow}
                      </p>
                    ) : null}
                    <h2 className={`text-2xl md:text-3xl font-bold mb-6 ${dark ? "text-white" : "text-[var(--foreground)]"}`}>{heading}</h2>

                    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                      <div className="space-y-4">
                        {paragraphs.map((p, pi) => (
                          <p key={pi} className={`leading-relaxed ${dark ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                            {p}
                          </p>
                        ))}
                        {bullets.length > 0 && (
                          <ul className="mt-4 space-y-3">
                            {bullets.map((b, bi) => (
                              <li key={bi} className={`flex gap-3 ${dark ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                                <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${dark ? "text-blue-400" : "text-[var(--primary)]"}`} aria-hidden="true" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {(stats.length > 0 || hasTable) && (
                        <div className="space-y-6">
                          {stats.length > 0 && (
                            <div className="grid grid-cols-2 gap-3">
                              {stats.map((s, si) => (
                                <div
                                  key={si}
                                  className={`rounded-lg p-4 border ${dark ? "bg-white/5 border-white/10" : "bg-[var(--background)] border-[var(--border)]"}`}
                                >
                                  <p className={`text-2xl font-bold tabular-nums ${dark ? "text-blue-300" : "text-[var(--primary)]"}`}>{s.value}</p>
                                  <p className={`text-xs mt-1 ${dark ? "text-neutral-300" : "text-[var(--muted-foreground)]"}`}>{s.label}</p>
                                </div>
                              ))}
                            </div>
                          )}
                          {hasTable && (
                            <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                              <table className="w-full text-sm">
                                <thead className={dark ? "bg-white/10" : "bg-[var(--background)]"}>
                                  <tr>
                                    {tableHeaders.map((h, hi) => (
                                      <th
                                        key={hi}
                                        scope="col"
                                        className={`text-left px-4 py-3 font-semibold whitespace-nowrap ${dark ? "text-white" : "text-[var(--foreground)]"}`}
                                      >
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {tableRows.map((row, ri) => (
                                    <tr key={ri} className={`border-t ${dark ? "border-white/10" : "border-[var(--border)]"}`}>
                                      {row.map((cell, ci) => (
                                        <td key={ci} className={`px-4 py-3 ${dark ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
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
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contextual cross-links */}
      {(relatedLinks.length > 0 || availableServices.length > 0) && (
        <section className="border-t border-[var(--border)] bg-white">
          <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-2">
            {availableServices.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[var(--foreground)] mb-4">Services in This Region</h2>
                <ul className="space-y-2">
                  {availableServices.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {relatedLinks.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[var(--foreground)] mb-4">Nearby Coverage</h2>
                <ul className="space-y-2">
                  {relatedLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related service areas feed */}
      <section className="border-t border-[var(--border)] bg-[var(--background)]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">Related Service Areas</h2>
          <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: data.slug, tags }} limit={3} />
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="border-t border-[var(--border)] bg-white">
          <div className="max-w-4xl mx-auto px-6 py-14">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-8">Frequently Asked Questions</h2>
            <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-lg overflow-hidden">
              {faqs.map((faq, i) => (
                <details key={i} className="group bg-white">
                  <summary className="flex items-center justify-between cursor-pointer px-6 py-4 font-medium text-[var(--foreground)] hover:bg-[var(--background)]">
                    <span>{faq.question}</span>
                    <span className="text-[var(--primary)] group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA band */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(50% 60% at 70% 30%, rgba(29,78,216,0.3), transparent 70%)" }} aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white">{ctaHeadline}</h2>
          {ctaDescription ? <p className="mt-4 text-neutral-200 max-w-2xl mx-auto">{ctaDescription}</p> : null}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaButtonLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-8 py-3 rounded font-semibold hover:bg-blue-700 transition-colors"
            >
              {ctaButtonText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-3 rounded font-semibold hover:bg-white/10 transition-colors"
            >
              Speak With Our Team
            </Link>
          </div>
          {tags.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {tags.map((t) => (
                <span key={t} className="text-xs text-neutral-300 border border-white/20 rounded-full px-3 py-1">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
