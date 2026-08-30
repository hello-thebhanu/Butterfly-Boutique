"use client";

import React from "react";
import { Sparkles, Heart, Palette, MessageCircle, Clock, ShieldCheck, Scissors, Feather } from "lucide-react";
import CustomOrderForm from "@/components/custom/CustomOrderForm";
import { BRAND_CONFIG } from "@/lib/constants";
import ThreadMotif from "@/components/brand/ThreadMotif";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

export default function CustomCreationsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Editorial Header */}
      <RevealSection variant="revealMask" delay={0.05} className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-100 border border-gold-300 text-burgundy-950 text-xs font-bold shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-gold-700" />
          <span>Bespoke Handcrafted Atelier</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-burgundy-950">
          Custom Creations Studio
        </h1>

        <p className="text-xs sm:text-base text-brandText-secondary leading-relaxed max-w-xl mx-auto font-sans">
          Have an upcoming wedding, festive ceremony, or special saree blouse? We hand-dye and wrap silk threads matched exactly to your fabric swatches and hand-crochet personalized gifts.
        </p>

        <ThreadMotif variant="needle-thread" color="#8C2D40" />
      </RevealSection>

      {/* 4-Step Atelier Process Spread */}
      <RevealStagger staggerDelay={0.08} delayChildren={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        <RevealItem variant="blur">
          <div className="p-6 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] space-y-2.5 text-center shadow-sm h-full flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-burgundy-950 text-[#FFFDF9] font-serif font-bold text-xs flex items-center justify-center mx-auto shadow-2xs">
                1
              </span>
              <h4 className="font-serif text-sm font-bold text-burgundy-950 pt-2">
                Share Saree & Photos
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed font-sans pt-1">
                Upload your saree swatch, wrist size (2.2–2.8), and desired Kundan stone density below.
              </p>
            </div>
            <span className="text-[10px] uppercase font-bold text-burgundy-900 tracking-wider font-sans">
              Step 1 • Brief
            </span>
          </div>
        </RevealItem>

        <RevealItem variant="blur">
          <div className="p-6 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] space-y-2.5 text-center shadow-sm h-full flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-burgundy-950 text-[#FFFDF9] font-serif font-bold text-xs flex items-center justify-center mx-auto shadow-2xs">
                2
              </span>
              <h4 className="font-serif text-sm font-bold text-burgundy-950 pt-2">
                Artisan Price Quote
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed font-sans pt-1">
                We review materials, calculate handcrafting days, and provide a transparent quote on WhatsApp.
              </p>
            </div>
            <span className="text-[10px] uppercase font-bold text-burgundy-900 tracking-wider font-sans">
              Step 2 • Review
            </span>
          </div>
        </RevealItem>

        <RevealItem variant="blur">
          <div className="p-6 rounded-3xl bg-gold-50/90 border border-gold-300 space-y-2.5 text-center shadow-sm h-full flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-gold-600 text-white font-serif font-bold text-xs flex items-center justify-center mx-auto shadow-2xs">
                3
              </span>
              <h4 className="font-serif text-sm font-bold text-burgundy-950 pt-2">
                50% Advance Lock
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed font-sans pt-1">
                You approve the quote and pay a verified 50% advance via UPI / Card to allocate materials.
              </p>
            </div>
            <span className="text-[10px] uppercase font-bold text-gold-800 tracking-wider font-sans">
              Step 3 • 50% Advance
            </span>
          </div>
        </RevealItem>

        <RevealItem variant="blur">
          <div className="p-6 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] space-y-2.5 text-center shadow-sm h-full flex flex-col justify-between">
            <div>
              <span className="w-8 h-8 rounded-full bg-burgundy-950 text-[#FFFDF9] font-serif font-bold text-xs flex items-center justify-center mx-auto shadow-2xs">
                4
              </span>
              <h4 className="font-serif text-sm font-bold text-burgundy-950 pt-2">
                Handmade & Dispatched
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed font-sans pt-1">
                Wound with love, boxed securely, and dispatched with live tracking to your doorstep.
              </p>
            </div>
            <span className="text-[10px] uppercase font-bold text-burgundy-900 tracking-wider font-sans">
              Step 4 • Delivery
            </span>
          </div>
        </RevealItem>
      </RevealStagger>

      {/* Custom Creation Request Form */}
      <RevealSection variant="revealScale" delay={0.2}>
        <CustomOrderForm />
      </RevealSection>
    </div>
  );
}
