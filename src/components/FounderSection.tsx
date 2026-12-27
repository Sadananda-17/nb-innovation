"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Quote, Award } from "lucide-react";
import { InstagramIcon } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { FOUNDER_TRANSLATIONS } from "@/lib/translations-content";

export function FounderSection() {
  const { locale, t } = useLanguage();
  const fText = FOUNDER_TRANSLATIONS[locale];

  return (
    <section className="py-20 sm:py-28 bg-[#F7F6F2] text-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-transparent to-amber-400/25 blur-xl" />
              <div className="relative rounded-3xl overflow-hidden border border-zinc-200 bg-white shadow-2xl">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/founder/nandan-bandal.jpg"
                    alt="Nandan Bandal — Founder of NB INNOVATION"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 bg-zinc-950 text-white flex items-center justify-between">
                  <div>
                    <p className="font-bold text-base">Nandan Bandal</p>
                    <p className="text-xs text-emerald-400">{t.sections.founderRole}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    <span>100+ Clients</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
              {t.sections.founderTitle}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 leading-tight">
              Nandan Bandal
            </h2>

            <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
              {fText.bio1}
            </p>

            <p className="text-base text-zinc-600 leading-relaxed">
              {fText.bio2}
            </p>

            <blockquote className="relative pl-5 border-l-4 border-emerald-600 py-1">
              <Quote className="w-5 h-5 text-emerald-600 mb-1" />
              <p className="text-lg sm:text-xl font-semibold text-zinc-900 italic">
                &ldquo;{fText.quote}&rdquo;
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://wa.me/918762784848"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: +91 8762784848</span>
              </a>
              <a
                href="mailto:nandanbandal123@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-800 text-xs font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-700" />
                <span>nandanbandal123@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-800 text-xs font-semibold transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-emerald-700" />
                <span>@foodtechx.33</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Book 1-on-1 Consultation</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
