import React from "react";
import { FssaiAnimatedSection } from "@/components/FssaiAnimatedSection";

export const metadata = {
  title: "FSSAI Compliance & Labelling Support",
  description:
    "Build instant consumer and retail trust with FSSAI registration readiness, nutritional panel structuring, and compliant food labelling.",
};

export default function FssaiPage() {
  return (
    <div className="bg-[#090B0D]">
      <FssaiAnimatedSection />
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <h2 className="text-2xl font-bold text-white">
          Important Compliance Note
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          NB INNOVATION provides practical guidance on FSSAI registration
          preparation, category classification, ingredient declarations,
          allergen warnings, and nutritional label structuring. Official FSSAI
          licenses and regulatory approvals are issued solely by the Food
          Safety and Standards Authority of India (FSSAI) upon formal
          application and verification.
        </p>
      </section>
    </div>
  );
}
