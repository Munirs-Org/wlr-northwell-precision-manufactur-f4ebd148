"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Loader2 } from "lucide-react";
import {
  GeneratedImage_a53_contact__contact_form_1,
  GeneratedImage_a53_contact__contact_form_2,
} from "../../components/generated-assets";

const inputClasses =
  "w-full min-w-0 rounded-md border border-[#cbd5e1] bg-white px-4 py-3 text-base text-[#0f172a] placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [item, setItem] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") || params.get("model") || params.get("subject") || "";
    if (prefill) setItem(prefill);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error");
      return;
    }
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setStatus("success");
      form.reset();
      setItem("");
    }, 900);
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
          Get in touch
        </p>
        <h2
          id="contact-form-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl"
        >
          Contact Northwell Precision Manufacturing
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          Send drawings, tolerances, and quantities. Our quoting engineers reply
          within one business day.
        </p>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Quote request form card (left, wider) */}
          <div className="col-span-1 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-10"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="cf-name"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Full name
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={inputClasses}
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="cf-company"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Company
                  </label>
                  <input
                    id="cf-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name"
                    className={inputClasses}
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="cf-email"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Email
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={inputClasses}
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="cf-phone"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Phone
                  </label>
                  <input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (___) ___-____"
                    className={`${inputClasses} tabular-nums`}
                  />
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="cf-item"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Service or part of interest
                  </label>
                  <input
                    id="cf-item"
                    name="item"
                    type="text"
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                    placeholder="e.g. CNC milling, rapid prototyping"
                    className={inputClasses}
                  />
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="cf-message"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Project details
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Materials, tolerances, quantities, and target timeline"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-8 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 disabled:opacity-60"
                >
                  {pending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Submitting
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </button>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-[#1d4ed8] underline-offset-4 hover:underline"
                >
                  Browse our capabilities
                </Link>
              </div>

              <p aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm">
                {status === "success" && (
                  <span className="inline-flex items-center gap-2 font-medium text-green-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    Request received. A quoting engineer will reply within one
                    business day.
                  </span>
                )}
                {status === "error" && (
                  <span className="font-medium text-red-700">
                    Please complete the required fields and try again.
                  </span>
                )}
              </p>
            </form>
          </div>

          {/* Verified contact details panel (right) */}
          <div className="col-span-1 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white">
              <div className="relative h-44 w-full min-h-[120px]">
                <GeneratedImage_a53_contact__contact_form_1 className="h-full w-full object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-lg font-bold text-[#0f172a]">
                  Direct contact details
                </h3>
                <ul className="mt-5 space-y-5">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                      <Phone className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#0f172a]">
                        Phone
                      </span>
                      <a
                        href="tel:+16145550142"
                        className="block text-sm tabular-nums text-slate-600 hover:text-[#1d4ed8]"
                      >
                        +1 (614) 555-0142
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                      <Mail className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#0f172a]">
                        Email
                      </span>
                      <a
                        href="mailto:contact@northwellprecision.com"
                        className="block break-words text-sm text-slate-600 hover:text-[#1d4ed8]"
                      >
                        contact@northwellprecision.com
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                      <MapPin className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#0f172a]">
                        Location
                      </span>
                      <span className="block text-sm text-slate-600">
                        Central Ohio HQ, Columbus
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                      <Clock className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#0f172a]">
                        Response time
                      </span>
                      <span className="block text-sm text-slate-600">
                        Quotes returned within one business day
                      </span>
                    </span>
                  </li>
                </ul>
                <div className="mt-8 h-32 w-full overflow-hidden rounded-lg">
                  <GeneratedImage_a53_contact__contact_form_2 className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
