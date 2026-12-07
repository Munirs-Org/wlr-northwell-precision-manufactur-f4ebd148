"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Loader2 } from "lucide-react";
import {
  GeneratedImage_a53_contact__contact_form_1,
  GeneratedImage_a53_contact__contact_form_2,
} from "../../components/generated-assets";

const inputClasses =
  "w-full min-w-0 rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("model") || params.get("order") || params.get("subject");
    if (item) {
      setForm((prev) => ({
        ...prev,
        service: item,
        message: prev.message || `I would like a quote for: ${item}`,
      }));
    }
  }, []);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setStatus("success");
    }, 700);
  }

  return (
    <section id="contact-form" className="w-full bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Get in touch</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
          Contact Northwell Precision Manufacturing
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          Send drawings, tolerances, and quantities. Our quoting engineers reply within one business day.
        </p>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Quote request form card (left, wider) */}
          <div className="col-span-12 lg:col-span-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-xl border border-slate-200 bg-white p-6 md:p-8"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-slate-900">
                    Full name
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Jane Doe"
                    className={inputClasses}
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-slate-900">
                    Work email
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    placeholder="jane@company.com"
                    className={inputClasses}
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-medium text-slate-900">
                    Phone
                  </label>
                  <input
                    id="cf-phone"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+1 (555) 000-0000"
                    className={`${inputClasses} tabular-nums`}
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="cf-service" className="mb-1.5 block text-sm font-medium text-slate-900">
                    Service needed
                  </label>
                  <select
                    id="cf-service"
                    value={form.service}
                    onChange={update("service")}
                    className={inputClasses}
                  >
                    <option value="">Select a service</option>
                    <option value="CNC Milling">CNC Milling</option>
                    <option value="CNC Turning">CNC Turning</option>
                    <option value="Precision Machining">Precision Machining</option>
                    <option value="Sheet Metal Fabrication">Sheet Metal Fabrication</option>
                    <option value="Laser Cutting">Laser Cutting</option>
                    <option value="Rapid Prototyping">Rapid Prototyping</option>
                    <option value="Custom Tooling">Custom Tooling</option>
                    <option value="Industrial Component Manufacturing">Industrial Component Manufacturing</option>
                    <option value="Mechanical Assembly">Mechanical Assembly</option>
                    <option value="Reverse Engineering">Reverse Engineering</option>
                    <option value="Surface Finishing">Surface Finishing</option>
                    <option value="Quality Inspection">Quality Inspection</option>
                  </select>
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-slate-900">
                    Project details
                  </label>
                  <textarea
                    id="cf-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Materials, tolerances, quantities, and target timeline."
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-[#14161a] transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-60"
                >
                  {pending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Submitting
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </button>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline"
                >
                  Browse our capabilities
                </Link>
              </div>

              <div aria-live="polite" className="mt-4 min-h-[1.5rem]">
                {status === "success" && (
                  <p className="flex items-center gap-2 text-sm font-medium text-green-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Request received. A quoting engineer will reply within one business day.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-red-700">
                    Please complete your name, work email, and project details before submitting.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Verified contact details panel (right) */}
          <div className="col-span-12 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative h-44 w-full min-h-[176px]">
                <GeneratedImage_a53_contact__contact_form_1 className="h-full w-full object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-lg font-bold tracking-tight text-slate-900">Direct contact</h3>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Phone</p>
                      <a
                        href="tel:+16145550142"
                        className="text-sm tabular-nums text-slate-600 underline-offset-4 hover:underline"
                      >
                        +1 (614) 555-0142
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Email</p>
                      <a
                        href="mailto:contact@northwellprecision.com"
                        className="text-sm text-slate-600 underline-offset-4 hover:underline"
                      >
                        contact@northwellprecision.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Headquarters</p>
                      <p className="text-sm text-slate-600">Central Ohio HQ, Columbus, Ohio</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Response time</p>
                      <p className="text-sm text-slate-600">Quotes returned within one business day</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 h-32 w-full overflow-hidden rounded-lg">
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
