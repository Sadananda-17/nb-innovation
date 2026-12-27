import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowRight } from "lucide-react";

export const revalidate = 60;

export const metadata = {
  title: "Our 15 Food Innovation Services",
  description:
    "Explore NB INNOVATION's 15 specialized services across food R&D, formulation, testing, machinery, FSSAI labelling, packaging, and marketing.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            15 Specialized Services
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Complete Food Product &amp; Brand Development Services
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Every stage of your food business—from initial R&amp;D and
            formulation to FSSAI labelling, packaging, and launch—supported by
            practical food technology expertise.
          </p>
        </div>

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
      </div>
    </div>
  );
}
