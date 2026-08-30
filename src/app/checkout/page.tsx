"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/lib/utils";
import { createOrderFromCart } from "@/lib/store";
import AddressForm from "@/components/address/AddressForm";
import { CustomerAddress } from "@/types";
import RevealSection from "@/components/motion/RevealSection";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, summary } = useCart();
  const { user, isAuthenticated, loginWithGoogle, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [orderNotes, setOrderNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <RevealSection variant="revealScale" delay={0.05} className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-burgundy-50 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-850 shadow-xs">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
          Your Craft Bag is Empty
        </h2>
        <p className="text-xs text-brandText-secondary max-w-sm mx-auto">
          Add items to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-xs"
        >
          <span>Return to Shop</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </RevealSection>
    );
  }

  const handleSaveAndSubmit = (data: {
    fullName: string;
    primaryPhone: string;
    alternativePhone1?: string;
    alternativePhone2?: string;
    address: CustomerAddress;
  }) => {
    setIsSubmitting(true);

    // Save profile state
    updateProfile({
      fullName: data.fullName,
      primaryPhone: data.primaryPhone,
      alternativePhone1: data.alternativePhone1,
      alternativePhone2: data.alternativePhone2,
      address: data.address,
    });

    const activeProfile = {
      id: user?.id || `usr_${Date.now()}`,
      email: user?.email || "customer@example.com",
      fullName: data.fullName,
      primaryPhone: data.primaryPhone,
      alternativePhone1: data.alternativePhone1,
      alternativePhone2: data.alternativePhone2,
      address: data.address,
    };

    setTimeout(() => {
      const order = createOrderFromCart(cart, activeProfile, orderNotes);
      setIsSubmitting(false);
      showToast(
        "Order Request Submitted!",
        `Order ${order.orderNumber} is now under artisan review.`,
        "success"
      );
      router.push(`/orders/${order.id}`);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header (Mask Reveal) */}
      <RevealSection variant="revealMask" delay={0.05} className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs uppercase tracking-widest font-bold text-burgundy-800">
          Secure Order Request
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950">
          Complete Your Order Request
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed font-sans">
          Provide your Andhra Pradesh delivery address and contact phone numbers for artisan verification.
        </p>
      </RevealSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Auth / Address Form (Left Slide Reveal) */}
        <RevealSection variant="revealLeft" delay={0.1} className="lg:col-span-7 space-y-6">
          {!isAuthenticated ? (
            /* Google Sign In Gate (Level 3 Glass) */
            <div className="glass-feature p-6 sm:p-10 rounded-3xl text-center space-y-4 shadow-subtle">
              <div className="w-14 h-14 rounded-full bg-burgundy-50 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-900 shadow-xs">
                <User className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl font-bold text-burgundy-950">
                  Sign in with Google to Continue
                </h3>
                <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed">
                  One-tap secure Google login to track your handmade orders, manage delivery addresses, and communicate with the artisan.
                </p>
              </div>

              <button
                onClick={() => loginWithGoogle()}
                className="inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-sm hover:-translate-y-0.5"
              >
                <span>Continue with Google</span>
              </button>
            </div>
          ) : (
            /* Address & Contact Information Form */
            <div className="space-y-6">
              <div className="p-4 rounded-2xl glass-ambient flex items-center justify-between shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-burgundy-900 text-[#FFFDF9] flex items-center justify-center text-xs font-bold font-serif shadow-xs">
                    {user?.fullName?.charAt(0) || "U"}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-burgundy-950 block">
                      Signed in as {user?.fullName}
                    </span>
                    <span className="text-[11px] text-brandText-secondary font-sans">
                      {user?.email}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-semibold shadow-2xs">
                  Google Verified
                </span>
              </div>

              <AddressForm
                profile={user}
                onSave={handleSaveAndSubmit}
                submitButtonText={
                  isSubmitting
                    ? "Submitting Order Request..."
                    : "Submit Order Request to Artisan"
                }
              />
            </div>
          )}
        </RevealSection>

        {/* Right Column: Order Summary & 50% Advance Explanation (Right Slide Reveal) */}
        <RevealSection variant="revealRight" delay={0.15} className="lg:col-span-5 space-y-6 glass-focus p-6 sm:p-8 rounded-3xl sticky top-28">
          <h3 className="font-serif text-lg font-bold text-burgundy-950 pb-3 border-b border-brandBorder">
            Order Summary ({summary.itemCount} Items)
          </h3>

          {/* Quick Item List */}
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between text-xs py-2 border-b border-brandBorder/60"
              >
                <div className="min-w-0 pr-2">
                  <span className="font-semibold text-burgundy-950 block truncate">
                    {item.product.name}
                  </span>
                  <span className="text-[11px] text-brandText-secondary">
                    Qty: {item.quantity} • Size: {item.selectedSize}
                  </span>
                </div>
                <span className="font-bold text-burgundy-900 shrink-0 font-sans">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Transparent Cost Breakdown */}
          <div className="space-y-2 text-xs text-brandText-secondary pt-2">
            <div className="flex justify-between">
              <span>Product Subtotal</span>
              <span className="font-semibold text-brandText-primary font-sans">
                {formatPrice(summary.subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Delivery (Tracked Andhra Pradesh)</span>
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

          {/* 50% Advance Requirement Callout */}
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
              <span>Remaining Balance:</span>
              <span className="font-semibold">
                {formatPrice(summary.remainingAmount)} (Due on dispatch)
              </span>
            </div>
            <p className="text-[10px] text-burgundy-900/80 italic pt-1 border-t border-gold-200">
              ⚡ No payment is charged right now. You will pay the 50% advance via UPI / Card once our artisan confirms your order details.
            </p>
          </div>

          {/* Special Instruction for Artisan */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-secondary">
              Special Delivery Notes / Artisan Instructions (Optional)
            </label>
            <textarea
              rows={2}
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="e.g. Please deliver before Sunday evening / Gift wrapping requested..."
              className="w-full px-3.5 py-2.5 text-xs rounded-2xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800 font-sans"
            />
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
