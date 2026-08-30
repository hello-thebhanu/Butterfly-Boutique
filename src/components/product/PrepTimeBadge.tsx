import React from "react";
import { Clock, Sparkles } from "lucide-react";
import { ProductStatus } from "@/types";

interface PrepTimeBadgeProps {
  status: ProductStatus;
  preparationDays: number;
  className?: string;
}

export default function PrepTimeBadge({
  status,
  preparationDays,
  className = "",
}: PrepTimeBadgeProps) {
  if (status === "ready-to-ship") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 ${className}`}
        title="In stock and ready to dispatch within 24-48 hours"
      >
        <Sparkles className="w-3 h-3 text-emerald-600" />
        <span>Ready to Ship (1–2 Days)</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200 ${className}`}
      title={`Handmade on order. Takes approximately ${preparationDays} days of careful crafting.`}
    >
      <Clock className="w-3 h-3 text-amber-700" />
      <span>Made to Order ({preparationDays} Days Prep)</span>
    </span>
  );
}
