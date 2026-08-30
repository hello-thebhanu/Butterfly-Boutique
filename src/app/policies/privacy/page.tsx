import React from "react";
import { Lock, ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-50 text-burgundy-900 text-xs font-bold border border-burgundy-200">
          <Lock className="w-3.5 h-3.5 text-burgundy-700" />
          <span>Customer Privacy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950">
          Privacy & Data Protection Policy
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed">
          How Butterfly Boutique safeguards your contact details, phone numbers, and delivery information.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-brandBorder space-y-6 text-xs sm:text-sm text-brandText-primary leading-relaxed shadow-subtle">
        <section className="space-y-2">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            1. Zero Data Selling
          </h2>
          <p>
            We respect your privacy completely. Your name, email, phone numbers (including alternative contacts), and Andhra Pradesh address are used strictly for order fulfillment, courier delivery, and customer communication.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            2. Google Authentication Security
          </h2>
          <p>
            When signing in via Google, we only receive your verified email and name. We never have access to your Google account password.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            3. Payment Data Protection
          </h2>
          <p>
            All payment transactions occur through verified UPI VPAs and certified banking gateways. We never store or capture raw credit card CVVs or net banking passwords.
          </p>
        </section>
      </div>
    </div>
  );
}
