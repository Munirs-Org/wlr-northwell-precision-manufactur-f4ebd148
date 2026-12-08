import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ArrowRight, Cog, Gauge, ShieldCheck, Layers, Ruler, Factory } from "lucide-react";

export interface ServiceData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string } | null;
  parentArea?: { label?: string; href?: string } | null;
  content?: Record<string, any>;
  [key: string]: any;
}

interface SectionShape {
  id?: string;
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value?: string; label?: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

function isRemoteImage(url?: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  if (lower.includes("/api/sites/")) return false;
  if (lower.includes("localhost")) return false;
  return true;
}

function SectionChapter({
  index,
  section,
  tint,
}: {
  index: number;
  section: SectionShape;
  tint: "light" | "alt";
}) {
  const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
  const bullets = Array.isArray(section.bullets) ? section.bullets : [];
  const stats = Array.isArray(section.stats) ? section.stats : [];
  const tableHeaders = section.table?.headers ?? [];
  const tableRows = section.table?.rows ?? [];
  const hasTable = tableHeaders.length > 0 || tableRows.length > 0;
  const hasBody = paragraphs.length > 0 || bullets.length > 0 || stats.length > 0 || hasTable;
  if (!section.heading && !hasBody) return null;

  const num = String(index + 1).padStart(2, "0");
  const isAlt = tint === "alt";

  return (
    <section
      id={section.id || `chapter-${num}`}
      className={`w-full border-b border-[var(--border)] ${
        isAlt ? "bg-[#0f172a] text-white" : "bg-[var(--background)] text-[var(--foreground)]"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[7rem_1fr]">
          <div className="flex md:flex-col items-start md:items-start gap-3">
            <span
              className={`font-mono text-4xl md:text-5xl font-semibold tracking-tight ${
                isAlt ? "text-blue-400" : "text-[var(--primary)]"
              }`}
            >
              {num}
            </span>
            <span
              className={`mt-1 h-px w-10 ${isAlt ? "bg-neutral-600" : "bg-[var(--border)]"}`}
              aria-hidden="true"
            />
          </div>

          <div>
            {section.eyebrow ? (
              <p
                className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isAlt ? "text-neutral-300" : "text-[var(--muted-foreground)]"
                }`}
              >
                {section.eyebrow}
              </p>
            ) : null}
            {section.heading ? (
              <h2
                className={`text-2xl md:text-3xl font-semibold tracking-tight ${
                  isAlt ? "text-white" : "text-[var(--foreground)]"
                }`}
              >
                {section.heading}
              </h2>
            ) : null}

