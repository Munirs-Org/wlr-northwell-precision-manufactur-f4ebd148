import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import {
  Cog,
  DraftingCompass,
  Factory,
  Gauge,
  Layers,
  MapPin,
  ShieldCheck,
  Timer,
} from "lucide-react";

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
  hero?: {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  sections?: ServiceAreaSection[];
  overview?: string[];
  features?: Array<{ title: string; description: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label?: string; href?: string; title?: string; url?: string }>;
  availableServices?: Array<{ label?: string; href?: string; title?: string; url?: string } | string>;
  parentService?: { title?: string; href?: string } | string;
  parentArea?: { title?: string; href?: string } | string;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
}

const isSafeImage = (url?: string): boolean =>
  typeof url === "string" &&
  url.length > 0 &&
  !url.includes("/api/sites/") &&
  !url.includes("localhost");

function asLinkList(
  items: ServiceAreaData["relatedLinks"],
): Array<{ label: string; href: string }> {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (typeof item === "string") return { label: item, href: "#" };
      const label = item.label ?? item.title ?? "";
      const href = item.href ?? item.url ?? "#";
      return label ? { label, href } : null;
    })
    .filter((x): x is { label: string; href: string } => x !== null);
}

function asServiceList(
  items: ServiceAreaData["availableServices"],
): Array<{ label: string; href: string }> {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (typeof item === "string") return { label: item, href: "#" };
      const label = item.label ?? item.title ?? "";
      const href = item.href ?? item.url ?? "#";
      return label ? { label, href } : null;
    })
    .filter((x): x is { label: string; href: string } => x !== null);
}

function synthesizeSections(data: ServiceAreaData): ServiceAreaSection[] {
  const existing = Array.isArray(data.sections) ? data.sections : [];
  if (existing.length > 0) return existing;

  const synthesized: ServiceAreaSection[] = [];
  const overview = Array.isArray(data.overview) ? data.overview : [];
  if (overview.length > 0) {
    synthesized.push({
      id: "overview",
      eyebrow: "Overview",
      heading: "Precision Machining Built Around Your Production Goals",
      paragraphs: overview,
    });
  }
  const features = Array.isArray(data.features) ? data.features : [];
  if (features.length > 0) {
    synthesized.push({
      id: "capabilities",
      eyebrow: "Capabilities",
      heading: "Engineering and Fabrication Capabilities",
      bullets: features.map((f) => `${f.title}: ${f.description}`),
    });
  }
  const steps = Array.isArray(data.process?.steps) ? data.process!.steps! : [];
  if (steps.length > 0) {
    synthesized.push({
      id: "process",
      eyebrow: "Process",
      heading: "From Drawing Review to Delivery",
      bullets: steps.map(
        (s) => `${s.stepNumber ?? ""}. ${s.title ?? ""}: ${s.description ?? ""}`.trim(),
      ),
    });
  }
  return synthesized;
}

