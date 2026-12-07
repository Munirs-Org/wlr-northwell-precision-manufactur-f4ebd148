import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Cog, Gauge, ShieldCheck, MapPin, ArrowRight, Factory, Ruler, Layers } from "lucide-react";

export interface ServiceAreaData {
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
  features?: Array<{ title: string; description: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title: string; description: string }> };
  seoMetadata?: {
    metaTitle?: string;
    metaDescription?: string;
    firstH2?: string;
  };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label?: string; title?: string; href?: string; url?: string }>;
  availableServices?: Array<{ label?: string; title?: string; href?: string; url?: string }>;
  parentService?: { title?: string; label?: string; href?: string; url?: string } | string;
  parentArea?: { title?: string; label?: string; href?: string; url?: string } | string;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  content?: Partial<ServiceAreaData>;
}

function pick<T>(a: T | undefined, b: T | undefined): T | undefined {
  if (a !== undefined && a !== null) return a;
  return b;
}

function safeImageUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.includes("/api/sites/") || url.includes("localhost")) return undefined;
  return url;
}

function normalizeLink(item: { href?: string; url?: string }): string {
  return item.href ?? item.url ?? "#";
}

function normalizeTitle(item: { title?: string; label?: string }): string {
  return item.title ?? item.label ?? "Learn more";
}

function normalizeParent(
  parent: ServiceAreaData["parentService"]
): { title: string; href: string } | undefined {
  if (!parent) return undefined;
  if (typeof parent === "string") return { title: parent, href: "#" };
  const title = parent.title ?? parent.label;
  if (!title) return undefined;
  return { title, href: normalizeLink(parent) };
}

interface RenderSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  stats?: Array<{ value: string; label: string }>;
  table?: { headers?: string[]; rows?: string[][] };
}

function synthesizeSections(data: ServiceAreaData): RenderSection[] {
  const sections: RenderSection[] = [];
  const overview = pick(data.sections, undefined) ?? [];
  void overview;

  const rawOverview = pick(data.overview, data.content?.overview) ?? [];
  if (rawOverview.length > 0) {
    sections.push({
      id: "overview",
      eyebrow: "Local Capability",
      heading: data.seoMetadata?.firstH2 ?? `Precision Machining Capability, Delivered Locally`,
      paragraphs: rawOverview,
    });
  }

  const features = pick(data.features, data.content?.features) ?? [];
  if (features.length > 0) {
    sections.push({
      id: "capabilities",
      eyebrow: "Capabilities",
      heading: "Engineering & Machining Capabilities",
      paragraphs: [],
      bullets: features.map((f) => `${f.title} — ${f.description}`),
    });
  }

  const steps = pick(data.process, data.content?.process)?.steps ?? [];
  if (steps.length > 0) {
    sections.push({
      id: "process",
      eyebrow: "Workflow",
      heading: "From Drawing to Delivered Part",
      paragraphs: [],
      bullets: steps.map(
        (s) =>
          `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title} — ${s.description}`
      ),
    });
  }

  return sections;
}

