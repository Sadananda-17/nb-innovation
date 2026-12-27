"use client";

import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";

export interface GalleryItemDTO {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
}

export function GalleryGrid({
  items,
  variant = "grid",
}: {
  items: GalleryItemDTO[];
  variant?: "grid" | "staggered3";
}) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItemDTO | null>(null);

  if (variant === "staggered3") {
    const trio = items.slice(0, 3);
    return (
      <>
        {/* Sheryians-inspired asymmetric 3-image editorial showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {trio[0] && (
            <div
              onClick={() => setLightbox(trio[0])}
              className="lg:col-span-7 group cursor-pointer relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#111418] min-h-[340px] lg:min-h-[440px]"
            >
              <img
                src={trio[0].imageUrl}
                alt={trio[0].title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end justify-between p-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                    {trio[0].category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    {trio[0].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                    {trio[0].caption}
                  </p>
                </div>
                <ZoomIn className="w-5 h-5 text-white shrink-0" />
              </div>
            </div>
          )}

          <div className="lg:col-span-5 flex flex-col gap-6">
            {trio.slice(1, 3).map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightbox(item)}
                className={`group cursor-pointer relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#111418] flex-1 min-h-[205px] ${
                  idx === 1 ? "lg:translate-x-2" : ""
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end justify-between p-5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <ZoomIn className="w-4 h-4 text-white shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            onClick={() => setLightbox(null)}
          >
            <div
              className="max-w-3xl w-full rounded-3xl border border-zinc-800 bg-[#111418] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full bg-black">
                <img
                  src={lightbox.imageUrl}
                  alt={lightbox.title}
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={() => setLightbox(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-zinc-800"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                  {lightbox.category}
                </span>
                <h3 className="text-lg font-bold text-white">{lightbox.title}</h3>
                <p className="text-sm text-zinc-400 mt-1">{lightbox.caption}</p>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((i) => i.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeCategory === cat
                ? "bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20"
                : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightbox(item)}
            className="group cursor-pointer rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden hover:border-emerald-500/50 transition-all"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500 text-zinc-950">
                  {item.category}
                </span>
                <ZoomIn className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white truncate">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-3xl w-full rounded-3xl border border-zinc-800 bg-[#111418] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full bg-black">
              <img
                src={lightbox.imageUrl}
                alt={lightbox.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-zinc-800"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                {lightbox.category}
              </span>
              <h3 className="text-lg font-bold text-white">{lightbox.title}</h3>
              <p className="text-sm text-zinc-400 mt-1">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
