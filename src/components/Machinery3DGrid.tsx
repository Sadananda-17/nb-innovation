"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RotateCw, ArrowRight } from "lucide-react";

export interface MachineryCardItem {
  id: string;
  slug: string;
  name: string;
  purpose: string;
  workingPrinciple: string;
  application: string;
  supportedCategories: string;
  imageUrl: string;
}

function Machinery3DCard({ machine }: { machine: MachineryCardItem }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 16 });
  };

  return (
    <div
      className="h-[340px] cursor-pointer"
      style={{ perspective: "1100px" }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl border border-zinc-800 bg-[#111418] overflow-hidden flex flex-col justify-between shadow-xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900 relative">
            <img
              src={machine.imageUrl}
              alt={machine.name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/75 border border-zinc-700 text-[10px] text-emerald-300 font-semibold">
              <RotateCw className="w-3 h-3" />
              3D Flip
            </span>
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white line-clamp-1">
                {machine.name}
              </h3>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                {machine.purpose}
              </p>
            </div>
            <p className="text-[11px] text-emerald-400 font-medium pt-2">
              Click to inspect 3D working principle &rarr;
            </p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl border border-emerald-500/40 bg-[#12171D] p-5 flex flex-col justify-between shadow-xl"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="space-y-2.5 overflow-hidden">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              {machine.supportedCategories}
            </span>
            <h3 className="text-base font-bold text-white">{machine.name}</h3>
            <div className="text-xs text-zinc-300 space-y-2">
              <p>
                <strong className="text-zinc-100">Principle:</strong>{" "}
                {machine.workingPrinciple}
              </p>
              <p>
                <strong className="text-zinc-100">Application:</strong>{" "}
                {machine.application}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
            <Link
              href={`/machinery/${machine.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <span>Full Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-[10px] text-zinc-500">Click to flip</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Machinery3DGrid({
  machinery,
}: {
  machinery: MachineryCardItem[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {machinery.map((m) => (
        <Machinery3DCard key={m.id} machine={m} />
      ))}
    </div>
  );
}
