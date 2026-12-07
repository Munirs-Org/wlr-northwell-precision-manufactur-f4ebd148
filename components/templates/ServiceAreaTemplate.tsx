import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { MapPin, Cog, ShieldCheck, ArrowRight, Ruler, Factory, Layers, Gauge } from "lucide-react";

export interface ServiceAreaData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string } | string;
  parentArea?: { label?: string; href?: string } | string;
  hero?: {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  sections?: Array<{
    id?: string;
    eyebrow?: string;
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
    stats?: Array<{ value?: string; label?: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  content?: Record<string, any>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

function linkLabel(item: { label?: string; href?: string } | string): { label: string; href: string } | null {
  if (typeof item === "string") return { label: item, href: "/contact" };
  if (!item || typeof item !== "object") return null;
  const label = item.label ?? "";
  if (!label) return null;
  return { label, href: item.href ?? "/contact" };
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections: NonNullable<ServiceAreaData["sections"]> =
    Array.isArray(data.sections) && data.sections.length > 0
      ? data.sections
      : Array.isArray(content.sections)
      ? content.sections
      : [];
  const overview: string[] = Array.isArray(data.overview)
    ? data.overview
    : Array.isArray(content.overview)
    ? content.overview
    : [];
  const features: Array<{ title?: string; description?: string }> = Array.isArray(data.features)
    ? data.features
    : Array.isArray(content.features)
    ? content.features
    : [];
  const processSteps: Array<{ stepNumber?: number; title?: string; description?: string }> =
    Array.isArray((data.process ?? content.process)?.steps) ? (data.process ?? content.process).steps : [];
  const faqs: Array<{ question?: string; answer?: string }> = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
    ? content.faqs
    : [];
  const cta = data.cta ?? content.cta ?? {};

  const title = data.title ?? "Service Area";
  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const featuredImage = safeImage(data.featuredImageUrl);

  // Backward-compatible synthesis of sections from overview/features/process
  const resolvedSections = [...sections];
  if (resolvedSections.length === 0) {
    if (overview.length > 0) {
      resolvedSections.push({
        id: "overview",
        eyebrow: "Overview",
        heading: `Precision Machining Capabilities in ${title}`,
        paragraphs: overview,
      });
    }
    if (features.length > 0) {
      resolvedSections.push({
        id: "capabilities",
        eyebrow: "Capabilities",
        heading: "Core Manufacturing Capabilities",
        paragraphs: [],
        bullets: features.map((f) => `${f.title ?? ""}${f.description ? ` — ${f.description}` : ""}`),
      });
    }
    if (processSteps.length > 0) {
      resolvedSections.push({
        id: "process",
        eyebrow: "Workflow",
        heading: "From Drawing to Delivered Part",
        paragraphs: [],
        bullets: processSteps.map(
          (s) => `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`
        ),
      });
    }
  }

  const heroHeadline = hero.headline ?? title;
  const heroSub = hero.subheadline ?? "";
  const heroCtaText = hero.ctaText ?? "Request a Quote";
  const heroCtaLink = hero.ctaLink ?? "/contact";
  const ctaHeadline = cta?.headline ?? `Start Your ${title} Project`;
  const ctaDescription = cta?.description ?? "";
  const ctaButtonText = cta?.buttonText ?? "Request a Quote";
  const ctaButtonLink = cta?.buttonLink ?? "/contact";

  const relatedLinks = (Array.isArray(data.relatedLinks) ? data.relatedLinks : [])
    .map(linkLabel)
    .filter((l): l is { label: string; href: string } => l !== null);
  const availableServices = (Array.isArray(data.availableServices) ? data.availableServices : [])
    .map(linkLabel)
    .filter((l): l is { label: string; href: string } => l !== null);

  const parentService =
    typeof data.parentService === "string"
      ? { label: data.parentService, href: "/contact" }
      : data.parentService && data.parentService.label
      ? { label: data.parentService.label, href: data.parentService.href ?? "/contact" }
      : null;
  const parentArea =
    typeof data.parentArea === "string"
      ? { label: data.parentArea, href: "/contact" }
      : data.parentArea && data.parentArea.label
      ? { label: data.parentArea.label, href: data.parentArea.href ?? "/contact" }
      : null;

  const chapterIcons = [Factory, Ruler, Gauge, Layers, Cog, ShieldCheck];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band — deep ink with drafting grid */}
      <section className="relative w-full bg-[#0f172a] text-white overflow-hidden wlr-bg-grid">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 30% 20%, rgba(29,78,216,0.28), transparent 70%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 lg:pt-24 lg:pb-20">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Service Area
            </span>
            {data.category ? (
              <span className="text-xs uppercase tracking-[0.18em] text-neutral-400 border border-neutral-700 rounded-full px-3 py-1">
                {data.category}
              </span>
            ) : null}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight max-w-4xl text-white">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-200">
              {heroSub}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={heroCtaLink || "/contact"}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              {heroCtaText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-neutral-600 text-white px-6 py-3 text-sm font-semibold hover:border-neutral-400 transition-colors"
            >
              Talk to an Engineer
            </Link>
          </div>
        </div>
      </section>

      {/* Featured image (guarded) */}
      {featuredImage ? (
        <div className="w-full bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6">
            <img
              src={featuredImage}
              alt={`Precision CNC machining and industrial manufacturing — ${title}`}
              loading="eager"
              decoding="sync"
              className="w-full max-h-[420px] object-cover rounded-b-lg shadow-sm"
            />
          </div>
        </div>
      ) : null}

      {/* Chapter rail + deep-dive sections */}
      <div className="flex-1 w-full">
        {resolvedSections.length > 0 ? (
          <nav aria-label="Section index" className="max-w-6xl mx-auto px-6 pt-10">
            <ol className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {resolvedSections.map((section, i) => (
                <li key={section.id ?? `idx-${i}`}>
                  <a
                    href={`#${section.id ?? `section-${i + 1}`}`}
                    className="inline-flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                  >
                    <span className="font-mono text-xs text-[var(--primary)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.heading ?? ""}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        {resolvedSections.map((section, i) => {
          const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
          const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
          const stats: Array<{ value?: string; label?: string }> = Array.isArray(section.stats)
            ? section.stats
            : [];
          const tableHeaders: string[] = Array.isArray(section.table?.headers) ? section.table!.headers! : [];
          const tableRows: string[][] = Array.isArray(section.table?.rows) ? section.table!.rows! : [];
          const sectionId = section.id ?? `section-${i + 1}`;
          const Icon = chapterIcons[i % chapterIcons.length];
          const darkTint = i % 2 === 1;

          return (
            <section
              key={sectionId}
              id={sectionId}
              className={`w-full wlr-bg-grid ${
                darkTint ? "bg-[#eef2f7]" : "bg-[var(--surface)]"
              } border-y border-[var(--border)]`}
            >
              <div className="max-w-6xl mx-auto px-6 py-14 lg:py-20">
                <div className="grid lg:grid-cols-12 gap-10">
                  {/* Chapter rail marker */}
                  <div className="lg:col-span-3">
                    <div className="flex items-start gap-3 lg:sticky lg:top-8">
                      <span className="font-mono text-3xl font-bold text-[var(--primary)] leading-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {/* Prose + data */}
                  <div className="lg:col-span-9">
                    {section.eyebrow ? (
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)] mb-2">
                        {section.eyebrow}
                      </p>
                    ) : null}
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)] mb-5">
                      {section.heading ?? ""}
                    </h2>

                    {paragraphs.map((p, pi) => (
                      <p
                        key={`p-${pi}`}
                        className="text-[var(--muted-foreground)] leading-relaxed mb-4 max-w-3xl"
                      >
                        {p}
                      </p>
                    ))}

                    {bullets.length > 0 ? (
                      <ul className="mt-4 grid sm:grid-cols-2 gap-3 max-w-3xl">
                        {bullets.map((b, bi) => (
                          <li
                            key={`b-${bi}`}
                            className="flex items-start gap-3 rounded-md border border-[var(--border)] bg-white px-4 py-3"
                          >
                            <ShieldCheck
                              className="h-4 w-4 mt-0.5 shrink-0 text-[var(--primary)]"
                              aria-hidden="true"
                            />
                            <span className="text-sm text-[var(--foreground)] leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {stats.length > 0 ? (
                      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((s, si) => (
                          <div
                            key={`s-${si}`}
                            className="rounded-lg border border-[var(--border)] bg-white p-5"
                          >
                            <p className="text-2xl font-bold text-[var(--primary)] font-mono">
                              {s.value ?? ""}
                            </p>
                            <p className="mt-1 text-xs uppercase tracking-wide text-[var(--muted-foreground)]">
                              {s.label ?? ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {tableHeaders.length > 0 && tableRows.length > 0 ? (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)] bg-white">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-[#0f172a] text-white">
                              {tableHeaders.map((h, hi) => (
                                <th
                                  key={`th-${hi}`}
                                  scope="col"
                                  className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {tableRows.map((row, ri) => (
                              <tr
                                key={`tr-${ri}`}
                                className={ri % 2 === 1 ? "bg-[#f1f5f9]" : "bg-white"}
                              >
                                {row.map((cell, ci) => (
                                  <td
                                    key={`td-${ri}-${ci}`}
                                    className="px-4 py-3 text-[var(--muted-foreground)] border-t border-[var(--border)]"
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
            </section>
          );
        })}
      </div>

      {/* Contextual cross-links */}
      {(relatedLinks.length > 0 || availableServices.length > 0 || parentService || parentArea) ? (
        <section className="w-full bg-[var(--background)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
            {parentService || parentArea ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] mb-4">
                  Part of Our Network
                </h2>
                <ul className="space-y-2">
                  {parentService ? (
                    <li>
                      <Link
                        href={parentService.href}
                        className="text-sm text-[var(--primary)] hover:underline"
                      >
                        {parentService.label}
                      </Link>
                    </li>
                  ) : null}
                  {parentArea ? (
                    <li>
                      <Link
                        href={parentArea.href}
                        className="text-sm text-[var(--primary)] hover:underline"
                      >
                        {parentArea.label}
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
            {availableServices.length > 0 ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] mb-4">
                  Available Services
                </h2>
                <ul className="space-y-2">
                  {availableServices.map((l, i) => (
                    <li key={`svc-${i}`}>
                      <Link href={l.href} className="text-sm text-[var(--primary)] hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {relatedLinks.length > 0 ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] mb-4">
                  Related Pages
                </h2>
                <ul className="space-y-2">
                  {relatedLinks.map((l, i) => (
                    <li key={`rel-${i}`}>
                      <Link href={l.href} className="text-sm text-[var(--primary)] hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Related Service Areas feed */}
      <section className="w-full bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] mb-6">
            Related Service Areas
          </h2>
          <DynamicPostFeed
            postTypeSlug="service-areas"
            contextual={{ currentSlug: data.slug ?? "", tags }}
            limit={3}
          />
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section className="w-full bg-[var(--background)]">
          <div className="max-w-4xl mx-auto px-6 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-white">
              {faqs.map((faq, i) => (
                <details key={`faq-${i}`} className="group px-5 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-[var(--foreground)] marker:hidden">
                    {faq.question ?? ""}
                    <span
                      aria-hidden="true"
                      className="text-[var(--primary)] transition-transform group-open:rotate-45"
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
      <section className="w-full bg-[#0f172a] text-white wlr-bg-grid">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {ctaHeadline}
          </h2>
          {ctaDescription ? (
            <p className="mt-4 max-w-2xl mx-auto text-neutral-200 leading-relaxed">
              {ctaDescription}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaButtonLink || "/contact"}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] px-7 py-3 text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-neutral-600 text-white px-7 py-3 text-sm font-semibold hover:border-neutral-400 transition-colors"
            >
              Contact Northwell Precision
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