            <div className="mt-6 grid gap-10 lg:grid-cols-2">
              <div className="space-y-5">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={`text-base leading-relaxed ${
                      isAlt ? "text-neutral-200" : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    {p}
                  </p>
                ))}
                {bullets.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {bullets.map((b, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isAlt ? "bg-blue-400" : "bg-[var(--primary)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-sm leading-relaxed ${
                            isAlt ? "text-neutral-200" : "text-[var(--muted-foreground)]"
                          }`}
                        >
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="space-y-6">
                {stats.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((s, i) => (
                      <div
                        key={i}
                        className={`rounded-lg border p-5 ${
                          isAlt
                            ? "border-neutral-700 bg-neutral-900/60"
                            : "border-[var(--border)] bg-white"
                        }`}
                      >
                        <p
                          className={`text-2xl font-semibold tracking-tight ${
                            isAlt ? "text-white" : "text-[var(--foreground)]"
                          }`}
                        >
                          {s.value ?? ""}
                        </p>
                        <p
                          className={`mt-1 text-xs uppercase tracking-wider ${
                            isAlt ? "text-neutral-300" : "text-[var(--muted-foreground)]"
                          }`}
                        >
                          {s.label ?? ""}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                {hasTable ? (
                  <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-white">
                    <table className="w-full min-w-[28rem] text-left text-sm">
                      {tableHeaders.length > 0 ? (
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[#f1f5f9]">
                            {tableHeaders.map((h, i) => (
                              <th
                                key={i}
                                scope="col"
                                className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]"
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
                            className="border-b border-[var(--border)] last:border-b-0"
                          >
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-4 py-3 ${
                                  ci === 0
                                    ? "font-medium text-[var(--foreground)]"
                                    : "text-[var(--muted-foreground)]"
                                }`}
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
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : (Array.isArray(content.sections) ? content.sections : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const process = data.process ?? content.process ?? {};
  const processSteps = Array.isArray(process.steps) ? process.steps : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta = data.cta ?? content.cta ?? {};

  const tags = Array.isArray(data.tags) ? data.tags : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentService = data.parentService ?? null;
  const parentArea = data.parentArea ?? null;

  // Backward-compatible synthesis from overview/features/process
  const synthesized: SectionShape[] = [];
  if (sections.length === 0) {
    if (overview.length > 0) {
      synthesized.push({ heading: "Engineering Overview", paragraphs: overview });
    }
    if (features.length > 0) {
      synthesized.push({
        heading: "Capabilities & Specifications",
        bullets: features.map((f: any) => `${f.title ?? ""}${f.description ? ` — ${f.description}` : ""}`),
      });
    }
    if (processSteps.length > 0) {
      synthesized.push({
        heading: "Production Workflow",
        bullets: processSteps.map(
          (s: any) => `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`
        ),
      });
    }
  }
  const chapterSections: SectionShape[] = sections.length > 0 ? sections : synthesized;

  const heroHeadline: string = hero.headline ?? data.title ?? "Precision Manufacturing Services";
  const heroSub: string = hero.subheadline ?? "";
  const heroCtaText: string = hero.ctaText ?? "Request a Quote";
  const heroCtaLink: string = hero.ctaLink ?? "/contact";
  const ctaHeadline: string = cta.headline ?? "Ready to Start Your Production Run?";
  const ctaDescription: string = cta.description ?? "";
  const ctaButtonText: string = cta.buttonText ?? "Request a Quote";
  const ctaButtonLink: string = cta.buttonLink ?? "/contact";
  const showHeroImage = isRemoteImage(data.featuredImageUrl);

  const capabilityIcons = [Cog, Gauge, ShieldCheck, Layers, Ruler, Factory];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band — deep ink with drafting grid */}
      <div className="relative w-full overflow-hidden bg-[#0f172a] text-white wlr-bg-grid">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 30% 20%, rgba(29,78,216,0.25), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-neutral-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              {data.title ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li className="text-white">{data.title}</li>
                </>
              ) : null}
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              {data.category ? (
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-neutral-200">
                  <Cog className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  {data.category}
                </p>
              ) : null}
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                {heroHeadline}
              </h1>
              {heroSub ? (
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-200">
                  {heroSub}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={heroCtaLink || "/contact"}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {heroCtaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  data-open-quote={data.title ?? ""}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  Start an Inquiry
                </Link>
              </div>
              {tags.length > 0 ? (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {tags.slice(0, 6).map((t, i) => (
                    <li
                      key={i}
                      className="rounded border border-neutral-700 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="relative">
              {showHeroImage ? (
                <div className="rounded-lg border border-neutral-700 overflow-hidden">
                  <img
                    src={data.featuredImageUrl}
                    alt={`${data.title ?? "Service"} — Northwell Precision Manufacturing`}
                    loading="eager"
                    decoding="sync"
                    className="h-64 w-full object-cover lg:h-80"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {capabilityIcons.slice(0, 4).map((Icon, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-start gap-3 rounded-lg border border-neutral-700 bg-neutral-900/70 p-5"
                    >
                      <Icon className="h-6 w-6 text-blue-400" aria-hidden="true" />
                      <span className="text-xs uppercase tracking-wider text-neutral-300">
                        {["CNC Machining", "Tight Tolerances", "Quality Control", "Production Runs"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Numbered chapter rail */}
      {chapterSections.map((section, i) => (
        <SectionChapter
          key={section.id || i}
          index={i}
          section={section}
          tint={i % 2 === 0 ? "light" : "alt"}
        />
      ))}

      {/* Contextual cross-links */}
      {(relatedLinks.length > 0 ||
        availableServices.length > 0 ||
        parentService ||
        parentArea) ? (
        <section className="w-full border-b border-[var(--border)] bg-white">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
              Related Resources
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {parentService?.label ? (
                <Link
                  href={parentService.href || "/services"}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                >
                  <Factory className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  {parentService.label}
                </Link>
              ) : null}
              {parentArea?.label ? (
                <Link
                  href={parentArea.href || "/"}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                >
                  <Layers className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  {parentArea.label}
                </Link>
              ) : null}
              {relatedLinks.map((l, i) =>
                l?.label ? (
                  <Link
                    key={`rl-${i}`}
                    href={l.href || "/services"}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                  >
                    <ArrowRight className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    {l.label}
                  </Link>
                ) : null
              )}
              {availableServices.map((l, i) =>
                l?.label ? (
                  <Link
                    key={`as-${i}`}
                    href={l.href || "/services"}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                  >
                    <ArrowRight className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    {l.label}
                  </Link>
                ) : null
              )}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related services feed */}
      <section className="w-full bg-[var(--background)]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                Capabilities Index
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                Related Services
              </h2>
            </div>
            <Link
              href="/services"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:opacity-80"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <DynamicPostFeed
            postTypeSlug="services"
            contextual={{ currentSlug: data.slug, tags }}
            limit={3}
          />
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section className="w-full border-t border-[var(--border)] bg-white">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)] rounded-lg bg-[var(--background)]">
              {faqs.map((faq, i) => (
                <details key={i} className="group px-6 py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-[var(--foreground)] marker:content-none [&::-webkit-details-marker]:hidden">
                    {faq.question ?? ""}
                    <span
                      className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer ?? ""}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing conversion band */}
      <section className="relative w-full overflow-hidden bg-[#0f172a] text-white wlr-bg-grid">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 70% 80%, rgba(29,78,216,0.3), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
            {ctaHeadline}
          </h2>
          {ctaDescription ? (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-200">
              {ctaDescription}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaButtonLink || "/contact"}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              data-open-quote={data.title ?? ""}
              className="inline-flex items-center gap-2 rounded-md border border-neutral-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Get a Fast Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
