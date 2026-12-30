import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const categories = await prisma.productCategory.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return categories.map((c) => ({ slug: c.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.productCategory.findUnique({
    where: { slug },
    include: {
      products: {
        where: { published: true },
        select: { name: true },
      },
    },
  });
  if (!category || !category.published) {
    return { title: "Category Not Found" };
  }

  const productNames = category.products.map((p) => p.name);
  const productSnippet =
    productNames.length > 0 ? ` Includes ${productNames.join(", ")}.` : "";
  const title = `${category.name} R&D, White Label & Manufacturing in India`;
  const description = `${category.description}${productSnippet} Custom recipe formulation, white-label support, FSSAI labelling & production setup by NB INNOVATION (FoodLabX).`;
  const path = `/categories/${category.slug}`;

  return buildPageMetadata({
    title,
    description,
    path,
    image: category.imageUrl || undefined,
    keywords: [
      category.name,
      `${category.name} R&D India`,
      `${category.name} manufacturers Karnataka`,
      `white label ${category.name.toLowerCase()} India`,
      `private label ${category.name.toLowerCase()} India`,
      `${category.name} FSSAI labelling`,
      ...productNames,
      ...productNames.map((n) => `${n} formulation India`),
      "NB INNOVATION",
      "FoodLabX",
    ],
  });
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await prisma.productCategory.findUnique({
    where: { slug },
    include: { products: { where: { published: true } } },
  });

  if (!category || !category.published) notFound();

  let examples: string[] = [];
  let relatedServices: string[] = [];
  try {
    examples = JSON.parse(category.examplesJson);
  } catch {
    examples = [];
  }
  try {
    relatedServices = JSON.parse(category.relatedServicesJson);
  } catch {
    relatedServices = [];
  }

  const catPath = `/categories/${category.slug}`;

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildServiceJsonLd({
          name: `${category.name} Product Development & Manufacturing Consultancy`,
          description: category.description,
          path: catPath,
          serviceType: `${category.name} Food R&D`,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Food Categories", path: "/categories" },
          { name: category.name, path: catPath },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Categories</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Product Category</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
              {category.name}
            </h1>
            <p className="text-base text-zinc-300 leading-relaxed">
              {category.description}
            </p>
            <div className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Development Possibilities
              </h2>
              <p className="text-sm text-zinc-300">{category.possibilities}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {examples.map((ex) => (
                <span
                  key={ex}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                >
                  {ex}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href={`/contact?category=${encodeURIComponent(category.slug)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm"
              >
                <span>Enquire About {category.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900">
              <img
                src={category.imageUrl}
                alt={`${category.name} — Food R&D & White-Label Manufacturing in Karnataka, India`}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Products in Category */}
        <div className="space-y-6 pt-8 border-t border-zinc-800/80">
          <h2 className="text-2xl font-bold text-white">
            Product Concepts &amp; Formats
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((prod) => (
              <div
                key={prod.id}
                className="rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={prod.imageUrl}
                    alt={`${prod.name} — ${category.name} Formulation & Manufacturing by NB INNOVATION`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-white">{prod.name}</h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    {prod.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {relatedServices.length > 0 && (
          <div className="pt-6 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Related Services:
            </span>
            {relatedServices.map((slugItem) => (
              <Link
                key={slugItem}
                href={`/services/${slugItem}`}
                className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900 text-xs text-emerald-400 hover:border-emerald-500/50"
              >
                {slugItem.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
