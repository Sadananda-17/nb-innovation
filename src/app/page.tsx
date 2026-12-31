import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HomeClient } from "@/components/HomeClient";
import { JsonLd } from "@/components/JsonLd";
import {
  HOME_FAQS,
  KARNATAKA_CITIES,
  PRODUCT_VERTICAL_SEO_LINKS,
  buildFaqJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

export default async function HomePage() {
  const [services, categories, testingEquipment, machinery, portfolio, gallery] =
    await Promise.all([
      prisma.service.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: { id: true, slug: true, title: true, shortDesc: true },
      }),
      prisma.productCategory.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        include: {
          products: {
            where: { published: true },
            select: {
              id: true,
              name: true,
              description: true,
              imageUrl: true,
            },
          },
        },
      }),
      prisma.testingEquipment.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          name: true,
          category: true,
          purpose: true,
          imageUrl: true,
        },
      }),
      prisma.machinery.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          name: true,
          purpose: true,
          workingPrinciple: true,
          application: true,
          supportedCategories: true,
          imageUrl: true,
        },
      }),
      prisma.portfolioProject.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          title: true,
          category: true,
          clientType: true,
          isIllustrative: true,
          description: true,
          imageUrl: true,
        },
      }),
      prisma.galleryItem.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          category: true,
          imageUrl: true,
          caption: true,
        },
      }),
    ]);

  return (
    <>
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      <HomeClient
        services={services}
        categories={categories}
        testingEquipment={testingEquipment}
        machinery={machinery}
        portfolio={portfolio}
        gallery={gallery}
      />

      {/* Local & Product Vertical SEO: Food R&D, White Label, FSSAI Labelling, All Products & Services */}
      <section
        aria-labelledby="karnataka-food-seo-heading"
        className="bg-[#090B0D] border-t border-zinc-800/80 py-16 sm:py-20 text-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-4xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              Karnataka &amp; Pan-India Food-Tech &amp; White-Label Partner
            </span>
            <h2
              id="karnataka-food-seo-heading"
              className="text-2xl sm:text-4xl font-extrabold text-white"
            >
              Food R&amp;D, White-Label Manufacturing, FSSAI Food Labelling &amp;
              Product Development in Karnataka, India
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              NB INNOVATION (FoodLabX) helps food startups, D2C brands, cloud
              kitchens, and commercial food manufacturers across Karnataka and
              India with end-to-end food R&amp;D, custom recipe formulation,
              white-label &amp; private-label contract manufacturing support,
              FSSAI food labelling compliance, quality &amp; shelf-life testing,
              machinery guidance, and retail-ready packaging.
            </p>
          </div>

          {/* All 10 Product Verticals Internal Link Grid */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Commercial Food Products We Formulate, White-Label &amp; Scale
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {PRODUCT_VERTICAL_SEO_LINKS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/categories/${item.slug}`}
                  className="p-4 rounded-2xl border border-zinc-800 bg-[#111418] hover:border-emerald-500/50 transition-colors space-y-1.5"
                >
                  <h4 className="text-sm font-bold text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.keywords}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* All Services Quick Crawl Links */}
          {services.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                Complete Food R&amp;D, White-Label, FSSAI &amp; Brand Services
              </h3>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.slug}`}
                    className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#111418] hover:border-emerald-500/60 text-xs font-medium text-zinc-300 hover:text-emerald-300 transition-colors"
                  >
                    {s.title}
                  </Link>
                ))}
                <Link
                  href="/white-label-food-manufacturing"
                  className="px-3.5 py-1.5 rounded-full border border-emerald-500/50 bg-emerald-500/15 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                >
                  White-Label &amp; Private-Label Food Manufacturing
                </Link>
                <Link
                  href="/fssai"
                  className="px-3.5 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  FSSAI Food Labelling &amp; Compliance
                </Link>
                <Link
                  href="/machinery"
                  className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#111418] hover:border-emerald-500/60 text-xs font-medium text-zinc-300 hover:text-emerald-300 transition-colors"
                >
                  Food Processing Machinery Setup
                </Link>
                <Link
                  href="/testing-equipment"
                  className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#111418] hover:border-emerald-500/60 text-xs font-medium text-zinc-300 hover:text-emerald-300 transition-colors"
                >
                  Food Testing &amp; Shelf-Life Lab
                </Link>
                <Link
                  href="/guides/fssai-food-labelling-guide-india"
                  className="px-3.5 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  India Food Brand Labelling Guide
                </Link>
                <Link
                  href="/guides/white-label-food-brand-india"
                  className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#111418] hover:border-emerald-500/60 text-xs font-medium text-zinc-300 hover:text-emerald-300 transition-colors"
                >
                  Start a White-Label Food Brand in India
                </Link>
                <Link
                  href="/guides/food-rd-and-shelf-life-india"
                  className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#111418] hover:border-emerald-500/60 text-xs font-medium text-zinc-300 hover:text-emerald-300 transition-colors"
                >
                  Food R&amp;D &amp; Shelf-Life Guide
                </Link>
              </div>
            </div>
          )}

          {/* Frequently Asked Questions */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Frequently Asked Questions — Food R&amp;D, White Label &amp; FSSAI
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {HOME_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2"
                >
                  <h4 className="text-base font-bold text-white">
                    {faq.question}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-800/90 bg-[#111418] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                Serving Food Brands &amp; Manufacturers Across Karnataka &amp;
                India
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                {KARNATAKA_CITIES.join(" • ")} • Pan-India Consultation,
                White-Label &amp; Lab Support
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shrink-0 transition-colors"
            >
              Book Free Food-Tech Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
