import React from "react";
import Link from "next/link";
import { Truck, Clock, Sparkles, ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-bold border border-emerald-200">
          <Truck className="w-3.5 h-3.5 text-emerald-700" />
          <span>Delivery & Preparation</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950">
          Shipping & Preparation Timeline
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed">
          Clear delivery guidelines, packaging details, and timelines for our handmade items.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-brandBorder space-y-6 text-xs sm:text-sm text-brandText-primary leading-relaxed shadow-subtle">
        <section className="space-y-2">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            1. Ready-to-Ship vs. Made-to-Order
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1">
              <strong className="text-emerald-950 block">
                Ready to Ship Items
              </strong>
              <p className="text-emerald-900 text-xs">
                Items already completed in our studio inventory. Dispatched within <strong>24–48 hours</strong> of confirmed order.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
              <strong className="text-amber-950 block">
                Made to Order Items
              </strong>
              <p className="text-amber-900 text-xs">
                Handcrafted upon order. Requires <strong>3–7 crafting days</strong> depending on stone intricacy and size selection.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            2. Delivery Charges & Andhra Pradesh Coverage
          </h2>
          <p>
            We deliver to all 26 districts across <strong>Andhra Pradesh</strong> with a flat tracked delivery rate of <strong className="text-burgundy-900">₹{BRAND_CONFIG.deliveryFeeAndhraPradesh}</strong>.
          </p>
          <p>
            Deliveries to other Indian states are charged at ₹{BRAND_CONFIG.deliveryFeeRestOfIndia}.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            3. Protective Gift Packaging
          </h2>
          <p>
            Every bangle set is cushioned in anti-tarnish bubble casing, wrapped in tissue, and placed in sturdy corrugated kraft gift boxes to prevent any crushing during courier handling.
          </p>
        </section>
      </div>
    </div>
  );
}
