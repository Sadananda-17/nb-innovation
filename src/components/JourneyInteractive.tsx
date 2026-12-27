"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { JOURNEY_STAGES } from "@/lib/journey-data";
import { useLanguage } from "@/context/LanguageContext";
import { JOURNEY_TRANSLATIONS } from "@/lib/translations-content";

gsap.registerPlugin(ScrollTrigger);

export function JourneyInteractive({ compact = false }: { compact?: boolean }) {
  const { locale } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const baseStage = JOURNEY_STAGES[activeIdx];
  const locStage = locale !== "en" ? JOURNEY_TRANSLATIONS[locale]?.[activeIdx] : null;
  const current = {
    ...baseStage,
    title: locStage?.title || baseStage.title,
    summary: locStage?.summary || baseStage.summary,
    detail: locStage?.detail || baseStage.detail,
  };
  const progress = ((activeIdx + 1) / JOURNEY_STAGES.length) * 100;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".journey-animate", {
        y: 16,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 92%",
          once: true,
        },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="space-y-8">
      {/* Progress Bar */}
      <div className="journey-animate space-y-2">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>
            Stage <strong className="text-emerald-400">{current.step}</strong> of 11
          </span>
          <span>{Math.round(progress)}% to Market-Ready</span>
        </div>
        <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 via-emerald-300 to-amber-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Stage Pills */}
      <div className="journey-animate flex gap-2 overflow-x-auto pb-2">
        {JOURNEY_STAGES.map((stage, idx) => {
          const stTitle =
            (locale !== "en" ? JOURNEY_TRANSLATIONS[locale]?.[idx]?.title : null) ||
            stage.title;
          return (
            <button
              key={stage.step}
              onClick={() => setActiveIdx(idx)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeIdx === idx
                  ? "bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20"
                  : "bg-zinc-900/80 text-zinc-300 border-zinc-800 hover:border-zinc-700"
              }`}
            >
              {stage.step}. {stTitle}
            </button>
          );
        })}
      </div>

      {/* Active Stage Showcase */}
      <motion.div
        key={current.step}
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="journey-animate grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-zinc-800 bg-[#111418] p-6 sm:p-8"
      >
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            STAGE {current.step}
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            {current.title}
          </h3>
          <p className="text-base font-medium text-emerald-300">
            {current.summary}
          </p>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {current.detail}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {activeIdx < JOURNEY_STAGES.length - 1 ? (
              <button
                onClick={() => setActiveIdx((i) => i + 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-colors"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Market-Ready Brand Achieved</span>
              </div>
            )}
            {compact ? (
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700 hover:border-emerald-400 text-zinc-200 text-xs font-medium"
              >
                <span>Full 11-Stage Experience</span>
              </Link>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700 hover:border-emerald-400 text-zinc-200 text-xs font-medium"
              >
                <span>Start Stage 01 With Us</span>
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
