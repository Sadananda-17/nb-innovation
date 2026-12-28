"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowLeft,
  FlaskConical,
  Microscope,
  Cog,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Award,
  PhoneCall,
  ChevronDown,
  X,
  Quote,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_TRANSLATIONS, CATEGORY_TRANSLATIONS } from "@/lib/translations-content";
import { FssaiAnimatedSection } from "./FssaiAnimatedSection";
import { FounderSection } from "./FounderSection";
import { GalleryGrid, GalleryItemDTO } from "./GalleryGrid";
import { JourneyInteractive } from "./JourneyInteractive";
import { Packaging3DShowcase } from "./Packaging3DShowcase";
import { Machinery3DGrid, MachineryCardItem } from "./Machinery3DGrid";

gsap.registerPlugin(ScrollTrigger);

interface ServiceSummary {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
}

interface ProductItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

interface CategorySummary {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageUrl: string;
  products: ProductItem[];
}

interface TestingSummary {
  id: string;
  slug: string;
  name: string;
  category: string;
  purpose: string;
  imageUrl: string;
}

interface PortfolioSummary {
  id: string;
  slug: string;
  title: string;
  category: string;
  clientType: string;
  isIllustrative: boolean;
  description: string;
  imageUrl: string;
}

const EXPERIENCE_CARDS = [
  {
    tag: "Startup R&D & Formulation",
    quote:
      "Structured bench-top trials, commercial recipe standardization, and shelf-life planning that help food founders move from kitchen samples to retail-ready batches.",
    author: "Startup & D2C Track",
    role: "100+ Client Projects Guided",
  },
  {
    tag: "FSSAI & Packaging Readiness",
    quote:
      "Clear guidance on FSSAI category alignment, nutrition panels, ingredient declarations, and barrier packaging so new brands launch with confidence.",
    author: "Compliance & Packaging",
    role: "End-to-End Brand Studio",
  },
  {
    tag: "Machinery & Scale-Up",
    quote:
      "Practical manufacturing consultation covering equipment selection, processing parameters, and pilot production workflows tailored to your budget.",
    author: "Manufacturing Advisory",
    role: "Idea-to-Market Ecosystem",
  },
  {
    tag: "Testing & Quality Discipline",
    quote:
      "Analytical evaluation across moisture, Brix, pH, texture, and stability parameters so every batch maintains consistent taste and safety.",
    author: "Quality & Lab Support",
    role: "Science-First Approach",
  },
];

