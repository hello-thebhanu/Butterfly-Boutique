"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { cart, isOpen, closeCart, updateQuantity, removeFromCart, summary } =
    useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-burgundy-950/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      {/* Slide-out Cart Container (Level 4 Focus Glass) */}
      <div className="relative w-full max-w-md glass-focus h-full flex flex-col justify-between overflow-y-auto z-10 animate-slide-up">
        {/* Cart Header */}
        <div className="p-5 border-b border-brandBorder flex items-center justify-between bg-canvas/60">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-burgundy-900" />
            <h3 className="font-serif text-lg font-bold text-burgundy-950">
              Your Craft Bag ({summary.itemCount})
            </h3>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 text-brandText-muted hover:text-burgundy-900 rounded-xl hover:bg-canvas transition"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 px-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-burgundy-50 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-700 shadow-xs">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-lg font-bold text-burgundy-950">
                Your bag is empty
              </h4>
              <p className="text-xs text-brandText-secondary max-w-xs mx-auto leading-relaxed">
                Explore our handcrafted thread bangles, crochet creations, and personalized gifts.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-xs"
              >
                <span>Browse Collections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3.5 rounded-2xl glass-ambient relative group transition-all duration-300 hover:border-gold-300"
              >
                {/* Product Thumbnail */}
                <div className="w-20 h-20 rounded-xl overflow-hidden relative bg-surface shrink-0 border border-brandBorder shadow-xs">
                  <Image
                    src={item.product.images[0] || "/placeholder.jpg"}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${item.product.slug}`}
                        onClick={closeCart}
                        className="font-serif text-xs font-bold text-burgundy-950 hover:underline line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-brandText-muted hover:text-rose-700 p-0.5 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Variant details */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-brandText-secondary">
                      {item.selectedSize && (
                        <span className="px-2 py-0.5 rounded-md bg-surface border border-brandBorder">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="px-2 py-0.5 rounded-md bg-surface border border-brandBorder">
                          Color: {item.selectedColor}
                        </span>
                      )}
                    </div>

                    {item.customizationText && (
                      <p className="text-[10px] text-burgundy-800 italic mt-1 bg-gold-50 px-2 py-0.5 rounded-md border border-gold-200 line-clamp-1">
                        Note: &ldquo;{item.customizationText}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-brandBorder/60">
                    <div className="flex items-center gap-2 border border-brandBorder rounded-lg bg-surface px-2 py-0.5 shadow-2xs">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="text-brandText-secondary hover:text-burgundy-900"
                        title="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold font-sans px-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="text-brandText-secondary hover:text-burgundy-900"
                        title="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-burgundy-900 font-sans">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary & 50% Advance Breakdown Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-brandBorder bg-canvas/80 space-y-3.5">
            {/* Transparent Cost Breakdown */}
            <div className="space-y-1.5 text-xs text-brandText-secondary">
              <div className="flex justify-between">
                <span>Product Subtotal</span>
                <span className="font-semibold text-brandText-primary">
                  {formatPrice(summary.subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tracked Delivery (Andhra Pradesh)</span>
                <span className="font-semibold text-brandText-primary">
                  {formatPrice(summary.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-brandBorder font-bold text-sm text-burgundy-950">
                <span>Total Order Amount</span>
                <span>{formatPrice(summary.total)}</span>
              </div>
            </div>

            {/* 50% Advance Highlight Box */}
            <div className="p-3.5 rounded-2xl bg-gold-50/90 border border-gold-300/80 space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-burgundy-950">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold-700" />
                  50% Advance Required:
                </span>
                <span className="text-sm text-burgundy-900 font-serif font-bold">
                  {formatPrice(summary.advanceRequired)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-brandText-secondary">
                <span>Remaining 50% (due before shipping):</span>
                <span>{formatPrice(summary.remainingAmount)}</span>
              </div>
              <p className="text-[10px] text-burgundy-900/80 italic pt-1 border-t border-gold-200">
                * You only submit an order request now. 50% advance is requested after admin confirms your order.
              </p>
            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-burgundy-950 text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-burgundy-900 transition shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
