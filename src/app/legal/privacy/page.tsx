import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How NB INNOVATION (FoodLabX) protects the confidentiality of your food product ideas, formulations, and contact details.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-zinc-300 text-sm leading-relaxed">
        <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        <p>
          NB INNOVATION respects the confidentiality of your food product ideas,
          formulations, business plans, and personal contact information.
        </p>
        <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
        <p>
          When you submit an enquiry, register for a client account, or use our
          assistant, we collect only the details you provide (such as name,
          email, mobile number, brand name, and project description).
        </p>
        <h2 className="text-lg font-semibold text-white">2. How We Use Information</h2>
        <p>
          Your information is used strictly to evaluate your project enquiry,
          deliver consultation and product development updates, and manage your
          client portal experience. We never sell client data to third parties.
        </p>
        <h2 className="text-lg font-semibold text-white">3. Security &amp; Contact</h2>
        <p>
          Passwords are hashed using industry-standard bcrypt, and sessions use
          HTTP-only cookies. For privacy requests, contact{" "}
          <span className="text-emerald-400">nandanbandal123@gmail.com</span>.
        </p>
      </div>
    </div>
  );
}
