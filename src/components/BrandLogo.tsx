"use client";

import React from "react";

export function BrandMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="#090B0D"
        stroke="#10B981"
        strokeWidth="1.75"
      />
      {/* Stylized N + Leaf/Flask curve */}
      <path
        d="M13 33V15L23.5 31V15"
        stroke="#F8FAFC"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Botanical / Science Drop Accent */}
      <path
        d="M29 15C33.5 15 36.5 17.8 36.5 21.2C36.5 23.6 34.8 25.1 32.5 25.5C35.2 26 37 27.8 37 30.2C37 33.4 34 35 29 35V15Z"
        stroke="#10B981"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="12.5" r="2" fill="#D4AF37" />
    </svg>
  );
}

export function BrandLogo({
  dark = true,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <BrandMark className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-base sm:text-lg font-bold tracking-[0.14em] uppercase ${
              dark ? "text-white" : "text-zinc-900"
            }`}
          >
            NB <span className="text-emerald-400">INNOVATION</span>
          </span>
          <span
            className={`text-[9px] tracking-[0.22em] uppercase mt-1 ${
              dark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Food Science &bull; Brand Studio
          </span>
        </div>
      )}
    </div>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
