import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms of use and advisory scope for NB INNOVATION (FoodLabX) food R&D, white-label, and FSSAI consultancy services.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-zinc-300 text-sm leading-relaxed">
        <h1 className="text-3xl font-bold text-white">Terms &amp; Conditions</h1>
        <p>
          By accessing the NB INNOVATION website and client portal, you agree to
          these terms of use.
        </p>
        <h2 className="text-lg font-semibold text-white">1. Advisory &amp; R&amp;D Scope</h2>
        <p>
          All food R&amp;D, formulation, machinery guidance, and FSSAI labelling
          support are governed by the formal project proposal agreed between
          NB INNOVATION and the client.
        </p>
        <h2 className="text-lg font-semibold text-white">2. Regulatory Disclaimers</h2>
        <p>
          NB INNOVATION assists with compliance preparation and label
          structuring. Official FSSAI licenses and statutory approvals remain
          subject to the Food Safety and Standards Authority of India.
        </p>
      </div>
    </div>
  );
}
