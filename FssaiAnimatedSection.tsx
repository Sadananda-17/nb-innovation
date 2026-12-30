"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  FileCheck2,
  Scale,
  Tag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const FSSAI_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Registration & License Readiness",
    desc: "Structured guidance on Basic, State, or Central FSSAI category alignment before you launch.",
  },
  {
    icon: Tag,
    title: "Front & Back-of-Pack Labelling",
    desc: "Proper ingredient sequencing, veg/non-veg symbols, allergen declarations, and batch/date coding.",
  },
  {
    icon: Scale,
    title: "Nutrition Panel Structuring",
    desc: "Accurate per-100g & per-serve nutritional table formatting aligned with Indian food labelling norms.",
  },
  {
    icon: FileCheck2,
    title: "Retail & Marketplace Credibility",
    desc: "Compliant packaging unlocks modern trade, quick-commerce, and D2C buyer trust from day one.",
  },
];

export function FssaiAnimatedSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
} = {}) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const HeadingTag = headingAs;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fssai-reveal", {
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
      });

      gsap.from(".fssai-progress-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 bg-[#FAF8F4] text-zinc-900 border-y border-zinc-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="fssai-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/40 bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-[0.18em]">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>{t.sections.fssaiBadge}</span>
            </div>

            <HeadingTag className="fssai-reveal text-3xl sm:text-5xl font-extrabold text-zinc-950 leading-tight">
              {t.sections.fssaiTitle}
            </HeadingTag>

            <div className="fssai-progress-line h-1 w-32 bg-gradient-to-r from-amber-500 to-emerald-600 rounded-full" />

            <p className="fssai-reveal text-zinc-700 text-base sm:text-lg leading-relaxed max-w-2xl">
              {t.sections.fssaiSubtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {FSSAI_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="fssai-reveal p-5 rounded-2xl border border-zinc-200 bg-white hover:border-emerald-500 transition-colors shadow-sm"
                  >
                    <Icon className="w-6 h-6 text-amber-600 mb-2.5" />
                    <h3 className="text-base font-bold text-zinc-950 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="fssai-reveal flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/fssai"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-colors"
              >
                <span>Explore FSSAI Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=food-labelling-support"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-zinc-300 bg-white hover:border-emerald-600 text-zinc-900 text-sm font-semibold transition-colors"
              >
                <span>Request Labelling Review</span>
              </Link>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5 fssai-reveal">
            <div className="relative rounded-3xl border border-zinc-200 bg-white p-5 shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100">
                <img
                  src="/images/fssai/1.jpeg"
                  alt="FSSAI Food Safety, White-Label Labelling and Compliance Guidance"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-4 p-4 rounded-2xl bg-[#FAF8F4] border border-zinc-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Why FSSAI Matters
                  </span>
                  <span className="text-xs text-amber-700 font-bold">
                    Trust Multiplier
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-zinc-800">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Essential for Amazon, Flipkart, Blinkit &amp; retail shelves</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Prevents costly packaging reprints &amp; compliance penalties</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Signals food safety discipline to distributors &amp; buyers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
