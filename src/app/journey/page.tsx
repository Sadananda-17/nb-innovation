import React from "react";
import type { Metadata } from "next";
import { JourneyInteractive } from "@/components/JourneyInteractive";
import { JOURNEY_STAGES } from "@/lib/journey-data";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "11-Stage Food Idea-to-Market & White-Label Launch Journey",
  description:
    "Follow NB INNOVATION (FoodLabX)'s 11-stage roadmap from food idea and R&D to white-label manufacturing, FSSAI labelling, packaging, and retail launch in Karnataka & India.",
  path: "/journey",
  keywords: [
    "food product launch roadmap India",
    "food idea to market Karnataka",
    "white label food brand launch stages",
    "food R&D to manufacturing process India",
  ],
});

export default function JourneyPage() {
  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "11-Stage Journey", path: "/journey" },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Idea-to-Market Ecosystem
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            From First Food Idea to Market-Ready Brand
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Explore every milestone of our 11-stage product development pathway.
            Each stage is designed to eliminate guesswork and protect your
            investment.
          </p>
        </div>

        <JourneyInteractive />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-6">
          {JOURNEY_STAGES.map((s) => (
            <div
              key={s.step}
              className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2"
            >
              <span className="text-xs font-mono font-bold text-emerald-400">
                STAGE {s.step}
              </span>
              <h3 className="text-base font-bold text-white">{s.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
