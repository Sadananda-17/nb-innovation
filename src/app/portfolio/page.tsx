import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Food R&D Portfolio & White-Label Brand Case Studies",
  description:
    "Explore commercial food R&D pathways, extruded snacks, RTD protein juices, millet mixes, and retail brand launches developed by NB INNOVATION (FoodLabX) in Karnataka & India.",
  path: "/portfolio",
  keywords: [
    "food R&D portfolio India",
    "food brand case studies Karnataka",
    "extruded snack product development showcase",
    "RTD beverage R&D case study",
  ],
});

export default async function PortfolioPage() {
  const projects = await prisma.portfolioProject.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Portfolio &amp; Case Studies
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Product Development &amp; Brand Showcases
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Illustrative product development pathways and brand concepts
            demonstrating how NB INNOVATION takes concepts from R&amp;D to
            market readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => {
            let stages: string[] = [];
            try {
              stages = JSON.parse(p.stagesJson);
            } catch {
              stages = [];
            }

            return (
              <div
                key={p.id}
                className="rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900 relative">
                  <img
                    src={p.imageUrl}
                    alt={`${p.title} — ${p.category} Food R&D by NB INNOVATION`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  {p.isIllustrative && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 border border-zinc-700 text-[10px] font-semibold text-amber-300">
                      Illustrative Example
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-emerald-400">
                      {p.category}
                    </span>
                    <h2 className="text-lg font-bold text-white">{p.title}</h2>
                    <p className="text-xs text-zinc-500">{p.clientType}</p>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  {stages.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {stages.map((st) => (
                        <span
                          key={st}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-300"
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 pt-2"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
