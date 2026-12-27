import React from "react";
import { prisma } from "@/lib/prisma";
import { Machinery3DGrid } from "@/components/Machinery3DGrid";
import { Cog } from "lucide-react";

export const revalidate = 60;

export const metadata = {
  title: "Food Processing Machinery & 3D Tech Showcase",
  description:
    "Explore food processing machinery guidance for extrusion, blending, homogenization, dehydration, baking, filling, and packaging.",
};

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
