import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Package,
  ShieldCheck,
  Sparkles,
  MapPin,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  KARNATAKA_CITIES,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

const WHITE_LABEL_FAQS = [
  {
    question:
      "How does white-label and private-label food manufacturing work in Karnataka & India?",
    answer:
      "In white-label or private-label food manufacturing, your food brand launches commercial retail products under your own brand name and packaging without building a factory from scratch. NB INNOVATION (FoodLabX) handles recipe formulation or customization, shelf-life validation, contract manufacturer (co-packer) alignment, FSSAI marketer & manufacturer labelling compliance, and print-ready packaging design.",
  },
  {
    question:
      "Which food products can I launch as a white-label brand with NB INNOVATION?",
    answer:
      "We support white-label and private-label food product development across 10 major verticals: Kurkure, extruded puffs & chips; fruit juices, protein shakes & RTD beverages; frozen parathas, frozen snacks & IQF ready meals; millet health mixes & protein powders; pickles, chutneys & tomato ketchup; biscuits, cookies & chocolates; instant dosa/idli mixes, noodles & soup powders; masala powders & snack seasonings; flavoured milk & dairy alternatives; and jaggery/stevia sweeteners.",
  },
  {
    question:
      "Do you support FSSAI labelling for white-label / third-party manufactured foods?",
    answer:
      "Yes. White-label products in India require accurate 'Marketed By' and 'Manufactured By' FSSAI license declarations, descending-order ingredient lists, allergen warnings, veg/non-veg symbols, and per-100g nutritional facts tables. We review and structure your entire packaging artwork before mass printing.",
  },
  {
    question:
      "Can startups in Bengaluru, Mysuru, Hubballi, Belagavi & Mangaluru start with low MOQs?",
    answer:
      "Yes. We help food startups, D2C founders, and cloud kitchens across Karnataka and pan-India plan realistic unit economics, pilot batch trials, and co-packing workflows so you can validate retail and quick-commerce demand without excessive upfront capex.",
  },
  {
    question:
      "What is the difference between white-label food products and custom food R&D?",
    answer:
      "White-label uses proven commercial product architectures tailored to your brand identity and packaging for faster launch, while custom Food R&D builds an exclusive, proprietary recipe from scratch. NB INNOVATION supports both models—and helps you transition from contract manufacturing to your own food processing plant as you scale.",
  },
];

