import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Food R&D Studio & Packaging Lab Gallery",
  description:
    "Explore NB INNOVATION (FoodLabX)'s food R&D lab trials, white-label product development studio, and retail-ready packaging showcase in Karnataka, India.",
  path: "/gallery",
  keywords: [
    "food R&D lab gallery Karnataka",
    "food packaging studio India",
    "NB INNOVATION FoodLabX studio",
  ],
  image: "/images/gallery/1.jpeg",
});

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
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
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
