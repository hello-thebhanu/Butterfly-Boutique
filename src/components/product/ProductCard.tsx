"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Eye, Rotate3d, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import PrepTimeBadge from "./PrepTimeBadge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, {
      size: product.availableSizes[0] || "Standard",
      color: product.availableColors[0]?.name || "Default",
      quantity: 1,
    });
  };

  const hasTrue360Assets = Boolean(
    product.viewer360?.enabled &&
      product.viewer360.frames &&
      product.viewer360.frames.length >= 8
  );

  return (
    <div className="group relative flex flex-col bg-[#FAF4EC] border border-[#E8DCCB] rounded-3xl overflow-hidden h-full justify-between shadow-sm hover:shadow-md hover:border-[#D4AF37]/50 transition-all duration-400">
      <div>
        {/* Image Container with Subtle Tactile Zoom */}
        <Link
          href={`/shop/${product.slug}`}
          className="relative aspect-square w-full bg-[#F3ECE0] overflow-hidden block"
        >
          <Image
            src={product.images[0] || "/placeholders/artisan-craft-placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Top Badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
            <PrepTimeBadge
              status={product.status}
              preparationDays={product.preparationDays}
            />

            {hasTrue360Assets && (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-burgundy-950 shadow-2xs border border-[#E8DCCB]">
                <Rotate3d className="w-3 h-3 text-gold-600" />
                <span>360° View</span>
              </span>
            )}
          </div>

          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-burgundy-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
            <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-burgundy-950 text-xs font-semibold shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <Eye className="w-3.5 h-3.5 text-gold-600" />
              <span>Inspect Craft</span>
            </span>
          </div>
        </Link>

        {/* Card Content */}
        <div className="p-5 space-y-2">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-burgundy-800/80 block">
              {product.categoryName}
            </span>
            <Link
              href={`/shop/${product.slug}`}
              className="font-serif text-base font-bold text-burgundy-950 hover:text-burgundy-700 transition-colors line-clamp-2 mt-0.5"
            >
              {product.name}
            </Link>
          </div>

          {/* Materials */}
          <p className="text-[11px] text-brandText-secondary line-clamp-1 font-sans">
            {product.materials.join(" • ")}
          </p>
        </div>
      </div>

      {/* Price & Action Footer */}
      <div className="p-5 pt-0">
        <div className="pt-3 border-t border-[#E8DCCB] flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-burgundy-950 font-sans">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-brandText-muted line-through font-sans">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-brandText-muted block font-sans">
              50% Advance: {formatPrice(Math.round(product.price * 0.5))}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-850 hover:-translate-y-0.5 transition-all duration-300 shadow-xs active:translate-y-0"
            title="Add to Craft Bag"
            aria-label={`Add ${product.name} to Craft Bag`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-gold-400" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
