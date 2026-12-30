import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "Cookie and session storage policy for NB INNOVATION (FoodLabX) website and client portal.",
  path: "/legal/cookies",
});

export default function CookiesPage() {
  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-zinc-300 text-sm leading-relaxed">
        <h1 className="text-3xl font-bold text-white">Cookie Policy</h1>
        <p>
          NB INNOVATION uses strictly necessary HTTP-only session cookies to
          authenticate client and admin portal users securely, along with local
          language preference storage (English, Hindi, Kannada).
        </p>
      </div>
    </div>
  );
}
