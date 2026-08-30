import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowRight } from "lucide-react";

export default function CancellationPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-900 text-xs font-bold border border-rose-200">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-700" />
          <span>Honest Customer Policy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950">
          Cancellation & Return Policy
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed">
          Clear and fair rules regarding cancellations, modifications, and returns for handmade goods.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-brandBorder space-y-6 text-xs sm:text-sm text-brandText-primary leading-relaxed shadow-subtle">
        <section className="space-y-2">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            1. Order Cancellations
          </h2>
          <p>
            You can cancel any order request freely <strong>before paying the 50% advance</strong> with zero penalty.
          </p>
          <p>
            Once the 50% advance has been paid and materials have been cut/wound, cancellations are subject to a nominal material deduction since silk threads wound onto specific frames cannot be rewound.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            2. Transit Damage Guarantee
          </h2>
          <p>
            If your package arrives with physical damage or missing pieces during courier handling, please share an unboxing video within 24 hours on WhatsApp (<strong className="text-burgundy-900">+91 8688697656</strong>). We will immediately handcraft a complimentary replacement or issue a full refund.
          </p>
        </section>
      </div>
    </div>
  );
}
