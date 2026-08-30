"use client";

import React from "react";
import Link from "next/link";

interface ButterflyLogoProps {
  variant?: "navbar" | "hero" | "footer" | "badge";
  className?: string;
  showTagline?: boolean;
}

export default function ButterflyLogo({
  variant = "navbar",
  className = "",
  showTagline = true,
}: ButterflyLogoProps) {
  // ----------------------------------------------------
  // 1. NAVBAR BRAND AREA (Primary Visual Hierarchy)
  // ----------------------------------------------------
  if (variant === "navbar") {
    return (
      <Link
        href="/"
        className={`flex items-center gap-3.5 group select-none transition-all duration-300 ${className}`}
        aria-label="Butterfly Boutique Home"
      >
        {/* Luminous Handcrafted Butterfly Insignia */}
        <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 relative transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.28)]">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* Gold Outer Craft Ring */}
            <circle
              cx="50"
              cy="50"
              r="46"
              stroke="#D4AF37"
              strokeWidth="1.8"
              strokeDasharray="3 3"
              opacity="0.85"
            />
            {/* Top Left Wing */}
            <path
              d="M 48 46 C 40 28, 20 22, 16 34 C 12 46, 26 56, 47 50"
              fill="#8C2D40"
              stroke="#D4AF37"
              strokeWidth="2"
            />
            {/* Top Right Wing */}
            <path
              d="M 52 46 C 60 28, 80 22, 84 34 C 88 46, 74 56, 53 50"
              fill="#5B1423"
              stroke="#D4AF37"
              strokeWidth="2"
            />
            {/* Lower Left Wing */}
            <path
              d="M 47 51 C 34 54, 24 66, 30 76 C 36 84, 46 74, 49 55"
              fill="#5B1423"
              stroke="#D4AF37"
              strokeWidth="1.8"
            />
            {/* Lower Right Wing */}
            <path
              d="M 53 51 C 66 54, 76 66, 70 76 C 64 84, 54 74, 51 55"
              fill="#8C2D40"
              stroke="#D4AF37"
              strokeWidth="1.8"
            />
            {/* Golden Craft Needle & Silk Thread Body */}
            <path d="M 50 16 L 50 84" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="50" cy="48" r="3.2" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="1.5" />
          </svg>
        </div>

        {/* High-End Editorial Brand Typography */}
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-serif text-xl sm:text-2xl font-black tracking-[0.06em] text-burgundy-950 group-hover:text-burgundy-800 transition duration-300">
              BUTTERFLY
            </span>
            <span className="font-serif text-lg sm:text-xl font-light italic text-gold-700 tracking-[0.14em] group-hover:text-gold-800 transition duration-300">
              BOUTIQUE
            </span>
          </div>

          {showTagline && (
            <span className="font-serif italic text-[10px] sm:text-[11px] text-brandText-secondary font-medium tracking-tight mt-0.5">
              Threads, Stitches & Little Stories.
            </span>
          )}
        </div>
      </Link>
    );
  }

  // ----------------------------------------------------
  // 2. HERO BRAND LOCKUP (Deep Burgundy Atmospheric Showcase)
  // ----------------------------------------------------
  if (variant === "hero") {
    return (
      <div className={`flex flex-col items-center lg:items-start select-none ${className}`}>
        <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-5 animate-brand-glow">
          {/* Handcrafted Butterfly Insignia with Organic Float */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 relative animate-float-gentle">
            <svg
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-lg"
              aria-label="Butterfly Boutique Handcrafted Insignia"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#D4AF37"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.85"
              />
              <path
                d="M 48 46 C 39 25, 16 18, 12 34 C 8 46, 22 56, 46 50"
                fill="#8C2D40"
                fillOpacity="0.95"
                stroke="#D4AF37"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 18 36 C 24 30, 36 32, 44 43"
                stroke="#FFFDF9"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 52 46 C 61 25, 84 18, 88 34 C 92 46, 78 56, 54 50"
                fill="#5B1423"
                fillOpacity="0.95"
                stroke="#D4AF37"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 82 36 C 76 30, 64 32, 56 43"
                stroke="#FFFDF9"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 47 51 C 30 54, 20 66, 26 76 C 32 84, 44 74, 48 55"
                fill="#5B1423"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
              <path
                d="M 53 51 C 70 54, 80 66, 74 76 C 68 84, 56 74, 52 55"
                fill="#8C2D40"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
              <path
                d="M 50 14 L 50 86"
                stroke="#D4AF37"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <ellipse cx="50" cy="20" rx="1.2" ry="3.8" fill="#FFFDF9" />
              <path
                d="M 50 16 C 40 8, 34 10, 36 4"
                stroke="#D4AF37"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="36" cy="4" r="1.8" fill="#D4AF37" />
              <path
                d="M 50 16 C 60 8, 66 10, 64 4"
                stroke="#D4AF37"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="64" cy="4" r="1.8" fill="#D4AF37" />
              <circle cx="50" cy="48" r="3.2" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="1.2" />
            </svg>
          </div>

          {/* High-End Editorial Brand Typography Lockup */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.08em] text-[#FFFDF9] text-gold-shimmer drop-shadow-md">
                BUTTERFLY
              </span>
              <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal italic text-gold-300 tracking-[0.2em] -mt-1 sm:-mt-2 drop-shadow-sm">
                BOUTIQUE
              </span>
            </div>

            {showTagline && (
              <div className="flex items-center gap-2 mt-2 sm:mt-2.5">
                <span className="h-[1px] w-4 bg-gold-400/40 hidden sm:inline-block" />
                <p className="font-serif italic text-xs sm:text-sm text-gold-200/90 tracking-wide font-medium">
                  Threads, Stitches & Little Stories.
                </p>
                <span className="h-[1px] w-4 bg-gold-400/40 hidden sm:inline-block" />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 3. FOOTER / BADGE VARIANT
  // ----------------------------------------------------
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <div className="w-10 h-10 shrink-0">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="50" cy="50" r="46" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 48 46 C 40 28, 20 22, 16 34 C 12 46, 26 56, 47 50" fill="#8C2D40" stroke="#D4AF37" strokeWidth="1.8" />
          <path d="M 52 46 C 60 28, 80 22, 84 34 C 88 46, 74 56, 53 50" fill="#681B2B" stroke="#D4AF37" strokeWidth="1.8" />
          <path d="M 47 51 C 34 54, 24 66, 30 76 C 36 84, 46 74, 49 55" fill="#681B2B" stroke="#D4AF37" strokeWidth="1.5" />
          <path d="M 53 51 C 66 54, 76 66, 70 76 C 64 84, 54 74, 51 55" fill="#8C2D40" stroke="#D4AF37" strokeWidth="1.5" />
          <path d="M 50 18 L 50 82" stroke="#D4AF37" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="50" cy="48" r="3" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="1.2" />
        </svg>
      </div>
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span className="font-serif text-lg font-bold tracking-wide text-burgundy-950">
            BUTTERFLY
          </span>
          <span className="font-serif text-base font-normal italic text-gold-700">
            BOUTIQUE
          </span>
        </div>
        <span className="font-serif italic text-[11px] text-brandText-secondary mt-0.5">
          Threads, Stitches & Little Stories.
        </span>
      </div>
    </div>
  );
}
