import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ArrowRight, Cog, Gauge, ShieldCheck, Layers, Ruler, Factory } from "lucide-react";

export interface ServiceSectionStat {
  value: string;
  label: string;
}

export interface ServiceSectionTable {
  headers?: string[];
  rows?: string[][];
}

export interface ServiceSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: ServiceSectionStat[];
  table?: ServiceSectionTable;
  layoutHint?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceLink {
  label?: string;
  title?: string;
  href?: string;
  slug?: string;
}

export interface ServiceData {
  title?: string;
  slug?: string;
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
  features?: { title?: string; description?: string }[];
  process?: { steps?: { stepNumber?: number; title?: string; description?: string }[] };
  faqs?: ServiceFaq[];
  seoMetadata?: {
    metaTitle?: string;
    metaDescription?: string;
    firstH2?: string;
  };
  relatedLinks?: ServiceLink[];
  availableServices?: ServiceLink[];
  parentService?: ServiceLink;
  parentArea?: ServiceLink;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  content?: Record<string, unknown>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

function linkHref(item: ServiceLink): string | null {
  if (item.href && typeof item.href === "string") return item.href;
  if (item.slug && typeof item.slug === "string") return `/services/${item.slug}`;
  return null;
}

function linkLabel(item: ServiceLink): string {
  return item.title ?? item.label ?? "Learn more";
}

const featureIcons = [Cog, Gauge, ShieldCheck, Layers, Ruler, Factory];

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const content = ((data as unknown as { content?: Record<string, unknown> }).content || {}) as Record<string, unknown>;

