"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Scissors,
  Feather,
} from "lucide-react";
import { Product } from "@/types";
import { getStoredProducts } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { BRAND_CONFIG } from "@/lib/constants";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import ProductGallery from "@/components/product/ProductGallery";
import VariantSelector from "@/components/product/VariantSelector";
import PrepTimeBadge from "@/components/product/PrepTimeBadge";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import ProductCard from "@/components/product/ProductCard";
import ThreadMotif from "@/components/brand/ThreadMotif";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  // Variant States
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [customizationText, setCustomizationText] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    const products = getStoredProducts();
    setAllProducts(products);
    const found = products.find((p) => p.slug === slug);
    if (found) {
      setProduct(found);
      setSelectedSize(found.availableSizes[0] || "Standard");
      setSelectedColor(found.availableColors[0]?.name || "Default");
    }
  }, [slug]);

  if (!product && allProducts.length > 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
          Handmade Creation Not Found
        </h2>
        <p className="text-xs text-brandText-secondary font-sans">
          The requested creation may have been archived or customized for a private client.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-xs"
        >
          <span>Back to Craft Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  if (!product) return null;

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      customizationText: customizationText.trim() || undefined,
      quantity,
    });
    showToast(
      "Added to Craft Bag",
      `${product.name} (${selectedSize}, ${selectedColor}) added to bag.`,
      "success"
    );
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Butterfly Boutique! I'm interested in ordering '${product.name}' (SKU: ${product.sku}, Size: ${selectedSize}, Color: ${selectedColor}). Is it available for crafting?`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Breadcrumb Navigation */}
      <RevealSection variant="revealFade" delay={0.05}>
        <nav className="flex items-center gap-2 text-xs text-brandText-secondary overflow-x-auto whitespace-nowrap font-sans">
          <Link href="/" className="hover:text-burgundy-900 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brandBorder" />
          <Link href="/shop" className="hover:text-burgundy-900 transition">
            Catalog
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brandBorder" />
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-burgundy-900 transition"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brandBorder" />
          <span className="text-burgundy-950 font-semibold truncate max-w-xs">
            {product.name}
          </span>
        </nav>
      </RevealSection>

      {/* Main Editorial Catalogue Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Tactile Gallery & 360° Studio Viewer (60%) */}
        <RevealSection variant="revealLeft" delay={0.1} duration={0.75} className="lg:col-span-7 sticky top-28">
          <ProductGallery product={product} />
        </RevealSection>

        {/* Right Column: Editorial Details, Pricing & Purchase Controls (40%) */}
        <RevealSection variant="revealRight" delay={0.15} duration={0.75} className="lg:col-span-5 space-y-6">
          {/* Header Info */}
          <div className="space-y-3 pb-4 border-b border-[#E8DCCB]">
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-burgundy-900">
                {product.categoryName}
              </span>
              <span className="text-xs text-[#E8DCCB]">•</span>
              <span className="text-xs text-brandText-muted font-mono">
                {product.sku}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950 leading-tight">
              {product.name}
            </h1>

            <div className="pt-1">
              <PrepTimeBadge
                status={product.status}
                preparationDays={product.preparationDays}
              />
            </div>
          </div>

          {/* Pricing & 50% Advance Summary Box */}
          <div className="p-6 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] space-y-3 shadow-sm">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-brandText-secondary block font-sans tracking-wider">
                  Handmade Boutique Price
                </span>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="font-sans text-3xl font-bold text-burgundy-950">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-brandText-muted line-through font-sans">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right text-[11px] text-brandText-secondary space-y-0.5 font-sans">
                <span className="font-semibold text-emerald-800 block">
                  Tracked AP Courier ₹80
                </span>
                <span>Due on Dispatch: {formatPrice(Math.round(product.price * 0.5))}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8DCCB] flex items-center justify-between text-xs font-semibold text-burgundy-950 font-sans">
              <span className="flex items-center gap-1.5 text-gold-800">
                <ShieldCheck className="w-4 h-4 text-gold-700" />
                <span>50% Advance on Confirmation:</span>
              </span>
              <span className="font-serif text-base font-bold text-burgundy-900">
                {formatPrice(Math.round(product.price * 0.5))}
              </span>
            </div>
          </div>

          {/* Product Description & Artisan Note */}
          <div className="space-y-3 text-xs sm:text-sm text-brandText-primary leading-relaxed font-sans">
            <p>{product.description}</p>
            {product.storyNotes && (
              <div className="p-4 rounded-2xl bg-[#FAF4EC] border-l-4 border-burgundy-900 italic text-brandText-secondary space-y-1">
                <span className="font-bold text-burgundy-950 not-italic block flex items-center gap-1.5 font-serif text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-gold-700" />
                  <span>Artisan Home Studio Note:</span>
                </span>
                <span>&ldquo;{product.storyNotes}&rdquo;</span>
              </div>
            )}
          </div>

          {/* Materials List */}
          <div className="space-y-2 pt-2 border-t border-[#E8DCCB]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-burgundy-950 font-serif">
              Handcrafted Materials:
            </h4>
            <div className="flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1 rounded-full bg-white border border-[#E8DCCB] text-xs font-medium text-brandText-secondary font-sans shadow-2xs"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Variant Selector */}
          <div className="pt-2 border-t border-[#E8DCCB]">
            <VariantSelector
              product={product}
              selectedSize={selectedSize}
              onSizeChange={setSelectedSize}
              selectedColor={selectedColor}
              onColorChange={setSelectedColor}
              customizationText={customizationText}
              onCustomizationChange={setCustomizationText}
              quantity={quantity}
              onQuantityChange={setQuantity}
            />
          </div>

          {/* Actions: Add to Bag & WhatsApp Concierge */}
          <div className="space-y-3 pt-4 border-t border-[#E8DCCB]">
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-burgundy-950 text-[#FFFDF9] text-xs sm:text-sm font-bold hover:bg-burgundy-900 transition-all duration-300 shadow-md active:scale-[0.99]"
            >
              <ShoppingBag className="w-4 h-4 text-gold-400" />
              <span>
                Add to Craft Bag • {formatPrice(product.price * quantity)}
              </span>
            </button>

            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-50 transition-all duration-300 font-sans shadow-2xs"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Ask Artisan on WhatsApp ({BRAND_CONFIG.whatsappDisplay})</span>
            </a>
          </div>
        </RevealSection>
      </div>

      {/* Customer Reviews Spread */}
      <RevealSection variant="revealUp" delay={0.2}>
        <ReviewsSection productId={product.id} productName={product.name} />
      </RevealSection>

      {/* Related Handcrafted Creations */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-10 border-t border-[#E8DCCB]">
          <RevealSection variant="revealMask" delay={0.1} className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-burgundy-950">
              You May Also Love
            </h3>
            <Link
              href={`/shop?category=${product.category}`}
              className="text-xs font-bold text-burgundy-900 hover:underline flex items-center gap-1 font-sans"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </RevealSection>

          <RevealStagger staggerDelay={0.08} delayChildren={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <RevealItem key={p.id} variant="scale">
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      )}
    </div>
  );
}
