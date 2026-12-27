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

export function FssaiAnimatedSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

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
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#090B0D] border-y border-zinc-800/80 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08),transparent_55%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="fssai-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-[11px] font-semibold uppercase tracking-[0.18em]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.sections.fssaiBadge}</span>
            </div>

            <h2 className="fssai-reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {t.sections.fssaiTitle}
            </h2>

            <div className="fssai-progress-line h-1 w-28 bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full" />

            <p className="fssai-reveal text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {t.sections.fssaiSubtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {FSSAI_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="fssai-reveal p-4 rounded-2xl border border-zinc-800 bg-[#111418]/90 hover:border-emerald-500/40 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-amber-400 mb-2.5" />
                    <h3 className="text-sm font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="fssai-reveal flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/fssai"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-sm transition-colors"
              >
                <span>Explore FSSAI Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=food-labelling-support"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-700 hover:border-emerald-400 text-white text-sm font-medium transition-colors"
              >
                <span>Request Labelling Review</span>
              </Link>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5 fssai-reveal">
            <div className="relative rounded-3xl border border-zinc-800 bg-[#111418] p-4 shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-900">
                <img
                  src="/images/fssai/1.jpeg"
                  alt="FSSAI Food Safety and Compliance Guidance"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-4 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Why FSSAI Matters
                  </span>
                  <span className="text-[11px] text-amber-300 font-medium">
                    Trust Multiplier
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Essential for Amazon, Flipkart, Blinkit &amp; retail shelves</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Prevents costly packaging reprints &amp; compliance penalties</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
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
