import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Machinery3DGrid } from "@/components/Machinery3DGrid";
import { Cog } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Food Processing Machinery & Factory Setup in Karnataka, India",
  description:
    "Food processing machinery guidance & plant setup in Karnataka & India: twin-screw kurkure extruders, juice HTST pasteurizers, PET blow molders, IQF blast freezers, dehydrators, retort autoclaves & spice lines.",
  path: "/machinery",
  keywords: [
    "food production manufacturers Karnataka",
    "food processing machinery guidance Karnataka",
    "kurkure extruder machine consultancy India",
    "fruit juice plant machinery setup Karnataka",
    "frozen food IQF blast freezer consultancy India",
    "food factory setup consultant India",
    "food manufacturing plant setup Bengaluru",
    "NB INNOVATION machinery",
  ],
  image: "/images/machinery/6.jpeg",
});

export default async function MachineryPage() {
  const machinery = await prisma.machinery.findMany({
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
  });

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Food Processing Machinery", path: "/machinery" },
        ])}
      />
      <JsonLd
        data={buildItemListJsonLd({
          name: "Commercial Food Processing Machinery Guidance",
          path: "/machinery",
          items: machinery.map((m) => ({
            name: m.name,
            path: `/machinery/${m.slug}`,
            description: m.purpose,
          })),
        })}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            <Cog className="w-4 h-4" />
            <span>Interactive 3D Machinery Gallery</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Food Processing Machinery &amp; Scale-Up Guidance
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Hover to tilt any machine in 3D or click to flip and inspect its
            working principle, application, and supported food categories.
          </p>
        </div>

        <Machinery3DGrid machinery={machinery} />
      </div>
    </div>
  );
}