const WHITE_LABEL_CATEGORIES = [
  {
    title: "White-Label Kurkure, Puffs & Savoury Snacks",
    slug: "snacks",
    desc: "Extruded kurkure-style snacks, roasted millet puffs, potato & banana chips with custom masala coatings and nitrogen-flushed barrier pouches.",
  },
  {
    title: "White-Label Fruit Juices & RTD Beverages",
    slug: "beverages",
    desc: "Mango, guava, mixed fruit juices, protein shakes, and botanical RTD beverages engineered for Brix-acid balance, pasteurization stability & PET bottling.",
  },
  {
    title: "White-Label Frozen Parathas, Meals & IQF Snacks",
    slug: "frozen-foods",
    desc: "Flaky frozen layered parathas, frozen appetizer snacks, and IQF ready meals formulated for freeze-thaw resilience and freezer-grade packaging.",
  },
  {
    title: "White-Label Millet Mixes & Protein Powders",
    slug: "functional-foods",
    desc: "High-protein whey & plant blends, sprouted ragi & millet health mixes, and fortified nutrition foods with FSSAI-compliant nutrition claims.",
  },
  {
    title: "White-Label Pickles, Chutneys & Ketchup",
    slug: "pickles-and-sauces",
    desc: "Regional mango & lemon pickles, gourmet chutneys, dips, and tomato ketchup stabilized for pH, water activity (Aw), and ambient shelf life.",
  },
  {
    title: "White-Label Spices, Masala & Instant Mixes",
    slug: "spices-and-seasonings",
    desc: "Aroma-locked regional masala powders, snack seasonings, instant dosa/idli batter mixes, soup powders, and non-fried millet noodles.",
  },
  {
    title: "White-Label Bakery, Cookies & Chocolates",
    slug: "bakery-products",
    desc: "Millet cookies, multigrain biscuits, tempered artisanal chocolates, and traditional sweets designed for modern trade and gifting.",
  },
  {
    title: "White-Label Dairy, Flavoured Milk & Sweeteners",
    slug: "dairy-alternatives",
    desc: "Sterilized flavoured milk, plant-based milks, free-flowing jaggery powder, stevia blends, and sugar-free confectionery.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Product & Category Selection",
    desc: "Align your target market, margin structure, and product format across snacks, juices, frozen foods, millet mixes, or condiments.",
  },
  {
    step: "02",
    title: "R&D, Formulation & Sample Trials",
    desc: "Standardize taste, texture, nutrition, and shelf-life parameters with lab trials and analytical QC checks.",
  },
  {
    step: "03",
    title: "Contract Manufacturing & Co-Packer Alignment",
    desc: "Match commercial batch workflows, processing parameters, machinery requirements, and scale-up SOPs.",
  },
  {
    step: "04",
    title: "FSSAI White-Label Compliance & Packaging",
    desc: "Structure Marketed-By/Manufactured-By FSSAI labels, nutrition facts tables, dielines, and print-ready artwork.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "White Label & Private Label Food Manufacturing in India & Karnataka",
  description:
    "White-label, private-label & contract food manufacturing consultancy in India & Karnataka: Kurkure & snacks, fruit juices, frozen parathas & meals, millet mixes, protein, spices, FSSAI labelling & packaging by NB INNOVATION (FoodLabX).",
  path: "/white-label-food-manufacturing",
  image: "/images/gallery/3.jpeg",
  keywords: [
    "white label and private label food manufacturing in India",
    "best white labelling services in India",
    "best white labelling manufacturers in Karnataka",
    "white label food manufacturers in Karnataka",
    "white label food manufacturing India",
    "private label food manufacturers India",
    "private label contract food manufacturer India",
    "third party food manufacturing Karnataka",
    "contract food manufacturing consultant Bengaluru",
    "white label snacks and kurkure manufacturer India",
    "white label fruit juice and RTD beverage manufacturer India",
    "white label frozen food and paratha manufacturer Karnataka",
    "white label millet health mix and protein powder India",
    "white label spices pickles sauces manufacturer Karnataka",
    "FSSAI white label food labelling India",
    "NB INNOVATION FoodLabX",
  ],
});

