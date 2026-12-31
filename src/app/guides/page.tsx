import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SEO_GUIDES } from "@/lib/guides-data";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Food Brand Labelling, White-Label & Food R&D Guides in India",
  description:
    "Practical guides for Indian food startups & brands by NB INNOVATION (FoodLabX): FSSAI food brand labelling rules, white-label manufacturing for snacks, juices & frozen foods, and commercial food R&D.",
  path: "/guides",
  keywords: [
    "best food brand labelling guide India",
    "FSSAI labelling checklist India",
    "how to start white label food brand India",
    "food product R&D shelf life guide India",
    "NB INNOVATION FoodLabX guides",
  ],
});

export default function GuidesHubPage() {
  return (
    <div className="bg-[#090B0D] py-16 sm:py-24 text-zinc-200">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Food-Tech Guides", path: "/guides" },
        ])}
      />
      <JsonLd
        data={buildItemListJsonLd({
          name: "NB INNOVATION Food Brand Labelling, White-Label & R&D Guides (India)",
          path: "/guides",
          items: SEO_GUIDES.map((g) => ({
            name: g.title,
            path: `/guides/${g.slug}`,
            description: g.metaDescription,
          })),
        })}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            <BookOpen className="w-4 h-4" />
            <span>Food-Tech Knowledge Hub • India</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Food Brand Labelling, White-Label &amp; R&amp;D Guides for Indian
            Founders
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Actionable checklists and food science playbooks written by NB
            INNOVATION (FoodLabX) to help entrepreneurs launch compliant,
            shelf-stable, retail-ready food brands across Karnataka and India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEO_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group p-6 rounded-3xl border border-zinc-800 bg-[#111418] hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold uppercase tracking-wider text-emerald-400">
                    {guide.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-500 shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {guide.readingTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug">
                  {guide.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {guide.metaDescription}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <span>Read Complete Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
