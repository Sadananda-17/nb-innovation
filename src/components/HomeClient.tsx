"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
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

const MARQUEE_ROW_1 = [
  {
    badge: "R&D",
    badgeColor: "bg-emerald-600 text-white",
    title: "Food Product R&D",
    subtitle: "Startup & D2C Track",
    quote:
      "Structured bench-top trials and commercial recipe standardization that turn kitchen concepts into repeatable retail products.",
  },
  {
    badge: "FS",
    badgeColor: "bg-amber-600 text-white",
    title: "FSSAI & Labelling Support",
    subtitle: "Regulatory Readiness",
    quote:
      "Clear guidance on FSSAI category alignment, nutrition panels, allergen declarations, and compliant packaging artwork.",
  },
  {
    badge: "PK",
    badgeColor: "bg-zinc-900 text-white",
    title: "3D Packaging & Barrier Specs",
    subtitle: "Brand Studio",
    quote:
      "Moisture and oxygen barrier selection paired with shelf-stopping pouch, jar, and bottle design.",
  },
  {
    badge: "MF",
    badgeColor: "bg-emerald-700 text-white",
    title: "Manufacturing & Scale-Up",
    subtitle: "Production Advisory",
    quote:
      "Practical guidance on machinery sizing, processing parameters, and pilot production workflows.",
  },
];

