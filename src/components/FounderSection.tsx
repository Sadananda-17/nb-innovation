"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  Quote,
  Award,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { InstagramIcon } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { FOUNDER_TRANSLATIONS } from "@/lib/translations-content";

export function FounderSection() {
  const { locale, t } = useLanguage();
  const fText = FOUNDER_TRANSLATIONS[locale];

  return (
    <section className="py-20 sm:py-24 bg-[#FAF8F4] text-zinc-900 border-y border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            Leadership &amp; Department Heads
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
            Meet the Team Driving NB INNOVATION
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Founder — Nandan (No Photo, No Surname) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-3xl border border-zinc-200 bg-white p-7 sm:p-10 shadow-sm flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                    {t.sections.founderTitle}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 mt-1">
                    Nandan
                  </h3>
                  <p className="text-sm font-semibold text-zinc-600 mt-1">
                    {t.sections.founderRole}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>100+ Clients Served</span>
                </div>
              </div>

              <p className="text-base text-zinc-700 leading-relaxed">
                {fText.bio1}
              </p>

              <p className="text-base text-zinc-700 leading-relaxed">
                {fText.bio2}
              </p>

              <blockquote className="relative pl-5 border-l-4 border-emerald-600 py-2 bg-[#FAF8F4] rounded-r-2xl pr-5">
                <Quote className="w-5 h-5 text-emerald-600 mb-1" />
                <p className="text-base sm:text-lg font-semibold text-zinc-900 italic">
                  &ldquo;{fText.quote}&rdquo;
                </p>
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href="https://wa.me/918762784848"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: +91 8762784848</span>
              </a>
              <a
                href="mailto:nandanbandal123@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-700" />
                <span>nandanbandal123@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900 text-xs sm:text-sm font-semibold transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-emerald-700" />
                <span>@foodtechx.33</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Book 1-on-1 Consultation</span>
              </Link>
            </div>
          </motion.div>

          {/* Right: Head of Marketing & Business Development — Pramath Hegde */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl border border-zinc-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                <img
                  src="/images/team/pramath-hegde.jpg"
                  alt="Pramath Hegde — Head of Marketing & Business Development"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
                    Head of Marketing &amp; Business Development
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 mt-1">
                    Pramath Hegde
                  </h3>
                  <p className="text-sm font-semibold text-zinc-600 mt-0.5">
                    Business Development Consultant
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-zinc-200 text-sm">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-zinc-900">
                        Indian Institute of Management (IIM) Ranchi
                      </p>
                      <p className="text-xs text-zinc-600">
                        Investment Banking &amp; Capital Markets
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-zinc-900">
                        MBA &ndash; Finance &amp; Business Analytics
                      </p>
                      <p className="text-xs text-zinc-600">
                        RV Institute of Management, Bengaluru
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-zinc-900">
                        Professional Experience
                      </p>
                      <p className="text-xs text-zinc-600">
                        Ernst &amp; Young Global Delivery Services (EY GDS)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6">
              <Link
                href="/contact?service=marketing-consultation"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-950 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Consult on Business &amp; Marketing Strategy</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