export function HomeClient({
  services,
  categories,
  testingEquipment,
  machinery,
  portfolio,
  gallery,
}: {
  services: ServiceSummary[];
  categories: CategorySummary[];
  testingEquipment: TestingSummary[];
  machinery: MachineryCardItem[];
  portfolio: PortfolioSummary[];
  gallery: GalleryItemDTO[];
}) {
  const { locale, t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    categories[0]?.id || ""
  );
  const [reviewOffset, setReviewOffset] = useState(0);

  const activeCategory = categories.find((c) => c.id === selectedCategoryId);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 16,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
      });

      gsap.to(".marquee-track-left", {
        xPercent: -28,
        ease: "none",
        scrollTrigger: {
          trigger: ".marquee-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(".marquee-track-right", {
        xPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: ".marquee-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.from(".vision-reveal", {
        y: 22,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".vision-section",
          start: "top 90%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const visibleCards = [
    EXPERIENCE_CARDS[reviewOffset % EXPERIENCE_CARDS.length],
    EXPERIENCE_CARDS[(reviewOffset + 1) % EXPERIENCE_CARDS.length],
    EXPERIENCE_CARDS[(reviewOffset + 2) % EXPERIENCE_CARDS.length],
  ];

  return (
    <div ref={rootRef} className="overflow-hidden bg-white text-zinc-900">
      {/* 1. FULL-BLEED CINEMATIC VIDEO HERO */}
      <section className="relative min-h-[88vh] flex items-center bg-[#090B0D] text-white overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/gallery/1.jpeg"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        >
          <source src="/videos/hero-food-innovation.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#090B0D]/85 via-[#090B0D]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0D]/80 via-transparent to-[#090B0D]/30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 relative z-10 w-full">
          <div className="max-w-3xl space-y-6">
            <span className="hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              <span>{t.hero.badge}</span>
            </span>

            <h1 className="hero-stagger text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.06]">
              {t.hero.titleLine1}{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-300">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg font-bold tracking-widest text-amber-300 uppercase">
              {t.hero.tagline}
            </p>

            <p className="hero-stagger text-lg sm:text-xl text-zinc-100 leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-base transition-all shadow-xl shadow-emerald-500/25"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-zinc-400 bg-black/50 backdrop-blur-sm hover:border-emerald-400 text-white font-semibold text-base transition-colors"
              >
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>

            <div className="hero-stagger grid grid-cols-3 gap-6 pt-8 border-t border-zinc-700/80 max-w-xl">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">100+</p>
                <p className="text-xs sm:text-sm text-zinc-200">{t.hero.statClients}</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">15</p>
                <p className="text-xs sm:text-sm text-zinc-200">{t.hero.statServices}</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">10</p>
                <p className="text-xs sm:text-sm text-zinc-200">{t.hero.statCategories}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC SCROLLING WORD MARQUEE (High Contrast on White) */}
      <section className="marquee-section py-8 bg-white border-b border-zinc-200 overflow-hidden select-none">
        <div className="marquee-track-left whitespace-nowrap flex items-center gap-10 text-3xl sm:text-5xl font-extrabold uppercase tracking-wider text-zinc-900">
          <span>FOOD SCIENCE</span>
          <span className="text-emerald-600">&bull;</span>
          <span className="text-zinc-400">RECIPE FORMULATION</span>
          <span className="text-emerald-600">&bull;</span>
          <span>FSSAI COMPLIANCE</span>
          <span className="text-emerald-600">&bull;</span>
          <span className="text-zinc-400">3D PACKAGING</span>
          <span className="text-emerald-600">&bull;</span>
          <span>MACHINERY GUIDANCE</span>
          <span className="text-emerald-600">&bull;</span>
          <span className="text-zinc-400">MARKET LAUNCH</span>
        </div>
        <div className="marquee-track-right -translate-x-24 whitespace-nowrap flex items-center gap-8 text-lg sm:text-2xl font-bold uppercase tracking-widest text-emerald-700 mt-3">
          <span>WHERE FOOD IDEAS BECOME FUTURE BRANDS</span>
          <span>&bull;</span>
          <span>NB INNOVATION</span>
          <span>&bull;</span>
          <span>IDEA TO MARKET UNDER ONE ROOF</span>
          <span>&bull;</span>
          <span>WHERE FOOD IDEAS BECOME FUTURE BRANDS</span>
        </div>
      </section>

      {/* 3. VISION & MISSION EDITORIAL BAND (White + Warm Ivory) */}
      <section className="vision-section py-20 sm:py-24 bg-[#F7F6F2] text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="vision-reveal inline-block text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t.sections.visionTitle}
            </span>
            <h2 className="vision-reveal text-3xl sm:text-4xl font-extrabold text-zinc-950 leading-tight">
              &ldquo;{t.sections.visionQuote}&rdquo;
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="vision-reveal p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm">
              <FlaskConical className="w-7 h-7 text-emerald-600 mb-3" />
              <h3 className="font-bold text-base text-zinc-950">
                {t.sections.visionCard1Title}
              </h3>
              <p className="text-sm text-zinc-700 mt-2 leading-relaxed">
                {t.sections.visionCard1Desc}
              </p>
            </div>
            <div className="vision-reveal p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm">
              <ShieldCheck className="w-7 h-7 text-emerald-600 mb-3" />
              <h3 className="font-bold text-base text-zinc-950">
                {t.sections.visionCard2Title}
              </h3>
              <p className="text-sm text-zinc-700 mt-2 leading-relaxed">
                {t.sections.visionCard2Desc}
              </p>
            </div>
            <div className="vision-reveal p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm">
              <Layers className="w-7 h-7 text-emerald-600 mb-3" />
              <h3 className="font-bold text-base text-zinc-950">
                {t.sections.visionCard3Title}
              </h3>
              <p className="text-sm text-zinc-700 mt-2 leading-relaxed">
                {t.sections.visionCard3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPLETE 15 SERVICES SHOWCASE (Crisp White Background, Large Text) */}
      <section className="services-section py-20 sm:py-24 bg-white text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                15 Specialized Capabilities
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950">
                {t.sections.servicesTitle}
              </h2>
              <p className="text-base sm:text-lg text-zinc-700">
                {t.sections.servicesSubtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 shrink-0"
            >
              <span>{t.sections.servicesViewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, idx) => {
              const tr =
                locale !== "en" ? SERVICE_TRANSLATIONS[s.slug]?.[locale] : null;
              return (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  className="group p-6 rounded-2xl border border-zinc-200 bg-[#FAF9F6] hover:border-emerald-500 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-700">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-zinc-950 mt-2 group-hover:text-emerald-700 transition-colors">
                      {tr?.title || s.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-700 mt-2 leading-relaxed">
                      {tr?.shortDesc || s.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                    <span>{t.sections.servicesExplore}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 10 FOOD PRODUCT CATEGORIES (White Surface) */}
      <section className="py-20 sm:py-24 bg-[#F7F6F2] text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                {t.sections.categoriesHint}
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950">
                {t.sections.categoriesTitle}
              </h2>
              <p className="text-base sm:text-lg text-zinc-700">
                {t.sections.categoriesSubtitle}
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 shrink-0"
            >
              <span>{t.sections.categoriesViewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => {
              const isSelected = cat.id === selectedCategoryId;
              const catTr =
                locale !== "en" ? CATEGORY_TRANSLATIONS[cat.slug]?.[locale] : null;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`text-left group rounded-2xl border overflow-hidden transition-all bg-white ${
                    isSelected
                      ? "border-emerald-600 ring-2 ring-emerald-500/30 shadow-lg"
                      : "border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                    <img
                      src={cat.imageUrl}
                      alt={catTr?.name || cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-1">
                      <h3 className="text-sm sm:text-base font-bold text-zinc-950 line-clamp-1">
                        {catTr?.name || cat.name}
                      </h3>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? "text-emerald-600 rotate-180" : "text-zinc-500"
                        }`}
                      />
                    </div>
                    <p className="text-xs font-semibold text-emerald-700 mt-1">
                      {cat.products.length} Products
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {activeCategory && (
            <div className="rounded-3xl border border-emerald-500/40 bg-white p-6 sm:p-8 space-y-6 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Products Inside {activeCategory.name}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 mt-1">
                    {activeCategory.name}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-700 mt-1 max-w-2xl">
                    {activeCategory.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/categories/${activeCategory.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
                  >
                    <span>Develop in This Category</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setSelectedCategoryId("")}
                    className="p-2.5 rounded-xl border border-zinc-300 text-zinc-600 hover:text-zinc-900"
                    aria-label="Close category products"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeCategory.products.map((prod) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-zinc-200 bg-[#FAF9F6] overflow-hidden"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h4 className="text-base font-bold text-zinc-950">{prod.name}</h4>
                      <p className="text-sm text-zinc-700 mt-1.5 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. INTERACTIVE 11-STAGE IDEA-TO-MARKET JOURNEY (Dark Contrast Band) */}
      <section className="py-20 sm:py-24 bg-[#090B0D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
              End-to-End Roadmap
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
              {t.sections.journeyTitle}
            </h2>
            <p className="text-base sm:text-lg text-zinc-300">
              {t.sections.journeySubtitle}
            </p>
          </div>
          <JourneyInteractive compact />
        </div>
      </section>

      {/* 7. ANIMATED FSSAI COMPLIANCE & TRUST SHOWCASE */}
      <FssaiAnimatedSection />

      {/* 8. TESTING EQUIPMENT & QUALITY ASSURANCE (Clean White Background) */}
      <section className="py-20 sm:py-24 bg-white text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                <Microscope className="w-4 h-4" />
                <span>Scientific Quality Verification</span>
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950">
                {t.sections.testingTitle}
              </h2>
              <p className="text-base sm:text-lg text-zinc-700">
                {t.sections.testingSubtitle}
              </p>
            </div>
            <Link
              href="/testing-equipment"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 shrink-0"
            >
              <span>View All 13 Testing Instruments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testingEquipment.map((eq) => (
              <div
                key={eq.id}
                className="rounded-2xl border border-zinc-200 bg-[#FAF9F6] overflow-hidden hover:border-emerald-500 transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                  <img
                    src={eq.imageUrl}
                    alt={eq.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {eq.category}
                  </span>
                  <h3 className="text-base font-bold text-zinc-950 mt-1">{eq.name}</h3>
                  <p className="text-sm text-zinc-700 mt-1.5 line-clamp-2">
                    {eq.purpose}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REAL-IMAGE 3D PACKAGING STUDIO & 3D FLIPPING MACHINERY */}
      <section className="py-20 sm:py-24 bg-[#090B0D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <Packaging3DShowcase />

          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
                  <Cog className="w-4 h-4" />
                  <span>{t.sections.machineryFlipHint}</span>
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                  {t.sections.machineryTitle}
                </h2>
                <p className="text-base sm:text-lg text-zinc-300">
                  {t.sections.machinerySubtitle}
                </p>
              </div>
              <Link
                href="/machinery"
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 shrink-0"
              >
                <span>View All 12 Machines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <Machinery3DGrid machinery={machinery} />
          </div>
        </div>
      </section>

      {/* 10. MEET OUR FOUNDER — NANDAN BANDAL */}
      <FounderSection />

      {/* 11. CLIENT COLLABORATION & FEEDBACK HIGHLIGHTS CAROUSEL (White Background, Foodsure-Inspired Card Style) */}
      <section className="py-20 sm:py-24 bg-white text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                100+ Clients &amp; Startup Collaborations
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950">
                How Founders Partner With NB INNOVATION
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setReviewOffset(
                    (o) => (o - 1 + EXPERIENCE_CARDS.length) % EXPERIENCE_CARDS.length
                  )
                }
                className="p-3 rounded-full bg-zinc-900 hover:bg-emerald-600 text-white transition-colors"
                aria-label="Previous highlight"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setReviewOffset((o) => (o + 1) % EXPERIENCE_CARDS.length)
                }
                className="p-3 rounded-full bg-zinc-900 hover:bg-emerald-600 text-white transition-colors"
                aria-label="Next highlight"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleCards.map((card) => (
              <div
                key={card.tag}
                className="p-8 rounded-3xl bg-[#FAF8F4] border border-zinc-200 shadow-sm flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <Quote className="w-8 h-8 text-emerald-600" />
                  <p className="text-base text-zinc-800 leading-relaxed">
                    {card.quote}
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-200">
                  <p className="font-bold text-base text-zinc-950">{card.author}</p>
                  <p className="text-sm text-emerald-700 font-medium">{card.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. PORTFOLIO & SHERYIANS-STYLE 3-IMAGE GALLERY */}
      <section className="py-20 sm:py-24 bg-[#090B0D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
                  Development Showcases
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                  {t.sections.portfolioTitle}
                </h2>
                <p className="text-base text-zinc-300 max-w-2xl">
                  {t.sections.portfolioSubtitle}
                </p>
              </div>
              <Link
                href="/portfolio"
                className="text-sm font-bold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolio.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900 relative">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    {p.isIllustrative && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 border border-zinc-700 text-xs font-medium text-amber-300">
                        Illustrative Concept
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-semibold text-emerald-400">
                        {p.category}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1">
                        {p.title}
                      </h3>
                      <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400 hover:text-emerald-300 pt-2"
                    >
                      <span>Develop a Similar Product</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 pt-6 border-t border-zinc-800/80">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
                  Visual Archive
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                  {t.sections.galleryTitle}
                </h2>
                <p className="text-base text-zinc-300 max-w-2xl">
                  {t.sections.gallerySubtitle}
                </p>
              </div>
              <Link
                href="/gallery"
                className="text-sm font-bold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <GalleryGrid
              items={gallery.filter((g) => g.category === "Lab & Studio").slice(0, 3)}
              variant="staggered3"
            />
          </div>
        </div>
      </section>

      {/* 13. WHY CHOOSE US + FINAL CTA (Crisp White Section) */}
      <section className="py-20 sm:py-24 bg-white text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t.sections.trustTitle}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950">
              {t.sections.whyTitle}
            </h2>
            <p className="text-base text-zinc-700">{t.sections.trustSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.sections.whyPoints.map((point) => (
              <div
                key={point}
                className="p-6 rounded-2xl border border-zinc-200 bg-[#FAF9F6] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-base font-semibold text-zinc-900 leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-emerald-500/40 bg-zinc-950 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Free Expert Consultation</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {t.sections.ctaTitle}
              </h2>
              <p className="text-base sm:text-lg text-zinc-200 max-w-xl">
                {t.sections.ctaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-base transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t.sections.ctaButton}</span>
              </Link>
              <a
                href="https://wa.me/918762784848"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border border-zinc-700 hover:border-emerald-400 text-white font-semibold text-base transition-colors"
              >
                <span>WhatsApp +91 8762784848</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
