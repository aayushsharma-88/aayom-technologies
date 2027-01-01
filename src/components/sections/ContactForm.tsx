"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { getActiveServices } from "@/config/services";
import { siteConfig } from "@/config/site";

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  website: string; // Honeypot field for spam protection
}

const initialFormState: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  description: "",
  website: "",
};

const budgetOptions = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $3,500",
  "$3,500 – $7,500",
  "$7,500+",
  "Not sure yet — Let's discuss",
];

export function ContactForm() {
  const activeServices = getActiveServices();
  const [form, setForm] = useState<FormState>(initialFormState);
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const validateClient = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!form.service) {
      errors.service = "Please select a required service.";
    }

    if (!form.budget) {
      errors.budget = "Please select an estimated project budget.";
    }

    if (!form.description.trim() || form.description.trim().length < 15) {
      errors.description = "Please describe your project (at least 15 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const sendViaNetlifyForms = async (): Promise<boolean> => {
    try {
      const payload = new URLSearchParams({
        "form-name": "contact",
        subject: `New Project Inquiry: ${form.service.trim()} — ${form.fullName.trim()}`,
        website: form.website,
        fullName: form.fullName.trim(),
        businessName: form.businessName.trim() || "Not provided",
        email: form.email.trim(),
        phone: form.phone.trim() || "Not provided",
        service: form.service.trim(),
        budget: form.budget.trim(),
        description: form.description.trim(),
      });

      const netlifyResponse = await fetch("/__forms.html", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: payload.toString(),
      });

      return netlifyResponse.ok;
    } catch {
      return false;
    }
  };

  const sendViaFormSubmit = async (): Promise<boolean> => {
    try {
      const fallbackResponse = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.contact.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.fullName.trim(),
            business: form.businessName.trim() || "Not provided",
            email: form.email.trim(),
            phone: form.phone.trim() || "Not provided",
            service: form.service.trim(),
            budget: form.budget.trim(),
            message: form.description.trim(),
            _subject: `New Project Inquiry: ${form.service.trim()} — ${form.fullName.trim()}`,
            _replyto: form.email.trim(),
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!fallbackResponse.ok) {
        return false;
      }

      const fallbackData = await fallbackResponse.json();
      return (
        fallbackData?.success === true || fallbackData?.success === "true"
      );
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!validateClient()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          submittedAt: Date.now(),
          formLoadedAt,
        }),
      });

      const data = await response.json();

      if (response.status === 503 && data?.fallback === "formsubmit") {
        const sent =
          (await sendViaNetlifyForms()) || (await sendViaFormSubmit());
        if (sent) {
          setSubmitStatus({
            type: "success",
            message:
              "Thank you! Your project inquiry has been sent successfully. We will review your requirements and respond shortly.",
          });
          setForm(initialFormState);
          setFieldErrors({});
          return;
        }
        setSubmitStatus({
          type: "error",
          message: `Unable to send your inquiry right now. Please try again or email us directly at ${siteConfig.contact.email}.`,
        });
        return;
      }

      if (!response.ok) {
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            `Unable to send your inquiry right now. You can email us directly at ${siteConfig.contact.email}.`,
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          data.message ||
          "Thank you! Your project inquiry has been sent to AAYOM Technologies.",
      });
      setForm(initialFormState);
      setFieldErrors({});
    } catch {
      setSubmitStatus({
        type: "error",
        message: `Network error while submitting your inquiry. Please email us directly at ${siteConfig.contact.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      name="contact"
      onSubmit={handleSubmit}
      noValidate
      className="surface-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#101B3C]"
          >
            Full Name <span className="text-[#1769F5]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] placeholder:text-[#71809E]/70 focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-semibold text-[#101B3C]"
          >
            Business Name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder="Company or organization"
            className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] placeholder:text-[#71809E]/70 focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[#101B3C]"
          >
            Email Address <span className="text-[#1769F5]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] placeholder:text-[#71809E]/70 focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-[#101B3C]"
          >
            Phone Number <span className="text-xs font-normal text-[#71809E]">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 / International"
            className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] placeholder:text-[#71809E]/70 focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="service"
            className="block text-sm font-semibold text-[#101B3C]"
          >
            Required Service <span className="text-[#1769F5]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition"
          >
            <option value="">Select a service...</option>
            {activeServices.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.service}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-semibold text-[#101B3C]"
          >
            Project Budget <span className="text-[#1769F5]">*</span>
          </label>
          <select
            id="budget"
            name="budget"
            required
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition"
          >
            <option value="">Select estimated budget...</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.budget && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.budget}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-[#101B3C]"
        >
          Project Description <span className="text-[#1769F5]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about your goals, timeline, and what you would like to build..."
          className="mt-2 w-full rounded-xl border border-[#1769F5]/20 bg-white px-4 py-3 text-sm text-[#101B3C] placeholder:text-[#71809E]/70 focus:border-[#1769F5] focus:outline-none focus:ring-2 focus:ring-[#1769F5]/20 transition resize-y"
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {fieldErrors.description}
          </p>
        )}
      </div>

      {submitStatus && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-2xl p-4 text-sm ${
            submitStatus.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-900"
              : "bg-red-50 border border-red-200 text-red-900"
          }`}
        >
          {submitStatus.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          )}
          <p className="leading-relaxed">{submitStatus.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#1769F5] to-[#2454FF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1769F5]/25 transition-all duration-200 hover:shadow-xl hover:shadow-[#1769F5]/30 hover:-translate-y-0.5 disabled:opacity-65 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Inquiry...
          </>
        ) : (
          <>
            Send Project Inquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
