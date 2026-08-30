"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Rotate3d, Image as ImageIcon, Sparkles } from "lucide-react";
import { Product } from "@/types";
import Product360Viewer from "./Product360Viewer";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"gallery" | "360">(
    product.viewer360?.enabled ? "gallery" : "gallery"
  );
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="space-y-4">
      {/* Top View Mode Switcher (Gallery vs 360) */}
      {product.viewer360?.enabled && (
        <div className="flex items-center justify-center p-1 bg-surface rounded-full border border-brandBorder max-w-xs mx-auto shadow-subtle">
          <button
            onClick={() => setViewMode("gallery")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold transition ${
              viewMode === "gallery"
                ? "bg-burgundy-900 text-[#FFFDF9] shadow-sm"
                : "text-brandText-secondary hover:text-burgundy-900"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>High-Res Photos</span>
          </button>
          <button
            onClick={() => setViewMode("360")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold transition ${
              viewMode === "360"
                ? "bg-burgundy-900 text-[#FFFDF9] shadow-sm"
                : "text-brandText-secondary hover:text-burgundy-900"
            }`}
          >
            <Rotate3d className="w-3.5 h-3.5 text-gold-400" />
            <span>Interactive 360°</span>
          </button>
        </div>
      )}

      {/* Render View Mode */}
      {viewMode === "360" ? (
        <Product360Viewer
          assets={product.viewer360}
          productName={product.name}
          defaultImage={product.images[0] || ""}
        />
      ) : (
        <div className="space-y-4">
          {/* Main Stage with Zoom */}
          <div
            className="relative aspect-square w-full rounded-2xl overflow-hidden bg-canvas border border-brandBorder cursor-crosshair group shadow-card"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <Image
              src={product.images[selectedImageIndex] || "/placeholder.jpg"}
              alt={`${product.name} - View ${selectedImageIndex + 1}`}
              fill
              priority
              className={`object-cover transition-transform duration-200 ease-out ${
                isZoomed ? "scale-150" : "scale-100"
              }`}
              style={
                isZoomed
                  ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` }
                  : undefined
              }
            />

            {/* Hover hint */}
            <div className="absolute bottom-3 right-3 pointer-events-none opacity-80 group-hover:opacity-0 transition-opacity">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-surface/90 text-burgundy-900 border border-brandBorder shadow-xs">
                Hover to zoom
              </span>
            </div>
          </div>

          {/* Thumbnail Carousel */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImageIndex === idx
                      ? "border-burgundy-900 shadow-md ring-2 ring-gold-400/40"
                      : "border-brandBorder hover:border-burgundy-300 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