export default function WhiteLabelFoodManufacturingPage() {
  return (
    <div className="bg-[#090B0D] text-zinc-200">
      <JsonLd
        data={buildServiceJsonLd({
          name: "White-Label & Private-Label Food Manufacturing Consultancy in Karnataka, India",
          description:
            "End-to-end white-label, private-label, and third-party contract food manufacturing consultancy in Karnataka & India covering recipe R&D, co-packer readiness, FSSAI labelling, and packaging across snacks, kurkure, juices, frozen foods, millet mixes, spices, and bakery.",
          path: "/white-label-food-manufacturing",
          serviceType: "White-Label & Private-Label Food Manufacturing Consultancy",
        })}
      />
      <JsonLd data={buildFaqJsonLd(WHITE_LABEL_FAQS)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          {
            name: "White-Label Food Manufacturing",
            path: "/white-label-food-manufacturing",
          },
        ])}
      />

      {/* Hero */}
      <section className="py-16 sm:py-24 border-b border-zinc-800/80 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.14),transparent_60%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-[0.18em]">
              <Factory className="w-4 h-4" />
              <span>India &amp; Karnataka White-Label Partner</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              White Label &amp; Private Label Food Manufacturing in India &amp;
              Karnataka
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              <strong className="text-white">NB INNOVATION (FoodLabX)</strong>{" "}
              helps food startups, D2C brands, and retailers across{" "}
              <strong className="text-emerald-300">
                India and Karnataka (Bengaluru, Mysuru, Hubballi-Dharwad,
                Belagavi, Mangaluru, Mumbai, Delhi-NCR, Hyderabad, Pune &amp;
                Chennai)
              </strong>{" "}
              launch commercial white-label &amp; private-label food products
              without building a factory first—covering recipe R&amp;D, contract
              manufacturing alignment, FSSAI labelling, shelf-life testing, and
              retail packaging.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact?service=manufacturing-consultation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-colors"
              >
                <span>Book Free White-Label Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/guides/white-label-food-brand-india"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-zinc-700 hover:border-emerald-500 text-white font-semibold text-sm transition-colors"
              >
                <span>Read Complete India Guide</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
              <img
                src="/images/gallery/3.jpeg"
                alt="White Label and Private Label Food Manufacturing and Retail Packaging in India — NB INNOVATION (FoodLabX)"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Overview / Featured Snippet Comparison Table */}
      <section className="py-14 sm:py-16 border-b border-zinc-800/80 bg-[#0C0F13]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-4xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              White-Label vs Private-Label vs Custom Food R&amp;D
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Difference Between White-Label, Private-Label &amp; Contract Food
              Manufacturing in India
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              In white-label food manufacturing, your brand puts its own name
              and FSSAI-compliant packaging on a proven commercial food product
              for rapid launch. In private-label and custom Food R&amp;D, NB
              INNOVATION develops or customizes an exclusive formulation tailored
              to your taste, nutrition, and price targets.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#111418]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/80">
                  <th scope="col" className="px-4 py-3.5 font-bold text-emerald-300">
                    Feature
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-emerald-300">
                    White-Label Manufacturing
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-emerald-300">
                    Private-Label Manufacturing
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-emerald-300">
                    Custom Food R&amp;D + Co-Packing
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-white">
                    Recipe / Formulation
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Ready, market-tested formula
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Modified flavour, spice, or nutrition
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    100% original commercial R&amp;D
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-white">
                    IP / Formula Ownership
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Manufacturer retains formula
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Contractually restricted to your brand
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Brand owns full recipe dossier &amp; SOP
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-white">
                    Launch Timeline
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Fastest (3–6 weeks)
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Moderate (6–10 weeks)
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Structured (8–14 weeks with trials)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-white">
                    FSSAI Labelling
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Marketed By + Manufactured By FSSAI
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Marketed By + Manufactured By FSSAI
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Custom nutrition &amp; health claims
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-white">
                    Best Products
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Spices, millet mixes, chips, pickles
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Kurkure, fruit juices, frozen parathas, cookies
                  </td>
                  <td className="px-4 py-3.5 text-zinc-300">
                    Protein drinks, functional &amp; clean-label D2C
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Product Categories for White Labelling */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            White-Label Product Verticals
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Food Categories Ready for White-Label &amp; Private-Label Launch
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Whether you are launching extruded kurkure snacks, cold-pressed or
            RTD fruit juices, frozen parathas and IQF appetizers, millet health
            mixes, protein powders, pickles, sauces, or masala blends—we bring
            food science, contract manufacturing readiness, and FSSAI labelling
            together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHITE_LABEL_CATEGORIES.map((item) => (
            <Link
              key={item.title}
              href={`/categories/${item.slug}`}
              className="group p-6 rounded-2xl border border-zinc-800 bg-[#111418] hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <span>View Products &amp; R&amp;D</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4-Step White Label Launch Process */}
      <section className="py-16 sm:py-20 border-y border-zinc-800/80 bg-[#0D1014]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              End-to-End Execution
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              How We Take Your White-Label Food Brand From Idea to Retail Shelf
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-3"
              >
                <span className="text-xs font-mono font-bold text-emerald-400">
                  STEP {s.step}
                </span>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            <div className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  FSSAI Marketer &amp; Manufacturer Compliance
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Compliant nutrition tables, ingredient ordering, allergen
                  declarations, and FSSAI artwork review.
                </p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] flex items-start gap-3">
              <Package className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  Shelf-Ready Packaging &amp; Barrier Specs
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Moisture/oxygen barrier film selection, pouches, PET bottles,
                  jars, and print-ready dielines.
                </p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  Testing, Shelf-Life &amp; Plant Scale-Up
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Analytical QC (moisture, pH, Brix, fat, protein, texture) and
                  machinery guidance when you scale in-house.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            White-Label &amp; Private-Label Food Manufacturing FAQs (Karnataka
            &amp; India)
          </h2>
          <div className="space-y-4">
            {WHITE_LABEL_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2"
              >
                <h3 className="text-base font-bold text-white">
                  {faq.question}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Karnataka Cities & Final CTA */}
        <div className="p-7 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/50 to-[#111418] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <MapPin className="w-4 h-4" />
              <span>Serving Karnataka &amp; Pan-India Food Brands</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300">
              {KARNATAKA_CITIES.join(" • ")} • Pan-India Online &amp; Lab
              Support
            </p>
          </div>
          <Link
            href="/contact?service=manufacturing-consultation"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shrink-0 transition-colors"
          >
            <span>Start Your White-Label Brand</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