const MARQUEE_ROW_2 = [
  {
    badge: "QC",
    badgeColor: "bg-amber-700 text-white",
    title: "Testing & Quality Support",
    subtitle: "Analytical Rigor",
    quote:
      "Evaluation across moisture, Brix, pH, texture, and stability parameters so every batch stays consistent.",
  },
  {
    badge: "IN",
    badgeColor: "bg-emerald-600 text-white",
    title: "Ingredient Selection",
    subtitle: "Clean-Label Sourcing",
    quote:
      "Strategic selection of flours, proteins, natural sweeteners, and stabilizers balancing taste and unit cost.",
  },
  {
    badge: "BR",
    badgeColor: "bg-zinc-900 text-white",
    title: "Brand Identity & Positioning",
    subtitle: "Market Differentiation",
    quote:
      "Memorable food brand storytelling, visual identity, and retail pitch readiness built for consumer trust.",
  },
  {
    badge: "LN",
    badgeColor: "bg-emerald-700 text-white",
    title: "Product Launch Support",
    subtitle: "100+ Clients Served",
    quote:
      "Coordinated launch preparation from sample kits and industry expos to marketplace and retail debut.",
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

  const row1Loop = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2Loop = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <div ref={rootRef} className="overflow-hidden bg-white text-zinc-900">
      {/* 1. FULL-BLEED CINEMATIC VIDEO HERO */}
      <section className="relative min-h-[86vh] flex items-center bg-zinc-950 text-white overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 relative z-10 w-full">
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

      {/* 2. KINETIC SCROLLING WORD MARQUEE */}
      <section className="marquee-section py-7 bg-white border-b border-zinc-200 overflow-hidden select-none">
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
        <div className="marquee-track-right -translate-x-24 whitespace-nowrap flex items-center gap-8 text-lg sm:text-2xl font-bold uppercase tracking-widest text-emerald-700 mt-2">
          <span>WHERE FOOD IDEAS BECOME FUTURE BRANDS</span>
          <span>&bull;</span>
          <span>NB INNOVATION</span>
          <span>&bull;</span>
          <span>IDEA TO MARKET UNDER ONE ROOF</span>
          <span>&bull;</span>
          <span>WHERE FOOD IDEAS BECOME FUTURE BRANDS</span>
        </div>
      </section>

      {/* 3. VISION & MISSION EDITORIAL BAND */}
      <section className="vision-section py-16 sm:py-20 bg-[#FAF8F4] text-zinc-900 border-b border-zinc-200">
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

      {/* 4. TWO-COLUMN SERVICES: PRODUCT DEVELOPMENT vs BUSINESS & MARKETING DEVELOPMENT */}
      <section className="py-16 sm:py-20 bg-white text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                Integrated Product &amp; Business Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
                {t.sections.servicesTitle}
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 shrink-0"
            >
              <span>{t.sections.servicesViewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Product Development */}
            <div className="rounded-3xl border border-zinc-200 bg-[#FAF8F4] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Food Science &amp; R&amp;D
                  </span>
                  <h3 className="text-2xl font-extrabold text-zinc-950 mt-0.5">
                    Product Development
                  </h3>
                </div>
                <FlaskConical className="w-6 h-6 text-emerald-700" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {services
                  .filter(
                    (s) =>
                      ![
                        "marketing-consultation",
                        "product-launch-support",
                        "business-consultation",
                      ].includes(s.slug)
                  )
                  .map((s, idx) => {
                    const tr =
                      locale !== "en" ? SERVICE_TRANSLATIONS[s.slug]?.[locale] : null;
                    return (
                      <Link
                        key={s.id}
                        href={`/services/${s.slug}`}
                        className="group px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white hover:border-emerald-600 transition-all flex items-center justify-between gap-2"
                      >
                        <span className="text-xs sm:text-sm font-semibold text-zinc-900 group-hover:text-emerald-700 truncate">
                          {String(idx + 1).padStart(2, "0")}. {tr?.title || s.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      </Link>
                    );
                  })}
              </div>
            </div>

            {/* Right Column: Business & Marketing Development */}
            <div className="rounded-3xl border border-zinc-200 bg-[#FAF8F4] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Led by Pramath Hegde
                  </span>
                  <h3 className="text-2xl font-extrabold text-zinc-950 mt-0.5">
                    Business &amp; Marketing Development
                  </h3>
                </div>
                <Layers className="w-6 h-6 text-amber-600" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { label: "Marketing & Brand Development", href: "/services/branding-and-brand-identity" },
                  { label: "Social Media & Digital Marketing", href: "/services/marketing-consultation" },
                  { label: "Product Costing & Pricing Strategy", href: "/services/business-consultation" },
                  { label: "Business Strategy & Growth Planning", href: "/services/business-consultation" },
                  { label: "Client & Customer Acquisition", href: "/services/marketing-consultation" },
                  { label: "Market Research & Competitor Analysis", href: "/services/marketing-consultation" },
                  { label: "Financial Planning & Profitability Analysis", href: "/services/business-consultation" },
                  { label: "Sales Strategy & Lead Generation", href: "/services/marketing-consultation" },
                  { label: "Go-to-Market Strategy & Product Launch", href: "/services/product-launch-support" },
                ].map((item, idx) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white hover:border-amber-500 transition-all flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-zinc-900 group-hover:text-amber-700 truncate">
                      {String(idx + 1).padStart(2, "0")}. {item.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 10 FOOD PRODUCT CATEGORIES */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4] text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                {t.sections.categoriesHint}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
                {t.sections.categoriesTitle}
              </h2>
              <p className="text-base text-zinc-700">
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
                    className="rounded-2xl border border-zinc-200 bg-[#FAF8F4] overflow-hidden"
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

      {/* 6. INTERACTIVE 11-STAGE IDEA-TO-MARKET JOURNEY (Clean White) */}
      <section className="py-16 sm:py-20 bg-white text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              End-to-End Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
              {t.sections.journeyTitle}
            </h2>
            <p className="text-base text-zinc-700">
              {t.sections.journeySubtitle}
            </p>
          </div>
          <JourneyInteractive compact />
        </div>
      </section>

      {/* 7. ANIMATED FSSAI COMPLIANCE & TRUST SHOWCASE */}
      <FssaiAnimatedSection />

      {/* 8. TESTING EQUIPMENT & QUALITY ASSURANCE */}
      <section className="py-16 sm:py-20 bg-white text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                <Microscope className="w-4 h-4" />
                <span>Scientific Quality Verification</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
                {t.sections.testingTitle}
              </h2>
              <p className="text-base text-zinc-700">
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
                className="rounded-2xl border border-zinc-200 bg-[#FAF8F4] overflow-hidden hover:border-emerald-500 transition-colors"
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
      <section className="py-16 sm:py-20 bg-[#FAF8F4] text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <Packaging3DShowcase />

          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                  <Cog className="w-4 h-4" />
                  <span>{t.sections.machineryFlipHint}</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
                  {t.sections.machineryTitle}
                </h2>
                <p className="text-base text-zinc-700">
                  {t.sections.machinerySubtitle}
                </p>
              </div>
              <Link
                href="/machinery"
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 shrink-0"
              >
                <span>View All 12 Machines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <Machinery3DGrid machinery={machinery} />
          </div>
        </div>
      </section>

      {/* 10. MEET OUR FOUNDER — NANDAN (Clean Card, No Photo, No Surname) */}
      <FounderSection />

      {/* 11. SHERYIANS-STYLE 2-ROW OPPOSITE-MOVING MARQUEE */}
      <section className="py-16 sm:py-20 bg-white text-zinc-900 border-b border-zinc-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 text-center space-y-3">
          <span className="inline-block px-4 py-1 rounded-full border border-zinc-300 bg-[#FAF8F4] text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            100+ Clients &amp; Startup Collaborations
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950">
            We Help Founders Build Market-Ready Food Brands.
          </h2>
        </div>

        {/* Row 1: Moving Left */}
        <div className="relative overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="animate-marquee-left gap-5 px-3">
            {row1Loop.map((card, i) => (
              <div
                key={`r1-${i}`}
                className="w-[320px] sm:w-[370px] shrink-0 p-6 rounded-2xl bg-[#FAF8F4] border border-zinc-200 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${card.badgeColor}`}
                  >
                    {card.badge}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm sm:text-base text-zinc-950 truncate">
                      {card.title}
                    </p>
                    <p className="text-xs text-emerald-700 font-semibold truncate">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
                <div className="border-t border-zinc-200 pt-3">
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {card.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Moving Right */}
        <div className="relative overflow-hidden py-2 mt-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="animate-marquee-right gap-5 px-3">
            {row2Loop.map((card, i) => (
              <div
                key={`r2-${i}`}
                className="w-[320px] sm:w-[370px] shrink-0 p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${card.badgeColor}`}
                  >
                    {card.badge}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm sm:text-base text-zinc-950 truncate">
                      {card.title}
                    </p>
                    <p className="text-xs text-amber-600 font-semibold truncate">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
                <div className="border-t border-zinc-200 pt-3">
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {card.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. PORTFOLIO & SHERYIANS-STYLE 3-IMAGE GALLERY (Clean White) */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4] text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Development Showcases
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
                  {t.sections.portfolioTitle}
                </h2>
                <p className="text-base text-zinc-700 max-w-2xl">
                  {t.sections.portfolioSubtitle}
                </p>
              </div>
              <Link
                href="/portfolio"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-600 inline-flex items-center gap-1.5"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolio.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-zinc-200 bg-white overflow-hidden flex flex-col shadow-sm"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 relative">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    {p.isIllustrative && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-zinc-300 text-xs font-semibold text-amber-700">
                        Illustrative Concept
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-bold text-emerald-700">
                        {p.category}
                      </span>
                      <h3 className="text-lg font-bold text-zinc-950 mt-1">
                        {p.title}
                      </h3>
                      <p className="text-sm text-zinc-700 mt-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-600 pt-2"
                    >
                      <span>Develop a Similar Product</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 pt-6 border-t border-zinc-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Visual Archive
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
                  {t.sections.galleryTitle}
                </h2>
                <p className="text-base text-zinc-700 max-w-2xl">
                  {t.sections.gallerySubtitle}
                </p>
              </div>
              <Link
                href="/gallery"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-600 inline-flex items-center gap-1.5"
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

      {/* 13. WHY CHOOSE US + FINAL CTA */}
      <section className="py-16 sm:py-20 bg-white text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t.sections.trustTitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950">
              {t.sections.whyTitle}
            </h2>
            <p className="text-base text-zinc-700">{t.sections.trustSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.sections.whyPoints.map((point) => (
              <div
                key={point}
                className="p-6 rounded-2xl border border-zinc-200 bg-[#FAF8F4] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-base font-semibold text-zinc-900 leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-[#FAF8F4] to-amber-50 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Free Expert Consultation</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-950">
                {t.sections.ctaTitle}
              </h2>
              <p className="text-base sm:text-lg text-zinc-700 max-w-xl">
                {t.sections.ctaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t.sections.ctaButton}</span>
              </Link>
              <a
                href="https://wa.me/918762784848"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border border-zinc-300 bg-white hover:border-emerald-600 text-zinc-900 font-semibold text-base transition-colors"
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
