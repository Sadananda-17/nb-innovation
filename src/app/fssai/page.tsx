import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FssaiAnimatedSection } from "@/components/FssaiAnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

const FSSAI_FAQS = [
  {
    question:
      "What does FSSAI food labelling compliance include for packaged foods in Karnataka & India?",
    answer:
      "FSSAI food labelling requires accurate product naming, descending-order ingredient declarations, FSSAI logo and license number placement, nutritional facts per 100g/serving, allergen warnings, veg/non-veg symbols, net quantity, batch/lot code, manufacturing and best-before dates, and compliant nutrition or health claims.",
  },
  {
    question:
      "Do you help food startups in Karnataka prepare FSSAI registration and state/central license documentation?",
    answer:
      "Yes. NB INNOVATION (FoodLabX) assists food entrepreneurs, cloud kitchens, D2C brands, and manufacturers across Bengaluru, Mysuru, Hubballi-Dharwad, Belagavi, Mangaluru, and pan-India with FSSAI category classification, basic/state/central license readiness, and label review before printing.",
  },
  {
    question:
      "Can you generate nutritional information panels and verify packaging artwork before mass printing?",
    answer:
      "Yes. We structure compliant nutritional panels backed by formulation data and analytical lab testing (moisture, protein, fat, carbohydrates, sugar, sodium, shelf-life) and review your pouch, jar, or box artwork so you avoid costly packaging reprints or retail rejections.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "FSSAI Food Labelling & White-Label Compliance in Karnataka",
  description:
    "Expert FSSAI food labelling, nutrition facts panels, white-label & private-label packaging compliance, allergen declarations, and FSSAI registration support in Karnataka & India.",
  path: "/fssai",
  keywords: [
    "food labeling in Karnataka",
    "FSSAI food labelling consultant Karnataka",
    "FSSAI compliance Bengaluru",
    "white label food packaging compliance India",
    "private label FSSAI labelling India",
    "nutritional facts label FSSAI India",
    "FSSAI registration support Karnataka",
    "NB INNOVATION FSSAI",
    "FoodLabX",
  ],
  image: "/images/fssai/1.jpeg",
});

export default function FssaiPage() {
  return (
    <div className="bg-[#090B0D]">
      <JsonLd
        data={buildServiceJsonLd({
          name: "FSSAI Food Labelling & Regulatory Compliance Support in Karnataka, India",
          description:
            "End-to-end FSSAI food labelling, nutritional table structuring, ingredient & allergen compliance, and license preparation for food brands in Karnataka and India.",
          path: "/fssai",
          serviceType: "FSSAI Food Labelling & Compliance Consultancy",
        })}
      />
      <JsonLd data={buildFaqJsonLd(FSSAI_FAQS)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FSSAI Food Labelling & Compliance", path: "/fssai" },
        ])}
      />

      <FssaiAnimatedSection headingAs="h1" />

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            FSSAI Food Labelling FAQs (Karnataka &amp; India)
          </h2>
          <div className="space-y-4">
            {FSSAI_FAQS.map((faq) => (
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

        <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-3">
          <h2 className="text-xl font-bold text-white">
            Important Compliance Note
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            NB INNOVATION (FoodLabX) provides practical guidance on FSSAI
            registration preparation, category classification, ingredient
            declarations, allergen warnings, and nutritional label structuring
            across Karnataka and India. Official FSSAI licenses and regulatory
            approvals are issued solely by the Food Safety and Standards
            Authority of India (FSSAI) upon formal application and verification.
          </p>
          <div className="pt-2">
            <Link
              href="/contact?service=food-labelling-support"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-colors"
            >
              Get FSSAI Food Labelling Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
