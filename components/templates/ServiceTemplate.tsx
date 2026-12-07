import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ArrowRight, CheckCircle2, Layers, Ruler, ShieldCheck, Cog, Quote } from "lucide-react";

export interface ServiceSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value: string; label: string }>;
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
  features?: Array<{ title: string; description: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title: string; description: string }> };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label?: string; title?: string; href?: string; slug?: string }>;
  availableServices?: Array<{ label?: string; title?: string; href?: string; slug?: string }>;
  parentService?: { title?: string; label?: string; href?: string; slug?: string };
  parentArea?: { title?: string; label?: string; href?: string; slug?: string };
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
}

const safeHref = (raw?: string | null): string | null => {
  if (!raw) return null;
  const lower = raw.toLowerCase();
  if (lower.includes("/api/sites/")) return null;
  if (lower.includes("localhost")) return null;
  if (!raw.startsWith("/") && !raw.startsWith("http")) return null;
  return raw;
};

const linkFor = (item: { title?: string; label?: string; href?: string; slug?: string }): { href: string; label: string } | null => {
  const label = item.label || item.title;
  if (!label) return null;
  const explicit = safeHref(item.href);
  if (explicit) return { href: explicit, label };
  if (item.slug && item.slug.startsWith("/")) {
    const guarded = safeHref(item.slug);
    if (guarded) return { href: guarded, label };
  }
  if (item.slug) return { href: `/services/${item.slug}`, label };
  return null;
};

const fallbackLinkLabel = (item: { title?: string; label?: string; href?: string; slug?: string }): string =>
  item.label || item.title || "Learn more";

function DraftingGrid(): React.ReactElement {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 wlr-bg-grid opacity-[0.14]" />
  );
}

function StatCallout({ value, label }: { value: string; label: string }): React.ReactElement {
  return (
    <div className="rounded-md border border-[var(--border)] bg-white px-5 py-4">
      <div className="text-2xl font-semibold tracking-tight text-[var(--primary)]">{value}</div>
      <div className="mt-1 text-sm text-[var(--muted-foreground)]">{label}</div>
    </div>
  );
}

