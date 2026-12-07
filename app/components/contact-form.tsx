"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import {
  GeneratedImage_a53_contact__contact_form_1,
  GeneratedImage_a53_contact__contact_form_2,
} from "../../components/generated-assets";

const inputClasses =
  "w-full min-w-0 rounded-md border border-[#cbd5e1] bg-white px-4 py-3 text-base text-[#0f172a] placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") || params.get("model") || params.get("subject") || "";
    if (prefill) setService(prefill);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setSubmitted(true);
    }, 700);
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
          className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-[#0f172a]"
        >
          Contact Northwell Precision Manufacturing
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          Send drawings, tolerances, and quantities. Our quoting engineers reply
          within one business day.
        </p>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Quote request form card (left, wider) */}
          <div className="col-span-12 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-8"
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
                    placeholder="Jane Doe"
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
                    placeholder="+1 (555) 000-0000"
                    className={`${inputClasses} tabular-nums`}
                  />
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="cf-service"
                    className="mb-1.5 block text-sm font-medium text-[#0f172a]"
                  >
                    Service of interest
                  </label>
                  <select
                    id="cf-service"
                    name="service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className={inputClasses}
                  >
                    <option value="">Select a service</option>
                    <option value="CNC Milling">CNC Milling</option>
                    <option value="CNC Turning">CNC Turning</option>
                    <option value="Precision Machining">
                      Precision Machining
                    </option>
                    <option value="Sheet Metal Fabrication">
                      Sheet Metal Fabrication
                    </option>
                    <option value="Laser Cutting">Laser Cutting</option>
                    <option value="Rapid Prototyping">Rapid Prototyping</option>
                    <option value="Custom Tooling">Custom Tooling</option>
                    <option value="Industrial Component Manufacturing">
                      Industrial Component Manufacturing
                    </option>
                    <option value="Mechanical Assembly">
                      Mechanical Assembly
                    </option>
                    <option value="Reverse Engineering">
                      Reverse Engineering
                    </option>
                    <option value="Surface Finishing">Surface Finishing</option>
                    <option value="Quality Inspection">
                      Quality Inspection
                    </option>
                  </select>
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
                    placeholder="Materials, tolerances, quantities, and target timelines."
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {pending ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden />
                  )}
                  {pending ? "Submitting" : "Submit Request"}
                </button>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-[#1d4ed8] hover:underline"
                >
                  Browse our capabilities
                </Link>
              </div>
              <p aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm">
                {submitted ? (
                  <span className="inline-flex items-center gap-2 font-medium text-[#1d4ed8]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    Request received. A quoting engineer will reply within one
                    business day.
                  </span>
                ) : null}
              </p>
            </form>
          </div>

          {/* Verified contact details panel (right) */}
          <div className="col-span-12 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white">
              <div className="relative h-44 w-full min-h-[176px]">
                <GeneratedImage_a53_contact__contact_form_1 className="h-full w-full object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-lg font-bold text-[#0f172a]">
                  Direct contact details
                </h3>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                      aria-hidden
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0f172a]">Phone</p>
                      <a
                        href="tel:+16145550142"
                        className="text-sm text-slate-600 tabular-nums hover:text-[#1d4ed8]"
                      >
                        +1 (614) 555-0142
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                      aria-hidden
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0f172a]">Email</p>
                      <a
                        href="mailto:contact@northwellprecision.com"
                        className="text-sm text-slate-600 hover:text-[#1d4ed8]"
                      >
                        contact@northwellprecision.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                      aria-hidden
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0f172a]">
                        Service areas
                      </p>
                      <p className="text-sm text-slate-600">
                        Columbus, Cleveland, Cincinnati, Dayton, Indianapolis,
                        Detroit, Pittsburgh, Chicago, and across the United
                        States.
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 h-32 w-full min-h-[128px] overflow-hidden rounded-lg">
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
