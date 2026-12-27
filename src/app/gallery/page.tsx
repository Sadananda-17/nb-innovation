import React from "react";
import { prisma } from "@/lib/prisma";
import { GalleryGrid } from "@/components/GalleryGrid";

export const revalidate = 60;

export const metadata = {
  title: "Curated Studio & Lab Gallery",
  description:
    "Explore NB INNOVATION's curated 3-image Food R&D Studio & Packaging showcase.",
};

export default async function GalleryPage() {
  const items = await prisma.galleryItem.findMany({
    where: { published: true, category: "Lab & Studio" },
    orderBy: { order: "asc" },
    take: 3,
    select: {
      id: true,
      title: true,
      category: true,
      imageUrl: true,
      caption: true,
    },
  });

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Visual Showcase
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            NB INNOVATION Studio &amp; Lab Gallery
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Our curated studio photography capturing bench-top food science,
            product evaluation, and packaging presentation.
          </p>
        </div>

        <GalleryGrid items={items} variant="staggered3" />
      </div>
    </div>
  );
}
