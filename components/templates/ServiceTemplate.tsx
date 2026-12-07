import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ArrowRight, CheckCircle2, ChevronRight, Factory, Ruler, ShieldCheck, Timer } from "lucide-react";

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
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  sections?: ServiceSection[];
  overview?: string[];
  features?: Array<{ title: string; description: string }>;
  process?: { steps?: Array<{ stepNumber?: number | string; title: string; description: string }> };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label?: string; title?: string; href?: string }>;
  availableServices?: Array<{ label?: string; title?: string; href?: string }>;
  parentService?: { title?: string; href?: string } | string;
  parentArea?: { title?: string; href?: string } | string;
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  [key: string]: unknown;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/")) return null;
  if (url.includes("localhost")) return null;
  return url;
}

function linkText(item: { label?: string; title?: string }): string {
  return item.label || item.title || "";
}

function parentTitle(p: ServiceData["parentService"]): { title: string; href?: string } | null {
  if (!p) return null;
  if (typeof p === "string") return { title: p };
  if (typeof p === "object" && p.title) return { title: p.title, href: (p as { href?: string }).href };
  return null;
}

function synthesizeSections(data: ServiceData): ServiceSection[] {
  const sections: ServiceSection[] = [];
  const overview = Array.isArray(data.overview) ? data.overview : [];
  if (overview.length > 0) {
    sections.push({ id: "overview", eyebrow: "Overview", heading: data.seoMetadata?.firstH2 || `Why Northwell for ${data.title ?? "This Service"}`, paragraphs: overview });
  }
  const features = Array.isArray(data.features) ? data.features : [];
  if (features.length > 0) {
    sections.push({
      id: "capabilities",
      eyebrow: "Capabilities",
      heading: "Core Capabilities",
      paragraphs: features.map((f) => `${f.title}: ${f.description}`),
      bullets: features.map((f) => `${f.title} — ${f.description}`),
    });
  }
  const steps = data.process?.steps ?? [];
  if (steps.length > 0) {
    sections.push({
      id: "process",
      eyebrow: "Process",
      heading: "Our Production Workflow",
      paragraphs: steps.map((s) => `Step ${s.stepNumber ?? ""} — ${s.title}: ${s.description}`),
      bullets: steps.map((s) => `${s.stepNumber ?? ""}. ${s.title} — ${s.description}`),
    });
  }
  return sections;
}

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const title = data.title || "Precision Manufacturing Services";
  const hero = data.hero ?? {};
  const headline = hero.headline || title;
  const subheadline = hero.subheadline || "";
  const ctaText = hero.ctaText || "Request a Quote";
  const ctaLink = hero.ctaLink || "/contact";
  const sections: ServiceSection[] =
    Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : synthesizeSections(data);
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parent = parentTitle(data.parentService);
  const area = parentTitle(data.parentArea);
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const imageUrl = safeImage(data.featuredImageUrl);
  const closing = data.cta ?? {};

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(29,78,216,0.35), transparent 60%)" }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-neutral-300">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-neutral-100">{title}</span>
          </nav>
          {data.category ? (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-neutral-200">
              <Factory className="h-3.5 w-3.5" aria-hidden="true" /> {data.category}
            </p>
          ) : null}
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-3xl">{headline}</h1>
          {subheadline ? <p className="mt-5 max-w-2xl text-lg text-neutral-200">{subheadline}</p> : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={ctaLink || "/contact"}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 font-semibold text-[var(--primary-foreground)] hover:bg-blue-700 transition-colors"
            >
              {ctaText} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Send Engineering Drawings
            </Link>
          </div>
          {imageUrl ? (
            <div className="mt-12 rounded-lg overflow-hidden border border-white/10">
              <img src={imageUrl} alt={`${title} at Northwell Precision Manufacturing`} loading="eager" decoding="sync" className="w-full h-64 md:h-96 object-cover" />
            </div>
          ) : null}
        </div>
      </section>

      {/* Chapter rail + sections */}
      <section className="wlr-bg-grid flex-1 max-w-6xl mx-auto w-full px-6 py-16">
        {sections.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr] gap-10">
            <aside className="hidden lg:block">
              <ol className="sticky top-24 space-y-4 border-l border-[var(--border)] pl-4">
                {sections.map((s, i) => (
                  <li key={s.id ?? i}>
                    <a href={`#${s.id ?? `section-${i + 1}`}`} className="group flex items-baseline gap-3 text-sm">
                      <span className="font-mono text-xs text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors line-clamp-2">{s.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
            <div>
              {sections.map((section, i) => {
                const anchor = section.id ?? `section-${i + 1}`;
                const alt = i % 2 === 1;
                return (
                  <article
                    key={anchor}
                    id={anchor}
                    className={`scroll-mt-24 rounded-xl border border-[var(--border)] p-6 md:p-10 mb-10 ${alt ? "bg-[#eef2f7]" : "bg-white"}`}
                  >
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="font-mono text-2xl font-bold text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        {section.eyebrow ? (
                          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)]">{section.eyebrow}</p>
                        ) : null}
                        <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)]">{section.heading}</h2>
                      </div>
                    </div>
                    {section.paragraphs && section.paragraphs.length > 0 ? (
                      <div className="space-y-4 text-[var(--muted-foreground)] leading-relaxed">
                        {section.paragraphs.map((p, pi) => (
                          <p key={pi}>{p}</p>
                        ))}
                      </div>
                    ) : null}
                    {section.stats && section.stats.length > 0 ? (
                      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {section.stats.map((stat, si) => (
                          <div key={si} className="rounded-lg border border-[var(--border)] bg-white p-4 text-center">
                            <p className="text-2xl font-bold text-[var(--primary)]">{stat.value}</p>
                            <p className="mt-1 text-xs text-[var(--muted-foreground)]">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3">
                        {section.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {section.table && (section.table.rows?.length ?? 0) > 0 ? (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full text-sm">
                          {section.table.headers && section.table.headers.length > 0 ? (
                            <thead className="bg-[#0f172a] text-white">
                              <tr>
                                {section.table.headers.map((h, hi) => (
                                  <th key={hi} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>
                                ))}
                              </tr>
                            </thead>
                          ) : null}
                          <tbody className="bg-white text-[var(--foreground)]">
                            {section.table.rows.map((row, ri) => (
                              <tr key={ri} className={ri % 2 === 1 ? "bg-[#f1f5f9]" : ""}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className="px-4 py-3 border-t border-[var(--border)] text-[var(--muted-foreground)]">{cell}</td>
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
        ) : null}

        {/* Contextual cross-links */}
        {(relatedLinks.length > 0 || availableServices.length > 0 || parent || area) ? (
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-white p-6 md:p-8">
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">Explore Related Capabilities</h2>
            <div className="flex flex-wrap gap-3">
              {parent ? (
                <Link href={parent.href || "/services"} className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] hover:bg-blue-700">
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" /> {parent.title}
                </Link>
              ) : null}
              {area ? (
                <Link href={area.href || "/services"} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[#eef2f7]">
                  <Factory className="h-3.5 w-3.5" aria-hidden="true" /> {area.title}
                </Link>
              ) : null}
              {relatedLinks.map((l, i) =>
                linkText(l) ? (
                  <Link key={`rl-${i}`} href={l.href || "/services"} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[#eef2f7]">
                    {linkText(l)}
                  </Link>
                ) : null
              )}
              {availableServices.map((l, i) =>
                linkText(l) ? (
                  <Link key={`as-${i}`} href={l.href || "/services"} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[#eef2f7]">
                    {linkText(l)}
                  </Link>
                ) : null
              )}
            </div>
            {tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((t, i) => (
                  <span key={i} className="rounded bg-[#eef2f7] px-2 py-1 text-xs text-[var(--muted-foreground)]">{t}</span>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* Related services feed */}
      <section className="wlr-bg-grid border-t border-[var(--border)] bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-8">Related Services</h2>
          <DynamicPostFeed postTypeSlug="services" contextual={{ currentSlug: data.slug, tags }} limit={3} />
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section className="max-w-4xl mx-auto w-full px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-lg border border-[var(--border)] bg-white p-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-[var(--foreground)]">
                  {faq.question}
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* Closing CTA band */}
      <section className="wlr-bg-grid relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 70% 80%, rgba(29,78,216,0.3), transparent 60%)" }} aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-blue-400" aria-hidden="true" />
          <h2 className="mt-4 text-2xl md:text-4xl font-bold text-white">{closing.headline || `Start Your ${title} Project Today`}</h2>
          <p className="mt-4 text-neutral-200 max-w-2xl mx-auto">
            {closing.description || "Send us your drawings or specifications and receive a detailed quote with guaranteed production timelines from our engineering team."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={closing.buttonLink || "/contact"}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-8 py-3 font-semibold text-[var(--primary-foreground)] hover:bg-blue-700 transition-colors"
            >
              {closing.buttonText || "Request a Quote"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" data-open-quote={title} className="inline-flex items-center gap-2 rounded-md border border-white/30 px-8 py-3 font-semibold text-white hover:bg-white/10 transition-colors">
              <Timer className="h-4 w-4" aria-hidden="true" /> Fast Turnaround Inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
