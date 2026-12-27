import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service || !service.published) notFound();

  let stages: string[] = [];
  try {
    stages = JSON.parse(service.stagesJson);
  } catch {
    stages = [];
  }

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>

        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            NB INNOVATION Service
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {service.title}
          </h1>
          <p className="text-lg text-zinc-300 leading-relaxed">
            {service.fullDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
              Why It Is Important
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {service.importance}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Who Needs This
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {service.whoNeeds}
            </p>
          </div>
        </div>

        <div className="p-7 rounded-3xl border border-zinc-800 bg-[#111418] space-y-5">
          <h2 className="text-xl font-bold text-white">
            Expected Project Stages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stages.map((st, idx) => (
              <div
                key={st}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm text-zinc-200">
                  <strong className="text-emerald-400 mr-1.5">
                    0{idx + 1}.
                  </strong>
                  {st}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/50 to-[#111418] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">
              Ready to Start {service.title}?
            </h3>
            <p className="text-sm text-zinc-400 mt-1">
              Submit your project brief and book a free expert consultation.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(service.slug)}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shrink-0"
          >
            <span>Enquire for This Service</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
