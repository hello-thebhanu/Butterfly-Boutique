import React from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function CustomOrderPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-100 text-burgundy-950 text-xs font-bold border border-gold-300">
          <Sparkles className="w-3.5 h-3.5 text-gold-700" />
          <span>Bespoke Handcrafted Policy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy-950">
          Custom Order Guidelines
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed">
          How bespoke bridal bangle sets and personalized crochet orders are handled at Butterfly Boutique.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-brandBorder space-y-6 text-xs sm:text-sm text-brandText-primary leading-relaxed shadow-subtle">
        <section className="space-y-2">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            1. Saree & Outfit Color Matching
          </h2>
          <p>
            When requesting custom bridal bangles, you can attach high-resolution photos of your saree blouse border or festive fabric. We will cross-match our pure silk thread spools under natural sunlight to achieve the closest harmonious match.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            2. Custom Order Workflow
          </h2>
          <p>
            Custom orders strictly follow our six-step quality pipeline:
          </p>
          <div className="p-3 bg-canvas rounded-xl border border-brandBorder text-xs space-y-1">
            <p><strong>1. Brief Submission</strong> $\rightarrow$ You submit design requirements & photos</p>
            <p><strong>2. Artisan Review</strong> $\rightarrow$ We verify material availability</p>
            <p><strong>3. Price Quote</strong> $\rightarrow$ We quote total price and estimated days</p>
            <p><strong>4. Customer Approval & 50% Advance</strong> $\rightarrow$ You confirm and pay 50% advance</p>
            <p><strong>5. Production & Photo Approval</strong> $\rightarrow$ We handcraft and share photos of the finished set</p>
            <p><strong>6. Dispatch</strong> $\rightarrow$ Safely boxed & dispatched with tracking</p>
          </div>
        </section>

        <section className="space-y-2 pt-4 border-t border-brandBorder">
          <h2 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
            3. Lead Times
          </h2>
          <p>
            Custom bridal sets typically require <strong>5 to 8 working days</strong> of crafting. During peak wedding and festival seasons, we advise booking at least 2 weeks in advance.
          </p>
        </section>
      </div>

      <div className="text-center">
        <Link
          href="/custom-creations"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800"
        >
          <span>Open Custom Creations Studio</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
