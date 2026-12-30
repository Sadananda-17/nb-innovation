import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Microscope, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Food Testing Lab & Shelf-Life Quality Support in Karnataka",
  description:
    "Food analytical testing & shelf-life validation in Karnataka & India: moisture, water activity (Aw), Kjeldahl protein, Soxhlet fat, dietary fiber, pH, Brix & texture analysis.",
  path: "/testing-equipment",
  keywords: [
    "food testing lab Karnataka",
    "shelf life testing food India",
    "food quality assurance consultancy Bengaluru",
    "food analytical testing instruments Karnataka",
    "Brix pH moisture protein fat testing India",
    "NB INNOVATION testing lab",
  ],
  image: "/images/testing/1.jpeg",
});

export default async function TestingEquipmentPage() {
  const items = await prisma.testingEquipment.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Testing Equipment & Quality Lab", path: "/testing-equipment" },
        ])}
      />
      <JsonLd
        data={buildItemListJsonLd({
          name: "Food Analytical Testing Equipment & Quality Assurance",
          path: "/testing-equipment",
          items: items.map((eq) => ({
            name: eq.name,
            path: "/testing-equipment",
            description: eq.purpose,
          })),
        })}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            <Microscope className="w-4 h-4" />
            <span>Scientific Quality Assurance</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Testing Equipment &amp; Quality Support
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Data-backed food quality evaluation builds trust with consumers,
            distributors, and modern retail buyers. Below are the key
            instruments and parameters used across food quality evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((eq) => (
            <div
              key={eq.id}
              className="rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <img
                  src={eq.imageUrl}
                  alt={`${eq.name} — ${eq.category} Food Testing Equipment`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                    {eq.category}
                  </span>
                  <h2 className="text-lg font-bold text-white mt-1">{eq.name}</h2>
                  <p className="text-xs font-medium text-zinc-300 mt-2">
                    {eq.purpose}
                  </p>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    {eq.description}
                  </p>
                </div>
                <Link
                  href="/contact?service=food-testing-and-quality-support"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 pt-2"
                >
                  <span>Request Quality Support</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
