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
    <section className="py-20 sm:py-24 bg-[#FAF8F4] text-zinc-900 border-y border-zinc-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-zinc-200 bg-white p-8 sm:p-12 shadow-sm space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6">
            <div>
              <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                {t.sections.founderTitle}
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 mt-1">
                Nandan
              </h2>
              <p className="text-sm font-semibold text-zinc-600 mt-1">
                {t.sections.founderRole}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>100+ Clients Served</span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            {fText.bio1}
          </p>

          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            {fText.bio2}
          </p>

          <blockquote className="relative pl-5 border-l-4 border-emerald-600 py-2 bg-[#FAF8F4] rounded-r-2xl pr-5">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: +91 8762784848</span>
            </a>
            <a
              href="mailto:nandanbandal123@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900 text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 text-emerald-700" />
              <span>nandanbandal123@gmail.com</span>
            </a>
            <a
              href="https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900 text-sm font-semibold transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-emerald-700" />
              <span>@foodtechx.33</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Book 1-on-1 Consultation</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
