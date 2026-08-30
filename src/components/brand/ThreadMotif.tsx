import React from "react";

interface ThreadMotifProps {
  variant?: "divider" | "needle-thread" | "curve" | "stitch-line" | "corner";
  className?: string;
  color?: string;
}

export default function ThreadMotif({
  variant = "divider",
  className = "",
  color = "#D4AF37",
}: ThreadMotifProps) {
  if (variant === "needle-thread") {
    return (
      <svg
        viewBox="0 0 120 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-28 h-6 ${className}`}
        aria-hidden="true"
      >
        {/* Subtle Silk Thread Wave */}
        <path
          d="M2 12C20 4 35 20 55 12C75 4 90 18 110 12"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        {/* Fine Crafting Needle */}
        <line
          x1="108"
          y1="13"
          x2="118"
          y2="9"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="116.5" cy="9.5" r="0.8" fill={color} />
      </svg>
    );
  }

  if (variant === "stitch-line") {
    return (
      <div
        className={`w-full flex items-center justify-center gap-1.5 py-1 ${className}`}
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-[#D4AF37]/60" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70" />
        <span className="w-1 h-1 rounded-full bg-[#D4AF37]/40" />
        <span className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/60 via-[#D4AF37]/30 to-transparent" />
      </div>
    );
  }

  if (variant === "curve") {
    return (
      <svg
        viewBox="0 0 200 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-48 h-10 ${className}`}
        aria-hidden="true"
      >
        <path
          d="M10 20 Q 55 5, 100 20 T 190 20"
          stroke={color}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="4 4"
          opacity="0.6"
        />
        <circle cx="100" cy="20" r="2" fill={color} opacity="0.8" />
      </svg>
    );
  }

  // Default: Elegant thread stitch divider with central butterfly loop
  return (
    <div
      className={`w-full flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-[#D4AF37]/40" />
      <span className="text-[10px] tracking-widest uppercase font-serif text-[#D4AF37]/80 flex items-center gap-1.5">
        <span className="inline-block w-1 h-1 rounded-full bg-[#D4AF37]" />
        <span>Handmade in Andhra Pradesh</span>
        <span className="inline-block w-1 h-1 rounded-full bg-[#D4AF37]" />
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37]/25 to-transparent" />
    </div>
  );
}
