"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, summary } =
    useCart();

  if (cart.length === 0) {
    return (
      <RevealSection variant="revealScale" delay={0.05} className="max-w-4xl mx-auto px-4 py-20 sm:py-28 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-burgundy-50 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-800 shadow-xs">
          <ShoppingBag className="w-9 h-9" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-burgundy-950">
            Your Craft Bag is Empty
          </h1>
          <p className="text-xs sm:text-sm text-brandText-secondary max-w-sm mx-auto leading-relaxed">
            You have not added any handmade thread bangles or crochet products to your bag yet.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-burgundy-900 transition shadow-xs"
        >
          <span>Explore Handmade Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </RevealSection>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header */}
      <RevealSection variant="revealFade" delay={0.05} className="flex items-center justify-between pb-4 border-b border-brandBorder">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            Your Craft Bag ({summary.itemCount} {summary.itemCount === 1 ? "Item" : "Items"})
          </h1>
          <p className="text-xs text-brandText-secondary mt-0.5 font-sans">
            Review your customized sizes, colors, and order totals below.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-brandText-muted hover:text-rose-700 underline font-medium"
        >
          Clear Bag
        </button>
      </RevealSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Items List (Staggered Left Reveal) */}
        <div className="lg:col-span-7 space-y-4">
          <RevealStagger staggerDelay={0.08} delayChildren={0.05} className="space-y-4">
            {cart.map((item) => (
              <RevealItem key={item.id} variant="up">
                <div className="p-4 sm:p-5 rounded-3xl glass-feature flex flex-col sm:flex-row gap-4 shadow-subtle hover:border-gold-300 transition-all duration-300">
                  {/* Product Image */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-canvas border border-brandBorder shrink-0 shadow-xs">
                    <Image
                      src={item.product.images[0] || "/placeholder.jpg"}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/shop/${item.product.slug}`}
                          className="font-serif text-sm sm:text-base font-bold text-burgundy-950 hover:underline"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-brandText-muted hover:text-rose-700 p-1 transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-brandText-secondary">
                        {item.selectedSize && (
                          <span className="px-2 py-0.5 rounded-md bg-canvas border border-brandBorder">
                            Size: <strong>{item.selectedSize}</strong>
                          </span>
                        )}
                        {item.selectedColor && (
                          <span className="px-2 py-0.5 rounded-md bg-canvas border border-brandBorder">
                            Color: <strong>{item.selectedColor}</strong>
                          </span>
                        )}
                      </div>

                      {item.customizationText && (
                        <p className="text-xs text-burgundy-900 italic mt-2 bg-gold-50 p-2 rounded-xl border border-gold-200">
                          Personalization Note: &ldquo;{item.customizationText}&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Quantity and Line Total */}
                    <div className="flex items-center justify-between pt-3 border-t border-brandBorder/60">
                      <div className="flex items-center gap-2 border border-brandBorder rounded-xl bg-canvas px-2.5 py-1 shadow-2xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-brandText-secondary hover:text-burgundy-900 font-bold px-1"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold font-sans px-2 text-burgundy-950">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-brandText-secondary hover:text-burgundy-900 font-bold px-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-burgundy-950 font-sans">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                        <span className="text-[10px] text-brandText-muted block">
                          ({formatPrice(item.unitPrice)} each)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>

        {/* Order Summary Sidebar (Right Slide Reveal) */}
        <RevealSection variant="revealRight" delay={0.15} className="lg:col-span-5 space-y-6 glass-focus p-6 sm:p-8 rounded-3xl sticky top-28">
          <h3 className="font-serif text-lg font-bold text-burgundy-950 pb-3 border-b border-brandBorder">
            Transparent Cost Breakdown
          </h3>

          <div className="space-y-2.5 text-xs text-brandText-secondary">
            <div className="flex justify-between">
              <span>Product Subtotal</span>
              <span className="font-semibold text-brandText-primary font-sans">
                {formatPrice(summary.subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tracked Delivery (Andhra Pradesh)</span>
              <span className="font-semibold text-brandText-primary font-sans">
                {formatPrice(summary.deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-brandBorder font-bold text-base text-burgundy-950">
              <span>Total Order Value</span>
              <span className="font-sans text-burgundy-900">
                {formatPrice(summary.total)}
              </span>
            </div>
          </div>

          {/* 50% Advance Highlight */}
          <div className="p-4 rounded-2xl bg-gold-50/90 border border-gold-300 space-y-2 text-xs shadow-2xs">
            <div className="flex items-center justify-between font-bold text-burgundy-950">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-700" />
                50% Advance Required:
              </span>
              <span className="text-base font-serif text-burgundy-900 font-bold">
                {formatPrice(summary.advanceRequired)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-brandText-secondary">
              <span>Remaining Balance (due on dispatch):</span>
              <span className="font-sans font-semibold">
                {formatPrice(summary.remainingAmount)}
              </span>
            </div>
            <p className="text-[10px] text-burgundy-900/80 italic pt-1 border-t border-gold-200">
              * Submitting checkout sends your order request to our home studio. 50% advance is paid only after we confirm availability & scheduling.
            </p>
          </div>

          {/* Checkout CTA */}
          <Link
            href="/checkout"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-burgundy-950 text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-burgundy-900 transition shadow-sm"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealSection>
      </div>
    </div>
  );
}