  const hero = (data.hero ?? (content.hero as ServiceData["hero"]) ?? {}) as NonNullable<ServiceData["hero"]>;
  const rawSections = Array.isArray(data.sections) && data.sections.length > 0
    ? data.sections
    : (Array.isArray(content.sections) ? (content.sections as ServiceSection[]) : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? (content.overview as string[]) : []);
  const rawFeatures = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? (content.features as ServiceData["features"]) : []);
  const rawProcess = (data.process ?? (content.process as ServiceData["process"]) ?? {}) as NonNullable<ServiceData["process"]>;
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? (content.faqs as ServiceFaq[]) : []);
  const cta = (data.cta ?? (content.cta as ServiceData["cta"]) ?? {}) as NonNullable<ServiceData["cta"]>;

  const tags = Array.isArray(data.tags) ? data.tags : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentService = data.parentService ?? null;
  const parentArea = data.parentArea ?? null;

  // Backward-compatible synthesis from overview + features + process steps
  let sections: ServiceSection[] = rawSections;
  if (sections.length === 0) {
    const synthesized: ServiceSection[] = [];
    if (overview.length > 0) {
      synthesized.push({ id: "overview", eyebrow: "Overview", heading: "Engineering Capability Overview", paragraphs: overview });
    }
    if (Array.isArray(rawFeatures) && rawFeatures.length > 0) {
      synthesized.push({
        id: "capabilities",
        eyebrow: "Capabilities",
        heading: "Core Capabilities",
        bullets: rawFeatures.map((f) => `${f.title ?? ""}${f.title && f.description ? " — " : ""}${f.description ?? ""}`),
      });
    }
    const steps = Array.isArray(rawProcess?.steps) ? rawProcess.steps : [];
    if (steps.length > 0) {
      synthesized.push({
        id: "process",
        eyebrow: "Process",
        heading: "Our Production Workflow",
        bullets: steps.map((s) => `${s.stepNumber ?? ""}. ${s.title ?? ""}${s.title && s.description ? " — " : ""}${s.description ?? ""}`),
      });
    }
    sections = synthesized;
  }

  const heroHeadline = hero.headline ?? data.title ?? "Precision Manufacturing Services";
  const heroSub = hero.subheadline ?? "";
  const heroCtaText = hero.ctaText ?? "Request a Quote";
  const heroCtaLink = hero.ctaLink ?? "/contact";
  const featuredImage = safeImage(data.featuredImageUrl);
  const ctaHeadline = cta.headline ?? "Start Your Precision Manufacturing Project";
  const ctaDescription = cta.description ?? "Send us your drawings or specifications and our engineering team will respond with a detailed quote and production timeline.";
  const ctaButtonText = cta.buttonText ?? "Request a Quote";
  const ctaButtonLink = cta.buttonLink ?? "/contact";

  const contextualLinks: ServiceLink[] = [...relatedLinks, ...availableServices];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band — deep ink with drafting grid */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 30% 20%, rgba(29,78,216,0.25), transparent 70%)" }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {data.category ? (
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300 border border-blue-400/30 rounded-full px-4 py-1.5">
                <Factory className="w-3.5 h-3.5" aria-hidden="true" />
                {data.category}
              </span>
            ) : null}
            {parentService ? (
              <Link href={linkHref(parentService) ?? "/services"} className="text-xs font-medium text-neutral-300 hover:text-white transition-colors">
                Part of: {linkLabel(parentService)}
              </Link>
            ) : null}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-tight">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mt-6 text-lg md:text-xl text-neutral-200 max-w-3xl leading-relaxed">
              {heroSub}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={heroCtaLink}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              {heroCtaText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 border border-neutral-500 text-white font-semibold px-6 py-3 rounded-md hover:bg-white/10 transition-colors"
            >
              Quick Inquiry
            </Link>
          </div>
          {featuredImage ? (
            <div className="mt-12 rounded-lg overflow-hidden border border-white/10">
              <img
                src={featuredImage}
                alt={`${heroHeadline} — Northwell Precision Manufacturing`}
                loading="eager"
                decoding="sync"
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* Chapter rail + deep-dive sections */}
      <section className="max-w-6xl mx-auto w-full px-6 py-16 md:py-20">
        {sections.length > 0 ? (
          <nav aria-label="Section index" className="mb-12">
            <ol className="flex flex-wrap gap-x-8 gap-y-3">
              {sections.map((section, i) => {
                const anchor = section.id ?? `section-${i + 1}`;
                return (
                  <li key={anchor}>
                    <a href={`#${anchor}`} className="group inline-flex items-baseline gap-2 text-sm">
                      <span className="font-mono text-blue-700 font-semibold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors">
                        {section.heading}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div className="space-y-16">
          {sections.map((section, i) => {
            const anchor = section.id ?? `section-${i + 1}`;
            const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets = Array.isArray(section.bullets) ? section.bullets : [];
            const stats = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders = section.table?.headers ?? [];
            const tableRows = section.table?.rows ?? [];
            const hasTable = tableHeaders.length > 0 || tableRows.length > 0;
            const darkTint = i % 2 === 1;

            return (
              <article
                key={anchor}
                id={anchor}
                className={`scroll-mt-24 rounded-xl border p-6 md:p-10 ${
                  darkTint
                    ? "bg-[#0f172a] border-[#0f172a] text-white"
                    : "bg-white border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10">
                  <div className="hidden md:flex flex-col items-center">
                    <span
                      className={`font-mono text-3xl font-bold ${darkTint ? "text-blue-400" : "text-blue-700"}`}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`mt-2 w-px flex-1 ${darkTint ? "bg-white/20" : "bg-[var(--border)]"}`} aria-hidden="true" />
                  </div>
                  <div>
                    {section.eyebrow ? (
                      <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${darkTint ? "text-blue-300" : "text-blue-700"}`}>
                        {section.eyebrow}
                      </p>
                    ) : null}
                    <h2 className={`text-2xl md:text-3xl font-bold tracking-tight ${darkTint ? "text-white" : "text-[var(--foreground)]"}`}>
                      {section.heading}
                    </h2>
                    {paragraphs.length > 0 ? (
                      <div className={`mt-4 space-y-4 leading-relaxed ${darkTint ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                        {paragraphs.map((p, pi) => (
                          <p key={pi}>{p}</p>
                        ))}
                      </div>
                    ) : null}
                    {bullets.length > 0 ? (
                      <ul className={`mt-6 space-y-3 ${darkTint ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}>
                        {bullets.map((b, bi) => (
                          <li key={bi} className="flex gap-3">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${darkTint ? "bg-blue-400" : "bg-[var(--primary)]"}`} aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {stats.length > 0 ? (
                      <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat, si) => (
                          <div
                            key={si}
                            className={`rounded-lg p-4 border ${darkTint ? "bg-white/5 border-white/10" : "bg-[var(--background)] border-[var(--border)]"}`}
                          >
                            <dt className={`text-xs font-medium uppercase tracking-wide ${darkTint ? "text-neutral-300" : "text-[var(--muted-foreground)]"}`}>
                              {stat.label}
                            </dt>
                            <dd className={`mt-1 text-2xl font-bold font-mono ${darkTint ? "text-blue-300" : "text-[var(--primary)]"}`}>
                              {stat.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    {hasTable ? (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full text-sm min-w-[480px]">
                          {tableHeaders.length > 0 ? (
                            <thead>
                              <tr className={darkTint ? "bg-white/10" : "bg-[var(--background)]"}>
                                {tableHeaders.map((h, hi) => (
                                  <th
                                    key={hi}
                                    scope="col"
                                    className={`text-left font-semibold px-4 py-3 ${darkTint ? "text-white" : "text-[var(--foreground)]"}`}
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          ) : null}
                          <tbody>
                            {tableRows.map((row, ri) => (
                              <tr
                                key={ri}
                                className={`border-t ${darkTint ? "border-white/10" : "border-[var(--border)]"} ${ri % 2 === 1 && !darkTint ? "bg-[var(--background)]/60" : ""}`}
                              >
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-4 py-3 ${darkTint ? "text-neutral-200" : "text-[var(--muted-foreground)]"}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contextual cross-links */}
      {contextualLinks.length > 0 || parentArea ? (
        <section className="border-t border-[var(--border)] bg-white">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <h2 className="text-xl font-bold text-[var(--foreground)]">Explore Related Resources</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {parentArea ? (
                <Link
                  href={linkHref(parentArea) ?? "/services"}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                  <Gauge className="w-4 h-4 text-[var(--primary)]" aria-hidden="true" />
                  {linkLabel(parentArea)}
                </Link>
              ) : null}
              {contextualLinks.map((item, i) => {
                const href = linkHref(item);
                if (!href) return null;
                return (
                  <Link
                    key={i}
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[var(--primary)]" aria-hidden="true" />
                    {linkLabel(item)}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related services feed */}
      <section className="border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">Related Services</h2>
          <p className="mt-2 text-[var(--muted-foreground)] max-w-2xl">
            Complementary precision manufacturing capabilities from Northwell.
          </p>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="services" contextual={{ currentSlug: data.slug, tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section className="border-t border-[var(--border)] bg-white">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
              {faqs.map((faq, i) => (
                <details key={i} className="group px-6 py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-[var(--foreground)] list-none">
                    {faq.question}
                    <span className="text-[var(--primary)] font-mono text-lg group-open:rotate-45 transition-transform" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing conversion band */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 60% at 70% 80%, rgba(29,78,216,0.3), transparent 70%)" }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white max-w-3xl mx-auto">
            {ctaHeadline}
          </h2>
          <p className="mt-4 text-neutral-200 max-w-2xl mx-auto leading-relaxed">
            {ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaButtonLink}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-white font-semibold px-8 py-3.5 rounded-md hover:bg-blue-700 transition-colors"
            >
              {ctaButtonText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-neutral-500 text-white font-semibold px-8 py-3.5 rounded-md hover:bg-white/10 transition-colors"
            >
              Speak With an Engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