const chapterIcons = [Cog, Gauge, ShieldCheck, Ruler, Layers, Factory];

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const c = data.content ?? {};

  const title = pick(data.title, c.title) ?? "Service Area";
  const slug = pick(data.slug, c.slug) ?? "";
  const category = pick(data.category, c.category) ?? "Industrial Manufacturing";
  const tags = pick(data.tags, c.tags) ?? [];
  const featuredImageUrl = safeImageUrl(pick(data.featuredImageUrl, c.featuredImageUrl));

  const hero = pick(data.hero, c.hero) ?? {};
  const headline = hero.headline ?? title;
  const subheadline =
    hero.subheadline ??
    pick(data.seoMetadata, c.seoMetadata)?.metaDescription ??
    "Custom precision machining, metal fabrication, and engineering solutions for industrial businesses.";
  const ctaText = hero.ctaText ?? "Request a Quote";
  const ctaLink = hero.ctaLink ?? "/contact";

  const seoMetadata = pick(data.seoMetadata, c.seoMetadata) ?? {};

  const rawSections = pick(data.sections, c.sections) ?? [];
  const sections: RenderSection[] =
    rawSections.length > 0
      ? rawSections.map((s) => ({
          id: s.id,
          eyebrow: s.eyebrow,
          heading: s.heading,
          paragraphs: s.paragraphs ?? [],
          bullets: s.bullets,
          stats: s.stats,
          table: s.table,
        }))
      : synthesizeSections(data);

  const faqs = pick(data.faqs, c.faqs) ?? [];
  const relatedLinks = pick(data.relatedLinks, c.relatedLinks) ?? [];
  const availableServices = pick(data.availableServices, c.availableServices) ?? [];
  const parentService = normalizeParent(pick(data.parentService, c.parentService));
  const parentArea = normalizeParent(pick(data.parentArea, c.parentArea));

  const ctaBand = pick(data.cta, c.cta) ?? {};
  const ctaHeadline = ctaBand.headline ?? "Ready to Start Your Next Precision Project?";
  const ctaDescription =
    ctaBand.description ??
    "Send us your drawings or specifications and our engineering team will respond with a detailed quote and production timeline.";
  const ctaButtonText = ctaBand.buttonText ?? "Request a Quote";
  const ctaButtonLink = ctaBand.buttonLink ?? "/contact";

  const isQuickInquiry = /contact|quote|inquir/i.test(ctaButtonLink);

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band */}
      <section className="relative w-full bg-[#0f172a] text-white overflow-hidden wlr-bg-grid">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 30% 20%, rgba(29,78,216,0.28), transparent 70%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-300">
              <li>
                <Link href="/" className="hover:text-white underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/service-areas"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Service Areas
                </Link>
              </li>
              {parentArea ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href={parentArea.href}
                      className="hover:text-white underline-offset-4 hover:underline"
                    >
                      {parentArea.title}
                    </Link>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-neutral-200">
                {title}
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 mb-4">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {category} — Service Area
              </p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight text-white">
                {headline}
              </h1>
              <p className="mt-5 max-w-2xl text-base md:text-lg text-neutral-200 leading-relaxed">
                {subheadline}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={ctaLink}
                  data-open-quote={title}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  {ctaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-500 px-6 py-3 text-sm font-semibold text-white hover:border-white hover:bg-white/10 transition-colors"
                >
                  Send Drawings for Review
                </Link>
              </div>
            </div>

            {featuredImageUrl ? (
              <div className="relative rounded-lg border border-neutral-700 overflow-hidden shadow-2xl">
                <img
                  src={featuredImageUrl}
                  alt={`Precision machining and fabrication work serving ${title}`}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
            ) : (
              <div className="hidden lg:grid grid-cols-2 gap-4">
                {[
                  { icon: Cog, label: "CNC Machining" },
                  { icon: Factory, label: "Metal Fabrication" },
                  { icon: Gauge, label: "Tight Tolerances" },
                  { icon: ShieldCheck, label: "Quality Control" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-md border border-neutral-700 bg-white/5 px-4 py-3"
                  >
                    <Icon className="h-5 w-5 text-blue-300" aria-hidden="true" />
                    <span className="text-sm font-medium text-white">{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chapter rail + deep-dive sections */}
      {sections.length > 0 ? (
        <section className="w-full wlr-bg-grid-light">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
            <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
              {/* Chapter rail */}
              <aside aria-label="Page chapters" className="hidden lg:block">
                <div className="sticky top-24 space-y-1 border-l border-[var(--border)]">
                  {sections.map((s, i) => (
                    <a
                      key={s.id ?? s.heading}
                      href={`#${s.id ?? `section-${i + 1}`}`}
                      className="group flex items-baseline gap-3 px-4 py-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      <span className="font-mono text-xs text-[var(--primary)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {s.heading}
                      </span>
                    </a>
                  ))}
                </div>
              </aside>

              {/* Sections */}
              <div className="space-y-16 min-w-0">
                {sections.map((section, i) => {
                  const Icon = chapterIcons[i % chapterIcons.length];
                  const tinted = i % 2 === 1;
                  return (
                    <article
                      key={section.id ?? section.heading}
                      id={section.id ?? `section-${i + 1}`}
                      className={`scroll-mt-24 rounded-lg border p-6 md:p-10 ${
                        tinted
                          ? "border-[var(--border)] bg-white text-[var(--foreground)]"
                          : "border-transparent bg-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--primary)] text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-sm text-[var(--muted-foreground)]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {section.eyebrow ? (
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                            {section.eyebrow}
                          </span>
                        ) : null}
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
                        {section.heading}
                      </h2>

                      {section.paragraphs.length > 0 ? (
                        <div className="mt-5 space-y-4">
                          {section.paragraphs.map((p, pi) => (
                            <p
                              key={pi}
                              className="text-[var(--muted-foreground)] leading-relaxed"
                            >
                              {p}
                            </p>
                          ))}
                        </div>
                      ) : null}

                      {section.stats && section.stats.length > 0 ? (
                        <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                          {section.stats.map((stat, si) => (
                            <div
                              key={si}
                              className="rounded-md border border-[var(--border)] bg-[var(--background)] p-4"
                            >
                              <dt className="order-2 mt-1 text-xs text-[var(--muted-foreground)]">
                                {stat.label}
                              </dt>
                              <dd className="order-1 text-2xl font-bold text-[var(--primary)]">
                                {stat.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      {section.bullets && section.bullets.length > 0 ? (
                        <ul className="mt-8 space-y-3">
                          {section.bullets.map((b, bi) => (
                            <li key={bi} className="flex gap-3 text-[var(--muted-foreground)]">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                              />
                              <span className="leading-relaxed">{b}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {section.table && section.table.rows && section.table.rows.length > 0 ? (
                        <div className="mt-8 overflow-x-auto rounded-md border border-[var(--border)]">
                          <table className="w-full min-w-[480px] text-left text-sm">
                            {section.table.headers ? (
                              <thead className="bg-[#0f172a] text-white">
                                <tr>
                                  {section.table.headers.map((h, hi) => (
                                    <th key={hi} scope="col" className="px-4 py-3 font-semibold">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                            ) : null}
                            <tbody className="divide-y divide-[var(--border)] bg-white text-[var(--foreground)]">
                              {section.table.rows.map((row, ri) => (
                                <tr key={ri} className="even:bg-[var(--background)]">
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-4 py-3 text-[var(--muted-foreground)]">
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Contextual cross-links */}
      {(relatedLinks.length > 0 ||
        availableServices.length > 0 ||
        parentService ||
        tags.length > 0) && (
        <section className="w-full border-t border-[var(--border)] bg-white">
          <div className="max-w-6xl mx-auto px-6 py-14">
            <div className="grid gap-10 md:grid-cols-2">
              {availableServices.length > 0 ? (
                <div>
                  <h2 className="text-lg font-bold text-[var(--foreground)]">
                    Services Available in This Area
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {availableServices.map((s, i) => (
                      <li key={i}>
                        <Link
                          href={normalizeLink(s)}
                          className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] underline-offset-4 hover:underline"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          {normalizeTitle(s)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {relatedLinks.length > 0 ? (
                <div>
                  <h2 className="text-lg font-bold text-[var(--foreground)]">
                    Nearby &amp; Related Pages
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {relatedLinks.map((l, i) => (
                      <li key={i}>
                        <Link
                          href={normalizeLink(l)}
                          className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] underline-offset-4 hover:underline"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          {normalizeTitle(l)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {parentService ? (
                <div>
                  <h2 className="text-lg font-bold text-[var(--foreground)]">Parent Service</h2>
                  <Link
                    href={parentService.href}
                    className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] underline-offset-4 hover:underline"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {parentService.title}
                  </Link>
                </div>
              ) : null}

              {tags.length > 0 ? (
                <div>
                  <h2 className="text-lg font-bold text-[var(--foreground)]">
                    Areas of Focus
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {tags.map((t, i) => (
                      <li
                        key={i}
                        className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {/* Related service areas feed */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--background)]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Related Service Areas
          </h2>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Explore other regions where Northwell Precision Manufacturing delivers precision
            machining and fabrication programs.
          </p>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="service-areas"
              contextual={{ currentSlug: slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section className="w-full border-t border-[var(--border)] bg-white">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
              {faqs.map((faq, i) => (
                <details key={i} className="group px-5 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm md:text-base font-semibold text-[var(--foreground)] marker:content-none">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing conversion band */}
      <section className="w-full bg-[#0f172a] text-white wlr-bg-grid">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 text-center">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white">
            {ctaHeadline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-200 leading-relaxed">
            {ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaButtonLink}
              data-open-quote={isQuickInquiry ? title : undefined}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-8 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-neutral-500 px-8 py-3.5 text-sm font-semibold text-white hover:border-white hover:bg-white/10 transition-colors"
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
