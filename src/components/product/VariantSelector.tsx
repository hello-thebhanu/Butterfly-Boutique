"use client";

import React, { useState } from "react";
import { Check, HelpCircle, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { STANDARD_BANGLE_SIZES } from "@/lib/constants";

interface VariantSelectorProps {
  product: Product;
  selectedSize: string;
  onSizeChange: (size: string) => void;
  selectedColor: string;
  onColorChange: (color: string) => void;
  customizationText: string;
  onCustomizationChange: (text: string) => void;
  quantity: number;
  onQuantityChange: (qty: number) => void;
}

export default function VariantSelector({
  product,
  selectedSize,
  onSizeChange,
  selectedColor,
  onColorChange,
  customizationText,
  onCustomizationChange,
  quantity,
  onQuantityChange,
}: VariantSelectorProps) {
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const isBangleCategory = product.category === "thread-bangles";

  return (
    <div className="space-y-6">
      {/* Size Selection */}
      {product.availableSizes.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-burgundy-950">
              Select Size: <span className="text-burgundy-700">{selectedSize}</span>
            </label>
            {isBangleCategory && (
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="flex items-center gap-1 text-xs text-gold-700 hover:text-gold-900 font-medium underline"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Size Guide</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {product.availableSizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onSizeChange(size)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition border ${
                  selectedSize === size
                    ? "bg-burgundy-900 text-[#FFFDF9] border-burgundy-900 shadow-sm"
                    : "bg-surface text-brandText-primary border-brandBorder hover:border-burgundy-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Size Chart Modal / Accordion */}
          {showSizeGuide && isBangleCategory && (
            <div className="p-3.5 rounded-xl bg-canvas border border-brandBorder text-xs text-brandText-secondary space-y-2 animate-slide-up">
              <h5 className="font-bold text-burgundy-950">
                Traditional Indian Bangle Sizing (Inner Diameter)
              </h5>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                {STANDARD_BANGLE_SIZES.map((s) => (
                  <div
                    key={s.size}
                    className="p-1.5 rounded bg-surface border border-brandBorder flex justify-between"
                  >
                    <span className="font-semibold text-burgundy-900">
                      Size {s.size}
                    </span>
                    <span>{s.innerDiameter}</span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-brandText-muted italic">
                Tip: Measure the inner diameter of your best-fitting bangle across the center.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Color Selection */}
      {product.availableColors.length > 0 && (
        <div className="space-y-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-burgundy-950">
            Color: <span className="text-burgundy-700">{selectedColor}</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {product.availableColors.map((color) => {
              const isSelected = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => onColorChange(color.name)}
                  className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition ${
                    isSelected
                      ? "bg-burgundy-50 border-burgundy-800 text-burgundy-950 shadow-xs"
                      : "bg-surface border-brandBorder text-brandText-secondary hover:border-burgundy-300"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-brandBorder shrink-0 shadow-xs flex items-center justify-center"
                    style={{ backgroundColor: color.hex }}
                  >
                    {isSelected && (
                      <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                    )}
                  </span>
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Customization Note (if product supports customization) */}
      {product.customizationAvailable && (
        <div className="space-y-2 p-4 rounded-xl bg-gold-50/70 border border-gold-300/80">
          <div className="flex items-center gap-1.5 text-xs font-bold text-burgundy-950">
            <Sparkles className="w-4 h-4 text-gold-700" />
            <span>Custom Handcrafted Personalization (Optional)</span>
          </div>
          {product.customizationGuidelines && (
            <p className="text-[11px] text-brandText-secondary">
              {product.customizationGuidelines}
            </p>
          )}
          <input
            type="text"
            placeholder="e.g. Match with dark maroon saree border / Extra gold zari..."
            value={customizationText}
            onChange={(e) => onCustomizationChange(e.target.value)}
            className="w-full px-3.5 py-2 text-xs rounded-lg bg-surface border border-gold-300 focus:outline-none focus:border-burgundy-800 text-brandText-primary"
            maxLength={180}
          />
        </div>
      )}

      {/* Quantity Stepper */}
      <div className="flex items-center gap-4 pt-2">
        <label className="text-xs font-bold uppercase tracking-wider text-burgundy-950">
          Quantity:
        </label>
        <div className="flex items-center border border-brandBorder rounded-xl bg-surface px-3 py-1.5 gap-3 shadow-xs">
          <button
            type="button"
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="text-brandText-secondary hover:text-burgundy-900 font-bold px-1"
          >
            -
          </button>
          <span className="font-bold text-sm font-sans px-2 text-burgundy-950">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onQuantityChange(quantity + 1)}
            className="text-brandText-secondary hover:text-burgundy-900 font-bold px-1"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
