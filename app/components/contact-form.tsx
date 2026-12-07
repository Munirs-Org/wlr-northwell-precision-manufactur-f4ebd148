"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  GeneratedImage_a53_contact__contact_form_1,
  GeneratedImage_a53_contact__contact_form_2,
} from "../../components/generated-assets";
import { Phone, Mail, MapPin, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [item, setItem] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") || params.get("model") || params.get("order") || params.get("subject");
    if (prefill) setItem(prefill);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      setError("Please fill in your name, email, and project details.");
      setSubmitted(false);
      return;
    }
    setError("");
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setSubmitted(true);
      form.reset();
      setItem("");
    }, 700);
  }

  return (
    <section id="contact-form" className="w-full bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Quote request form card (left, wider) */}
          <div className="col-span-12 min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl">
              Contact Northwell Precision Manufacturing
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-600">
              Send drawings, tolerances, and quantities. Our quoting engineers reply within one
              business day.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-8"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="min-w-0">
                  <Label htmlFor="cf-name">Full name</Label>
                  <Input
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Doe"
                    className="mt-1.5 min-w-0 border-[#cbd5e1] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                  />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="cf-company">Company</Label>
                  <Input
                    id="cf-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name"
                    className="mt-1.5 min-w-0 border-[#cbd5e1] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                  />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="cf-email">Work email</Label>
                  <Input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="mt-1.5 min-w-0 border-[#cbd5e1] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                  />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="cf-phone">Phone</Label>
                  <Input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (555) 000-0000"
                    className="mt-1.5 min-w-0 border-[#cbd5e1] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                  />
                </div>
                <div className="min-w-0 md:col-span-2">
                  <Label htmlFor="cf-item">Project or part reference</Label>
                  <Input
                    id="cf-item"
                    name="item"
                    type="text"
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                    placeholder="e.g. CNC milling, 6061-T6 brackets, 500 units"
                    className="mt-1.5 min-w-0 border-[#cbd5e1] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                  />
                </div>
                <div className="min-w-0 md:col-span-2">
                  <Label htmlFor="cf-message">Project details</Label>
                  <Textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Materials, tolerances, quantities, and target timeline."
                    className="mt-1.5 min-w-0 border-[#cbd5e1] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  disabled={pending}
                  className="whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 text-[var(--primary-foreground)] hover:bg-[#1e40af]"
                >
                  {pending ? (
                    <>
                      <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" />
                      Submitting
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </Button>
                <p className="text-sm text-slate-500">
                  We reply within one business day.
                </p>
              </div>

              <div aria-live="polite" className="mt-4">
                {error && (
                  <p className="text-sm font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}
                {submitted && !error && (
                  <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                    Request received. A quoting engineer will contact you shortly.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Verified contact details panel (right) */}
          <div className="col-span-12 lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-[#cbd5e1] bg-white">
              <div className="flex gap-5 p-6 md:p-8">
                <div className="hidden min-h-[160px] min-w-[120px] flex-1 overflow-hidden rounded-lg border border-[#e2e8f0] sm:block">
                  <GeneratedImage_a53_contact__contact_form_1 className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold tracking-tight text-[#0f172a]">
                    Direct contact
                  </h3>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                        <Phone aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0f172a]">Phone</p>
                        <a
                          href="tel:+16145550142"
                          className="text-sm tabular-nums text-slate-600 hover:text-[#1d4ed8]"
                        >
                          +1 (614) 555-0142
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                        <Mail aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0f172a]">Email</p>
                        <a
                          href="mailto:contact@northwellprecision.com"
                          className="break-words text-sm text-slate-600 hover:text-[#1d4ed8]"
                        >
                          contact@northwellprecision.com
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#1d4ed8]">
                        <MapPin aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0f172a]">Service area</p>
                        <p className="text-sm text-slate-600">
                          Central Ohio HQ, Columbus. Serving Cleveland, Cincinnati, Dayton,
                          Indianapolis, Detroit, Pittsburgh, Chicago, and customers nationwide
                          across the United States.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="h-32 w-full overflow-hidden border-t border-[#e2e8f0]">
                <GeneratedImage_a53_contact__contact_form_2 className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