function SpecTable({ section }: { section: ServiceSection }): React.ReactElement | null {
  const tableHeaders = Array.isArray(section.table?.headers) ? section.table!.headers! : [];
  const tableRows = Array.isArray(section.table?.rows) ? section.table!.rows! : [];
  if (tableHeaders.length === 0 && tableRows.length === 0) return null;
  return (
    <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)] bg-white">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        {tableHeaders.length > 0 ? (
          <thead>
            <tr className="border-b border-[var(--border)] bg-slate-50">
              {tableHeaders.map((h: string, i: number) => (
                <th key={`th-${section.id ?? "sec"}-${i}`} scope="col" className="px-4 py-3 font-semibold text-[var(--foreground)]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {tableRows.map((row: string[], ri: number) => (
            <tr key={`tr-${section.id ?? "sec"}-${ri}`} className="border-b border-[var(--border)] last:border-b-0">
              {row.map((cell: string, ci: number) => (
                <td key={`td-${section.id ?? "sec"}-${ri}-${ci}`} className="px-4 py-3 align-top text-[var(--muted-foreground)]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionChapter({
  section,
  index,
}: {
  section: ServiceSection;
  index: number;
}): React.ReactElement {
  const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
  const bullets = Array.isArray(section.bullets) ? section.bullets : [];
  const stats = Array.isArray(section.stats) ? section.stats : [];
  const hasTable = Boolean(section.table) && ((section.table?.headers?.length ?? 0) > 0 || (section.table?.rows?.length ?? 0) > 0);
  const hasVisual = stats.length > 0 || hasTable || bullets.length > 0;
  const flip = index % 2 === 1;
  const chapterNumber = String(index + 1).padStart(2, "0");
  const tinted = flip;

  return (
    <section
      id={section.id ?? undefined}
      aria-labelledby={`chapter-${index}-heading`}
      className={tinted ? "border-y border-[var(--border)] bg-slate-100/70" : "bg-[var(--background)]"}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[auto,1fr] md:gap-14 lg:px-8">
        <div className="hidden md:block">
          <div className="sticky top-24 flex flex-col items-start gap-3">
            <span className="font-mono text-4xl font-semibold tracking-tight text-[var(--primary)]">{chapterNumber}</span>
            <span className="h-16 w-px bg-[var(--border)]" aria-hidden="true" />
          </div>
        </div>

        <div>
          {section.eyebrow ? (
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">{section.eyebrow}</p>
          ) : null}
          <h2 id={`chapter-${index}-heading`} className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {section.heading}
          </h2>

          <div className={`mt-6 grid gap-10 ${hasVisual ? "lg:grid-cols-2" : ""}`}>
            <div className="space-y-4 text-[var(--muted-foreground)] leading-relaxed">
              {paragraphs.map((p: string, pi: number) => (
                <p key={`p-${index}-${pi}`}>{p}</p>
              ))}
              {paragraphs.length === 0 ? null : null}
            </div>

            {hasVisual ? (
              <div>
                {stats.length > 0 ? (
                  <div className="mb-6 grid grid-cols-2 gap-3">
                    {stats.map((s: { value: string; label: string }, si: number) => (
                      <StatCallout key={`stat-${index}-${si}`} value={s.value} label={s.label} />
                    ))}
                  </div>
                ) : null}

                {bullets.length > 0 ? (
                  <ul className="mb-6 space-y-3">
                    {bullets.map((b: string, bi: number) => (
                      <li key={`b-${index}-${bi}`} className="flex items-start gap-3">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                        <span className="text-sm leading-relaxed text-[var(--muted-foreground)]">{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {hasTable ? <SpecTable section={section} /> : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceTemplate({ data }: { data: ServiceData }): React.ReactElement {
  const hero = data.hero ?? {};
  const cta = data.cta ?? {};
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];

  const synthesizedSections: ServiceSection[] = [];
  const overview = Array.isArray(data.overview) ? data.overview : [];
  const features = Array.isArray(data.features) ? data.features : [];
  const processSteps = Array.isArray(data.process?.steps) ? data.process!.steps! : [];

  if (overview.length > 0) {
    synthesizedSections.push({ heading: data.seoMetadata?.firstH2 || `Understanding ${data.title}`, paragraphs: overview });
  }
  if (features.length > 0) {
    synthesizedSections.push({
      heading: "Engineering Capabilities Behind Every Part",
      bullets: features.map((f) => `${f.title}: ${f.description}`),
    });
  }
  if (processSteps.length > 0) {
    synthesizedSections.push({
      heading: "From Drawing to Delivered Component",
      bullets: processSteps.map((s) => `Step ${s.stepNumber ?? ""} — ${s.title}: ${s.description}`),
    });
  }

  const sections: ServiceSection[] =
    Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : synthesizedSections;

  const heroHeadline = hero.headline || data.title;
  const heroSub = hero.subheadline || data.seoMetadata?.metaDescription || "";
  const heroCtaText = hero.ctaText || "Request a Quote";
  const heroCtaLink = safeHref(hero.ctaLink) || "/contact";

  const imgSrc = safeHref(data.featuredImageUrl);
  const contextLinks: Array<{ href: string; label: string }> = [];
  const parentServiceLink = data.parentService ? linkFor(data.parentService) : null;
  if (parentServiceLink) contextLinks.push(parentServiceLink);
  const parentAreaLink = data.parentArea ? linkFor(data.parentArea) : null;
  if (parentAreaLink) contextLinks.push(parentAreaLink);
  relatedLinks.forEach((item) => {
    const l = linkFor(item);
    if (l) contextLinks.push(l);
  });
  availableServices.forEach((item) => {
    const l = linkFor(item);
    if (l) contextLinks.push(l);
  });

  const ctaHeadline = cta.headline || "Let's Build Your Next Component";
  const ctaText = cta.buttonText || "Request a Quote";
  const ctaLink = safeHref(cta.buttonLink) || "/contact";

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero band */}
      <section className="relative overflow-hidden bg-[var(--surface-alt)] text-white">
        <DraftingGrid />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[var(--primary)] opacity-20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.2fr,1fr] lg:px-8 lg:py-24">
          <div>
            {data.category ? (
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-neutral-200">
                <Cog aria-hidden="true" className="h-3.5 w-3.5" />
                {data.category}
              </p>
            ) : null}
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heroHeadline}
            </h1>
            {heroSub ? <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">{heroSub}</p> : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={heroCtaLink}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                {heroCtaText}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                data-open-quote={data.title}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Start an Inquiry
              </Link>
            </div>
            {tags.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-2">
                {tags.slice(0, 6).map((t: string, ti: number) => (
                  <li
                    key={`tag-${ti}`}
                    className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-neutral-300"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="relative">
            {imgSrc ? (
              <figure className="overflow-hidden rounded-lg border border-white/10 shadow-2xl">
                <img
                  src={imgSrc}
                  alt={`${heroHeadline} — precision machining at Northwell Precision Manufacturing`}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </figure>
            ) : (
              <div className="flex h-full min-h-[240px] flex-col justify-end rounded-lg border border-white/10 bg-white/5 p-6">
                <Ruler aria-hidden="true" className="h-8 w-8 text-[var(--primary)]" />
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-neutral-300">
                  Tolerance-first manufacturing
                </p>
                <p className="mt-2 text-sm text-neutral-200">
                  CNC milling, turning, and fabrication engineered to print — verified before it ships.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chapter rail sections */}
      {sections.map((section: ServiceSection, i: number) => (
        <SectionChapter key={section.id ?? `section-${i}`} section={section} index={i} />
      ))}

      {/* Contextual cross-links */}
      {contextLinks.length > 0 ? (
        <section aria-labelledby="related-context-heading" className="border-t border-[var(--border)] bg-[var(--background)]">
          <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
            <h2 id="related-context-heading" className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
              Continue Exploring
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {contextLinks.map((l, i) => (
                <li key={`ctx-${i}`}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
                  >
                    {l.label}
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[var(--primary)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Related services feed */}
      <section aria-labelledby="related-services-heading" className="border-t border-[var(--border)] bg-slate-100/70">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
          <h2 id="related-services-heading" className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Related Services
          </h2>
          <p className="mt-2 max-w-2xl text-[var(--muted-foreground)]">
            Adjacent machining and fabrication capabilities from the Northwell floor.
          </p>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="services"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section aria-labelledby="faq-heading" className="border-t border-[var(--border)] bg-[var(--background)]">
          <div className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
            <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Questions, Answered Plainly
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-white">
              {faqs.map((faq: { question: string; answer: string }, i: number) => (
                <details key={`faq-${i}`} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[var(--foreground)]">
                    {faq.question}
                    <span aria-hidden="true" className="font-mono text-[var(--primary)] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing conversion band */}
      <section className="relative overflow-hidden bg-[var(--surface-alt)] text-white">
        <DraftingGrid />
        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center lg:px-8 lg:py-20">
          <ShieldCheck aria-hidden="true" className="mx-auto h-8 w-8 text-[var(--primary)]" />
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{ctaHeadline}</h2>
          {cta.description ? (
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-neutral-200">{cta.description}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaLink}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {ctaText}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Layers aria-hidden="true" className="h-4 w-4" />
              Send Engineering Files
            </Link>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
            <Quote aria-hidden="true" className="h-3.5 w-3.5" />
            Quotes returned within one business day
          </p>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
