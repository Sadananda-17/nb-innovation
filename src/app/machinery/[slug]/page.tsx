import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const machinery = await prisma.machinery.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return machinery.map((m) => ({ slug: m.slug }));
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
  const machine = await prisma.machinery.findUnique({ where: { slug } });
  if (!machine || !machine.published) {
    return { title: "Machinery Not Found" };
  }

  const title = `${machine.name} — Food Machinery Guidance in India`;
  const description = `${machine.purpose} Supported food categories: ${machine.supportedCategories}. Commercial food production machinery selection and plant setup by NB INNOVATION (FoodLabX).`;
  const path = `/machinery/${machine.slug}`;

  return buildPageMetadata({
    title,
    description,
    path,
    image: machine.imageUrl || undefined,
    keywords: [
      machine.name,
      `${machine.name} Karnataka`,
      `${machine.name} food manufacturing India`,
      "food processing machinery consultancy Karnataka",
      "food production manufacturers Karnataka",
      "NB INNOVATION",
      "FoodLabX",
    ],
  });
}

export default async function MachineryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const machine = await prisma.machinery.findUnique({ where: { slug } });
  if (!machine || !machine.published) notFound();

  const machinePath = `/machinery/${machine.slug}`;

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildServiceJsonLd({
          name: `${machine.name} Consultation & Food Plant Setup`,
          description: machine.purpose,
          path: machinePath,
          serviceType: "Food Processing Machinery Consultancy",
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Food Processing Machinery", path: "/machinery" },
          { name: machine.name, path: machinePath },
        ])}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <Link
          href="/machinery"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Machinery</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900">
              <img
                src={machine.imageUrl}
                alt={`${machine.name} — ${machine.supportedCategories} Food Processing Machinery`}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              {machine.supportedCategories}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              {machine.name}
            </h1>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-zinc-800 bg-[#111418]">
                <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Purpose
                </h2>
                <p className="text-sm text-zinc-300 mt-1">{machine.purpose}</p>
              </div>

              <div className="p-4 rounded-2xl border border-zinc-800 bg-[#111418]">
                <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Working Principle
                </h2>
                <p className="text-sm text-zinc-300 mt-1">
                  {machine.workingPrinciple}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-zinc-800 bg-[#111418]">
                <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Application
                </h2>
                <p className="text-sm text-zinc-300 mt-1">
                  {machine.application}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-zinc-800 bg-[#111418]">
                <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Technical Note
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  {machine.technicalSpecs}
                </p>
              </div>
            </div>

            <Link
              href={`/contact?service=manufacturing-consultation`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm"
            >
              <span>Enquire for Machinery Guidance</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
