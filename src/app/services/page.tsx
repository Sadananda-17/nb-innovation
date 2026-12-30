import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowRight, Search, X } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "15 Food R&D, White Label, FSSAI Labelling & Manufacturing Services",
  description:
    "Explore NB INNOVATION (FoodLabX)'s 15 food services in Karnataka & India: food R&D, recipe formulation, white-label & private-label manufacturing, FSSAI labelling, testing & packaging.",
  path: "/services",
  keywords: [
    "food R&D services Karnataka",
    "white label food services India",
    "private label food consultant Karnataka",
    "food labelling services Karnataka",
    "FSSAI compliance consultant Karnataka",
    "food production manufacturing consultancy India",
    "recipe formulation services Bengaluru",
    "food packaging design India",
    "NB INNOVATION services",
  ],
});

const WHITE_LABEL_SLUGS = new Set([
  "manufacturing-consultation",
  "food-labelling-support",
  "food-packaging-design",
  "branding-and-brand-identity",
  "product-launch-support",
  "food-product-research-and-development",
]);

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const query = (sp.q || "").trim();
  const normalizedQuery = query.toLowerCase();

  const allServices = await prisma.service.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  const isWhiteLabelQuery =
    normalizedQuery.includes("white label") ||
    normalizedQuery.includes("whitelabel") ||
    normalizedQuery.includes("private label") ||
    normalizedQuery.includes("contract");

  const services = normalizedQuery
    ? allServices.filter((s) => {
        if (isWhiteLabelQuery && WHITE_LABEL_SLUGS.has(s.slug)) return true;
        const haystack = `${s.title} ${s.shortDesc} ${s.fullDesc} ${s.whoNeeds} ${s.slug}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : allServices;

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={buildItemListJsonLd({
          name: "NB INNOVATION Food R&D, White Label, FSSAI Labelling & Manufacturing Services",
          path: "/services",
          items: allServices.map((s) => ({
            name: s.title,
            path: `/services/${s.slug}`,
            description: s.shortDesc,
          })),
        })}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              15 Specialized Services • R&amp;D, White Label &amp; FSSAI
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
              Complete Food Product R&amp;D, White-Label &amp; Brand Services
            </h1>
            <p className="text-base text-zinc-400 leading-relaxed">
              Every stage of your food business—from scientific R&amp;D, recipe
              formulation, and white-label / private-label contract
              manufacturing to FSSAI food labelling, shelf-life testing,
              packaging, and retail launch—under one roof in Karnataka &amp;
              India.
            </p>
          </div>

          <form
            action="/services"
            method="GET"
            className="w-full lg:w-80 flex items-center gap-2"
            role="search"
            aria-label="Search food services"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search R&D, FSSAI, white label..."
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs shrink-0 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {query && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl border border-zinc-800 bg-[#111418]">
            <p className="text-sm text-zinc-300">
              Showing{" "}
              <span className="font-bold text-emerald-400">
                {services.length}
              </span>{" "}
              service{services.length === 1 ? "" : "s"} matching{" "}
              <span className="font-semibold text-white">&ldquo;{query}&rdquo;</span>
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-emerald-400"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear search</span>
            </Link>
          </div>
        )}

        {services.length === 0 ? (
          <div className="p-10 rounded-3xl border border-zinc-800 bg-[#111418] text-center space-y-4">
            <h2 className="text-xl font-bold text-white">
              Need custom support for &ldquo;{query}&rdquo;?
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto">
              Our food scientists handle custom food R&amp;D, white-label
              manufacturing, fruit juices, kurkure/extruded snacks, frozen
              foods, FSSAI labelling, and packaging projects across India.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm"
              >
                Book Free Consultation
              </Link>
              <Link
                href="/services"
                className="px-5 py-2.5 rounded-xl border border-zinc-700 text-zinc-200 hover:border-emerald-500 text-sm font-semibold"
              >
                View All 15 Services
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, idx) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="group p-6 rounded-2xl border border-zinc-800 bg-[#111418] hover:border-emerald-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono text-emerald-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-lg font-bold text-white mt-2 group-hover:text-emerald-300 transition-colors">
                    {s.title}
                  </h2>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    {s.shortDesc}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <span>View Details &amp; Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