const chapterIcon = (index: number) => {
  const icons = [DraftingCompass, Factory, Gauge, Layers, ShieldCheck, Cog, Timer, MapPin];
  const Icon = icons[index % icons.length];
  return Icon;
};

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const hero = data.hero ?? {};
  const headline = hero.headline || data.title;
  const subheadline = hero.subheadline ?? "";
  const heroCtaText = hero.ctaText || "Request a Production Quote";
  const heroCtaLink = hero.ctaLink || "/contact";

  const sections = synthesizeSections(data);
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const relatedLinks = asLinkList(data.relatedLinks);
  const availableServices = asServiceList(data.availableServices);

  const parentService =
    typeof data.parentService === "string"
      ? { title: data.parentService, href: "#" }
      : data.parentService && typeof data.parentService === "object"
        ? { title: data.parentService.title ?? "", href: data.parentService.href ?? "#" }
        : null;
  const parentArea =
    typeof data.parentArea === "string"
      ? { title: data.parentArea, href: "#" }
      : data.parentArea && typeof data.parentArea === "object"
        ? { title: data.parentArea.title ?? "", href: data.parentArea.href ?? "#" }
        : null;

  const safeImage = isSafeImage(data.featuredImageUrl) ? data.featuredImageUrl : undefined;

  const cta = data.cta ?? {};
  const ctaHeadline = cta.headline || "Ready to Put Your Parts Into Production?";
  const ctaDescription =
    cta.description ||
    "Send us your drawings or specifications and our engineering team will respond with a detailed quote and production timeline.";
  const ctaText = cta.buttonText || "Start Your Quote";
  const ctaLink = cta.buttonLink || "/contact";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ─── Hero band ─── */}
      <section className="w-full bg-[var(--surface-alt)] text-white wlr-bg-grid relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20 relative">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Service Area
            </span>
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-neutral-200"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl text-white">
            {headline}
          </h1>
          {subheadline ? (
            <p className="mt-6 text-lg md:text-xl text-neutral-200 max-w-3xl leading-relaxed">
              {subheadline}
            </p>
          ) : null}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={heroCtaLink || "/contact"}
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-7 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {heroCtaText}
            </Link>
            <Link
              href="#capabilities"
              className="inline-flex items-center justify-center rounded-md border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              Review Capabilities
            </Link>
          </div>
          {(parentService?.title || parentArea?.title) && (
            <p className="mt-8 text-sm text-neutral-300">
              Part of{" "}
              {parentService?.title ? (
                <Link href={parentService.href || "#"} className="underline text-white">
                  {parentService.title}
                </Link>
              ) : null}
              {parentService?.title && parentArea?.title ? " · " : ""}
              {parentArea?.title ? (
                <Link href={parentArea.href || "#"} className="underline text-white">
                  {parentArea.title}
                </Link>
              ) : null}
            </p>
          )}
        </div>
      </section>

      {/* ─── Featured image + chapter rail intro ─── */}
      {safeImage ? (
        <section className="w-full bg-[var(--surface)]">
          <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-5 items-center">
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Inside the Northwell Shop Floor
              </h2>
              <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
                Multi-axis machining centers, in-house inspection, and a fabrication bay
                engineered for tight-tolerance production work — documented from first
                article through final release.
              </p>
            </div>
            <div className="md:col-span-3 rounded-lg overflow-hidden border border-[var(--border)]">
              <img
                src={safeImage}
                alt={`Precision CNC machining and fabrication work supporting ${data.title}`}
                loading="eager"
                decoding="sync"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* ─── Numbered chapter stream ─── */}
      {sections.length > 0 ? (
        <section className="w-full bg-[var(--background)] wlr-bg-grid">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
            <ol className="space-y-16 md:space-y-24 list-none m-0 p-0">
              {sections.map((section, index) => {
                const Icon = chapterIcon(index);
                const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
                const bullets = Array.isArray(section.bullets) ? section.bullets : [];
                const stats = Array.isArray(section.stats) ? section.stats : [];
                const tableHeaders = section.table?.headers ?? [];
                const tableRows = section.table?.rows ?? [];
                const hasTable = tableHeaders.length > 0 || tableRows.length > 0;
                const tintAlt = index % 2 === 1;

                return (
                  <li
                    key={section.id || `section-${index}`}
                    className={`rounded-xl border border-[var(--border)] ${
                      tintAlt
                        ? "bg-[#0f172a] text-white"
                        : "bg-white text-[var(--foreground)]"
                    } p-8 md:p-12`}
                  >
                    <div className="grid gap-10 lg:grid-cols-12">
                      {/* Chapter rail */}
                      <div className="lg:col-span-3">
                        <span
                          className={`block text-5xl md:text-6xl font-bold tracking-tight tabular-nums ${
                            tintAlt ? "text-blue-400" : "text-[var(--primary)]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div
                          className={`mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                            tintAlt ? "text-neutral-300" : "text-[var(--muted-foreground)]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          {section.eyebrow || "Deep Dive"}
                        </div>
                      </div>

                      {/* Prose */}
                      <div className="lg:col-span-5">
                        <h2
                          className={`text-2xl md:text-3xl font-bold tracking-tight ${
                            tintAlt ? "text-white" : "text-[var(--foreground)]"
                          }`}
                        >
                          {section.heading}
                        </h2>
                        {paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={`p-${pIdx}`}
                            className={`mt-4 leading-relaxed ${
                              tintAlt ? "text-neutral-200" : "text-[var(--muted-foreground)]"
                            }`}
                          >
                            {paragraph}
                          </p>
                        ))}
                        {bullets.length > 0 ? (
                          <ul className="mt-6 space-y-3">
                            {bullets.map((bullet, bIdx) => (
                              <li
                                key={`b-${bIdx}`}
                                className={`flex gap-3 leading-relaxed ${
                                  tintAlt ? "text-neutral-200" : "text-[var(--muted-foreground)]"
                                }`}
                              >
                                <span
                                  className={`mt-2 h-1.5 w-1.5 flex-none rounded-full ${
                                    tintAlt ? "bg-blue-400" : "bg-[var(--primary)]"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>

                      {/* Specs / metrics panel */}
                      {(stats.length > 0 || hasTable) && (
                        <div className="lg:col-span-4">
                          {stats.length > 0 && (
                            <div className="grid grid-cols-2 gap-4">
                              {stats.map((stat, sIdx) => (
                                <div
                                  key={`s-${sIdx}`}
                                  className={`rounded-lg border p-4 ${
                                    tintAlt
                                      ? "border-white/15 bg-white/5"
                                      : "border-[var(--border)] bg-[var(--background)]"
                                  }`}
                                >
                                  <span
                                    className={`block text-2xl font-bold tabular-nums ${
                                      tintAlt ? "text-blue-400" : "text-[var(--primary)]"
                                    }`}
                                  >
                                    {stat.value}
                                  </span>
                                  <span
                                    className={`mt-1 block text-xs font-medium uppercase tracking-wide ${
                                      tintAlt ? "text-neutral-300" : "text-[var(--muted-foreground)]"
                                    }`}
                                  >
                                    {stat.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                          {hasTable && (
                            <div
                              className={`overflow-x-auto rounded-lg border ${
                                tintAlt ? "border-white/15" : "border-[var(--border)]"
                              } ${stats.length > 0 ? "mt-4" : ""}`}
                            >
                              <table
                                className={`w-full min-w-[24rem] text-left text-sm ${
                                  tintAlt ? "text-neutral-200" : "text-[var(--foreground)]"
                                }`}
                              >
                                {tableHeaders.length > 0 && (
                                  <thead
                                    className={
                                      tintAlt ? "bg-white/10" : "bg-[var(--surface)]"
                                    }
                                  >
                                    <tr>
                                      {tableHeaders.map((header, hIdx) => (
                                        <th
                                          key={`h-${hIdx}`}
                                          scope="col"
                                          className={`px-4 py-3 font-semibold text-xs uppercase tracking-wide ${
                                            tintAlt
                                              ? "text-white"
                                              : "text-[var(--foreground)]"
                                          }`}
                                        >
                                          {header}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                )}
                                <tbody>
                                  {tableRows.map((row, rIdx) => (
                                    <tr
                                      key={`r-${rIdx}`}
                                      className={
                                        tintAlt
                                          ? "border-t border-white/10"
                                          : "border-t border-[var(--border)]"
                                      }
                                    >
                                      {row.map((cell, cIdx) => (
                                        <td key={`c-${cIdx}`} className="px-4 py-3">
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
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ─── Contextual links band ─── */}
      {(availableServices.length > 0 || relatedLinks.length > 0) && (
        <section className="w-full bg-[var(--surface)] border-y border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2">
            {availableServices.length > 0 && (
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
                  Services Available in This Area
                </h2>
                <ul className="mt-5 space-y-3">
                  {availableServices.map((svc, idx) => (
                    <li key={`svc-${idx}`}>
                      <Link
                        href={svc.href}
                        className="inline-flex items-center gap-2 font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                        {svc.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {relatedLinks.length > 0 && (
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
                  Nearby Service Areas
                </h2>
                <ul className="mt-5 space-y-3">
                  {relatedLinks.map((link, idx) => (
                    <li key={`rel-${idx}`}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                      >
                        <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ─── Related service areas feed ─── */}
      <section className="w-full bg-[var(--background)]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
            Related Service Areas
          </h2>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="service-areas"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      {faqs.length > 0 && (
        <section className="w-full bg-[var(--surface)]">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-4">
              {faqs.map((faq, idx) => (
                <details
                  key={`faq-${idx}`}
                  className="group rounded-lg border border-[var(--border)] bg-white text-[var(--foreground)]"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-semibold text-[var(--foreground)]">
                    {faq.question}
                    <span
                      className="text-[var(--primary)] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-[var(--muted-foreground)] leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Closing conversion band ─── */}
      <section className="w-full bg-[var(--surface-alt)] wlr-bg-grid">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white max-w-3xl mx-auto">
            {ctaHeadline}
          </h2>
          <p className="mt-5 text-lg text-neutral-200 max-w-2xl mx-auto leading-relaxed">
            {ctaDescription}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={ctaLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-8 py-4 text-base font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {ctaText}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/30 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              Speak With an Engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
