"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

interface OptionItem {
  slug: string;
  label: string;
}

export function ContactForm({
  services,
  categories,
  defaultService = "",
  defaultCategory = "",
}: {
  services: OptionItem[];
  categories: OptionItem[];
  defaultService?: string;
  defaultCategory?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    brandName: "",
    businessType: "Startup / Entrepreneur",
    serviceSlug: defaultService,
    categorySlug: defaultCategory,
    description: "",
    requirements: "",
    consultationMethod: "Video Call",
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        setSuccess(true);
        setForm({
          name: "",
          email: "",
          mobile: "",
          brandName: "",
          businessType: "Startup / Entrepreneur",
          serviceSlug: "",
          categorySlug: "",
          description: "",
          requirements: "",
          consultationMethod: "Video Call",
        });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="p-8 rounded-3xl border border-emerald-500/40 bg-emerald-500/10 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
        <h3 className="text-2xl font-bold text-white">
          Enquiry Received Successfully!
        </h3>
        <p className="text-sm text-zinc-300 max-w-md mx-auto">
          Thank you for reaching out to NB INNOVATION. Your project brief has
          been saved in our system and Nandan Bandal&apos;s team will connect
          with you shortly.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="px-5 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-xs"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-3xl border border-zinc-800 bg-[#111418] space-y-5"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-white">
          Book a Free Expert Consultation
        </h2>
        <p className="text-xs text-zinc-400">
          Share your food product idea or brand requirement below.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Full Name *
          </label>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@brand.com"
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Mobile / WhatsApp Number *
          </label>
          <input
            required
            type="tel"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Company / Brand Name
          </label>
          <input
            type="text"
            value={form.brandName}
            onChange={(e) => setForm({ ...form, brandName: e.target.value })}
            placeholder="Optional or proposed brand name"
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Business Type
          </label>
          <select
            value={form.businessType}
            onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          >
            <option>Startup / Entrepreneur</option>
            <option>Individual with Food Idea</option>
            <option>Restaurant / Cloud Kitchen</option>
            <option>Established Food Brand</option>
            <option>Food Manufacturer</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Preferred Consultation Method
          </label>
          <select
            value={form.consultationMethod}
            onChange={(e) =>
              setForm({ ...form, consultationMethod: e.target.value })
            }
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          >
            <option>Video Call</option>
            <option>Phone Call</option>
            <option>WhatsApp Discussion</option>
            <option>Email Brief</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Interested Service
          </label>
          <select
            value={form.serviceSlug}
            onChange={(e) => setForm({ ...form, serviceSlug: e.target.value })}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="">Select a service...</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Product Category
          </label>
          <select
            value={form.categorySlug}
            onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="">Select a category...</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-zinc-300 mb-1.5">
          Project Description *
        </label>
        <textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Describe your food product idea, target market, or formulation challenge..."
          className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-zinc-300 mb-1.5">
          Expected Requirements (Optional)
        </label>
        <input
          type="text"
          value={form.requirements}
          onChange={(e) => setForm({ ...form, requirements: e.target.value })}
          placeholder="e.g., Recipe + Shelf-life testing + FSSAI label + Pouch design"
          className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 font-bold text-sm transition-colors"
      >
        {submitting ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
        <span>{submitting ? "Submitting..." : "Submit Free Consultation Request"}</span>
      </button>
    </form>
  );
}
