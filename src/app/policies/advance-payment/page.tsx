import React from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

export default function AdvancePaymentPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-100 text-burgundy-950 text-xs font-bold border border-gold-300">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-700" />
          <span>Transparent Artisan Policy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950">
          50% Advance Payment Policy
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed">
          Why Butterfly Boutique operates on a genuine 50% advance payment model and how your transactions are protected.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-brandBorder space-y-6 text-xs sm:text-sm text-brandText-primary leading-relaxed shadow-subtle">
        <section className="space-y-2">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            1. Why We Use a 50% Advance Model
          </h2>
          <p>
            Butterfly Boutique is a home-based artisan business. Unlike mass factories that produce millions of identical items, every thread bangle set and crochet piece is handcrafted specifically upon receiving your order.
          </p>
          <p>
            Raw materials—such as pure mulberry silk threads, Kundan gemstones, zari laces, and cotton yarns—are custom-cut and allocated directly for your order. A 50% advance confirms your genuine commitment and allows us to purchase dedicated supplies without risking business losses.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            2. When Is the 50% Advance Paid?
          </h2>
          <p>
            You are <strong>never charged immediately</strong> at checkout.
          </p>
          <ol className="list-decimal list-inside space-y-1.5 text-brandText-secondary pl-2">
            <li>You submit an order request on the website.</li>
            <li>Our artisan reviews your size, color, and address details.</li>
            <li>We confirm the schedule with you on WhatsApp / Phone.</li>
            <li>Only then is your order status updated to <strong className="text-burgundy-900">50% ADVANCE PENDING</strong>.</li>
            <li>You pay the 50% advance via verified UPI / QR / Card.</li>
            <li>Handcrafted preparation begins!</li>
          </ol>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            3. When Is the Remaining 50% Due?
          </h2>
          <p>
            The remaining 50% balance is payable when your order is completed, photographed, quality-checked, and boxed ready for courier dispatch. We will send you photos of your finished creation prior to final dispatch.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            4. Verified Payment Security
          </h2>
          <p>
            Payments are securely routed via UPI (VPA: <span className="font-mono font-bold text-burgundy-900">{BRAND_CONFIG.phone}@upi</span>) or secure payment gateway. We verify every transaction reference before advancing status to guarantee mutual peace of mind.
          </p>
        </section>
      </div>

      <div className="text-center pt-2">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800"
        >
          <span>Explore Handcrafted Shop</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
