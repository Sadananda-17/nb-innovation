import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { SEO_GUIDES, getGuideBySlug } from "@/lib/guides-data";
import { JsonLd } from "@/components/JsonLd";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const revalidate = 3600;

export function generateStaticParams() {
  return SEO_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }

  return buildPageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
    image: guide.heroImage,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;

  return (
    <article className="bg-[#090B0D] py-16 sm:py-24 text-zinc-200">
      <JsonLd
        data={buildArticleJsonLd({
          headline: guide.title,
          description: guide.metaDescription,
          path,
          datePublished: guide.publishedAt,
          dateModified: guide.updatedAt,
          keywords: guide.keywords,
          image: guide.heroImage,
        })}
      />
      <JsonLd data={buildFaqJsonLd(guide.faqs)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.metaTitle, path },
        ])}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="space-y-5">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Food-Tech Guides</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold uppercase tracking-wider">
              {guide.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <Clock className="w-3.5 h-3.5" />
              {guide.readingTime}
            </span>
            <span className="text-zinc-500">
              By Nandan Bandal • NB INNOVATION (FoodLabX)
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {guide.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            {guide.heroSubtitle}
          </p>

          {/* Featured Image (for Google Search Thumbnail & Visual Clarity) */}
          <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900">
            <img
              src={guide.heroImage}
              alt={guide.heroImageAlt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Direct Quick Answer Box (Featured Snippet / AI Overview Friendly) */}
          <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Quick Summary
            </p>
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
              {guide.quickAnswer}
            </p>
          </div>
        </div>

        {/* Structured Comparison / Reference Table */}
        {guide.table && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {guide.table.caption}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#111418]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/80">
                    {guide.table.headers.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-4 py-3.5 font-bold text-emerald-300"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80">
                  {guide.table.rows.map((row) => (
                    <tr key={row[0]} className="hover:bg-zinc-900/40">
                      {row.map((cell, idx) => (
                        <td
                          key={`${row[0]}-${idx}`}
                          className={`px-4 py-3.5 align-top leading-relaxed ${
                            idx === 0
                              ? "font-semibold text-white"
                              : "text-zinc-300"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Guide Sections */}
        <div className="space-y-10">
          {guide.sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="p-6 sm:p-8 rounded-3xl border border-zinc-800 bg-[#111418] space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-base text-zinc-300 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {guide.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2"
              >
                <h3 className="text-base font-bold text-white">
                  {faq.question}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="p-7 sm:p-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/50 to-[#111418] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-white">{guide.ctaTitle}</h2>
            <p className="text-sm text-zinc-300">{guide.ctaSubtitle}</p>
          </div>
          <Link
            href={guide.ctaHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shrink-0 transition-colors"
          >
            <span>{guide.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Related Links */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Related Pages:
          </span>
          {guide.relatedLinks.map((rl) => (
            <Link
              key={rl.href}
              href={rl.href}
              className="px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900 text-xs font-medium text-emerald-400 hover:border-emerald-500/50 transition-colors"
            >
              {rl.label}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
