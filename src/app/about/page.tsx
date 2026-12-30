import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FounderSection } from "@/components/FounderSection";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CheckCircle2, Compass, Target, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Food Tech, R&D & White-Label Consultancy in Karnataka",
  description:
    "Meet Founder Nandan Bandal and NB INNOVATION (FoodLabX) in Karnataka, India—helping food startups & brands with food R&D, white-label manufacturing, FSSAI labelling & packaging.",
  path: "/about",
  keywords: [
    "About NB INNOVATION",
    "Nandan Bandal FoodLabX",
    "food tech consultancy Karnataka",
    "white label food partner India",
    "food R&D studio Bengaluru",
  ],
  image: "/images/founder/nandan-bandal.jpg",
});

export default function AboutPage() {
  return (
    <div className="bg-[#090B0D]">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About NB INNOVATION", path: "/about" },
        ])}
      />
      {/* Header */}
      <section className="py-20 sm:py-24 border-b border-zinc-800/80 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_60%)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            About NB INNOVATION
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Turning Food Ideas Into Real Products and Meaningful Brands.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            NB INNOVATION exists to make food innovation accessible, scientific,
            and commercially achievable—bringing R&amp;D, recipe formulation,
            testing, machinery guidance, FSSAI labelling, packaging, and launch
            strategy under one trusted roof.
          </p>
        </div>
      </section>

      {/* Vision, Mission, Goal */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-7 rounded-3xl border border-zinc-800 bg-[#111418] space-y-3">
          <Compass className="w-6 h-6 text-emerald-400" />
          <h2 className="text-xl font-bold text-white">Our Central Vision</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Make food innovation easier, more accessible, professional and
            achievable by bringing the complete journey of food product
            development under one roof.
          </p>
        </div>
        <div className="p-7 rounded-3xl border border-zinc-800 bg-[#111418] space-y-3">
          <Target className="w-6 h-6 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Our Mission</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            To support food entrepreneurs, restaurants, startups, and
            manufacturers at every stage—from their first idea to a
            professionally developed, market-ready food brand.
          </p>
        </div>
        <div className="p-7 rounded-3xl border border-zinc-800 bg-[#111418] space-y-3">
          <Sparkles className="w-6 h-6 text-emerald-400" />
          <h2 className="text-xl font-bold text-white">Our Goal</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            To become a reliable innovation partner for food businesses by
            combining creativity, food science, technology, quality, branding,
            and practical business understanding.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <FounderSection />

      {/* Our Approach & Expertise */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Our Expertise
          </span>
          <h2 className="text-3xl font-bold text-white">
            Multidisciplinary Food-Tech &amp; Brand Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "Food Science & Commercial R&D",
            "Recipe & Clean-Label Formulation",
            "Ingredient Sourcing & Cost Optimization",
            "Thermal, Extrusion & Processing Guidance",
            "Analytical Testing & Shelf-Life Support",
            "Machinery Selection & Scale-Up Readiness",
            "Packaging Barrier & Structural Design",
            "FSSAI Labelling & Compliance Support",
            "Brand Identity, Positioning & Launch",
          ].map((item) => (
            <div
              key={item}
              className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-sm font-medium text-zinc-200">{item}</span>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-colors"
          >
            <span>Start Your Project With NB INNOVATION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
