"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  GeneratedImage_a53_contact__contact_form_1,
  GeneratedImage_a53_contact__contact_form_2,
} from "../../components/generated-assets";

const details = [
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (614) 555-0142",
    tabular: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@northwellprecision.com",
    tabular: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Central Ohio HQ, Columbus",
    tabular: false,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within one business day",
    tabular: false,
  },
];

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [subject, setSubject] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("subject") || params.get("item") || params.get("model") || "";
    if (prefill) setSubject(prefill);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setPending(true);
    setStatus("idle");
    window.setTimeout(() => {
      setPending(false);
      setStatus("success");
      form.reset();
      setSubject("");
    }, 900);
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Get in touch
          </p>
          <h2
            id="contact-form-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
          >
            Contact Northwell Precision Manufacturing
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Send drawings, tolerances, and quantities. Our quoting engineers
            reply within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Quote request form card (left, wider) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 md:p-8">
              <form onSubmit={handleSubmit} noValidate={false} className="min-w-0">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="min-w-0">
                    <Label htmlFor="cf-name">Full Name</Label>
                    <Input
                      id="cf-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      className="mt-2 min-w-0"
                    />
                  </div>
                  <div className="min-w-0">
                    <Label htmlFor="cf-company">Company</Label>
                    <Input
                      id="cf-company"
                      name="company"
                      autoComplete="organization"
                      placeholder="Company name"
                      className="mt-2 min-w-0"
                    />
                  </div>
                  <div className="min-w-0">
                    <Label htmlFor="cf-email">Email</Label>
                    <Input
                      id="cf-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="mt-2 min-w-0"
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
                      className="mt-2 min-w-0 tabular-nums"
                    />
                  </div>
                  <div className="min-w-0 md:col-span-2">
                    <Label htmlFor="cf-subject">Project Subject</Label>
                    <Input
                      id="cf-subject"
                      name="subject"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      placeholder="e.g. CNC milling, 316L stainless, 500 units"
                      className="mt-2 min-w-0"
                    />
                  </div>
                  <div className="min-w-0 md:col-span-2">
                    <Label htmlFor="cf-message">Project Details</Label>
                    <Textarea
                      id="cf-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Materials, tolerances, quantities, and target timelines."
                      className="mt-2 min-w-0"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button
                    type="submit"
                    disabled={pending}
                    className="whitespace-nowrap shrink-0 bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-blue-800"
                  >
                    {pending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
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
                  {status === "success" && (
                    <p className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      Request received. A quoting engineer will contact you
                      within one business day.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      Something went wrong. Please call +1 (614) 555-0142 and we
                      will help directly.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Verified contact details panel (right) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-surface p-6 md:p-8">
              <div className="flex min-h-[160px] items-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                <GeneratedImage_a53_contact__contact_form_1 className="h-full w-full object-cover" />
              </div>

              <ul className="mt-6 space-y-5">
                {details.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-700">
                      <item.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                        {item.label}
                      </span>
                      <span
                        className={`mt-1 block break-words text-base font-medium text-slate-900 ${
                          item.tabular ? "tabular-nums" : ""
                        }`}
                      >
                        {item.value}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 h-32 overflow-hidden rounded-lg border border-slate-200 bg-white">
                <GeneratedImage_a53_contact__contact_form_2 className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
