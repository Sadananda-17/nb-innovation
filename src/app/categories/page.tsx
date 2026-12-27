import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowRight } from "lucide-react";

export const revalidate = 60;

export const metadata = {
  title: "10 Food Product Categories",
  description:
    "Explore Snacks, Functional Foods, Pickles & Sauces, Bakery, Beverages, Ready-to-Eat, Spices, Dairy Alternatives, Sweeteners, and Frozen Foods.",
};

export default async function CategoriesPage() {
  const categories = await prisma.productCategory.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            10 Product Categories
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Food Product Categories We Develop
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Discover our specialized food verticals—each backed by targeted
            formulation science, shelf-life testing, and retail-ready packaging.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden hover:border-emerald-500/50 transition-all flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] font-semibold text-emerald-400">
                    {cat._count.products} Product Concepts
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1 group-hover:text-emerald-300">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <span>Explore Category</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
