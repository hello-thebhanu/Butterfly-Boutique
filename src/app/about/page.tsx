"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, CheckCircle2, ArrowRight, ShieldCheck, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Hero (Mask & Fade Reveals) */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <RevealSection variant="revealDown" delay={0.05}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-900 text-xs font-semibold shadow-2xs">
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            <span>Our Handmade Story</span>
          </div>
        </RevealSection>

        <RevealSection variant="revealMask" delay={0.15}>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-burgundy-950">
            Crafted from Home with Love & Patience
          </h1>
        </RevealSection>

        <RevealSection variant="revealFade" delay={0.25}>
          <p className="text-xs sm:text-base text-brandText-secondary leading-relaxed font-sans">
            Butterfly Boutique is a home-based artisan studio in Andhra Pradesh dedicated to the beauty of slow, meaningful handcraftsmanship.
          </p>
        </RevealSection>
      </div>

      {/* Story Narrative (Left / Right Directional Reveals) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <RevealSection variant="revealLeft" delay={0.1} duration={0.8} className="lg:col-span-6 space-y-5 text-xs sm:text-sm text-brandText-primary leading-relaxed">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            How It All Started
          </h2>
          <p>
            What began as a quiet creative corner at home—wrapping vibrant silk threads around lightweight bangle cores and experimenting with crochet granny squares—has blossomed into <strong className="text-burgundy-950">Butterfly Boutique</strong>.
          </p>
          <p>
            In a world filled with mass-produced plastic accessories and generic factory-made items, we believe that true elegance lies in the warmth of hands at work. Every single silk bangle requires hours of delicate winding so that the thread never slips or frays, and every crochet motif is stitched loop by loop.
          </p>
          <p>
            We take pride in remaining an authentic home boutique. We personally inspect each piece, chat directly with every customer on WhatsApp, match silk threads to saree fabrics, and carefully gift-box each order before dispatch.
          </p>

          <div className="pt-3 flex items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
            >
              <span>Explore Our Handcrafts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealSection>

        <RevealSection variant="revealRight" delay={0.2} duration={0.8} className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-feature shadow-card">
            <Image
              src="/products/thread-bangles/royal-kundan-wine-front.svg"
              alt="Silk thread bangle craftsmanship"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-feature shadow-card mt-6">
            <Image
              src="/products/yarn-crochet/sunflower-tote-front.svg"
              alt="Sunflower crochet craftsmanship"
              fill
              className="object-cover"
            />
          </div>
        </RevealSection>
      </div>

      {/* Core Values (Level 3 Feature Glass - Staggered Blur Reveal) */}
      <RevealSection variant="revealScale" delay={0.1} className="p-8 sm:p-14 rounded-3xl glass-feature space-y-8 shadow-subtle">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest font-bold text-burgundy-800">
            Our Guiding Values
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            What We Stand For
          </h3>
        </div>

        <RevealStagger staggerDelay={0.1} delayChildren={0.05} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RevealItem variant="blur">
            <div className="p-6 rounded-2xl glass-ambient space-y-2.5 shadow-xs h-full">
              <div className="w-10 h-10 rounded-full bg-burgundy-100 flex items-center justify-center text-burgundy-900 shadow-2xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-sm font-bold text-burgundy-950">
                Authentic Handmade
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed">
                No dropshipping, no automated factory molds. Real human patience and fine craft in every product.
              </p>
            </div>
          </RevealItem>

          <RevealItem variant="blur">
            <div className="p-6 rounded-2xl glass-ambient space-y-2.5 shadow-xs h-full">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-800 shadow-2xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-sm font-bold text-burgundy-950">
                Transparent Pricing & Advance
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed">
                Honest 50% advance model. No hidden charges or manufactured urgency. Fair pricing for real work.
              </p>
            </div>
          </RevealItem>

          <RevealItem variant="blur">
            <div className="p-6 rounded-2xl glass-ambient space-y-2.5 shadow-xs h-full">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 shadow-2xs">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-sm font-bold text-burgundy-950">
                Personal Artisan Care
              </h4>
              <p className="text-xs text-brandText-secondary leading-relaxed">
                Direct communication for color customisation, wrist measurement advice, and order updates on WhatsApp.
              </p>
            </div>
          </RevealItem>
        </RevealStagger>
      </RevealSection>
    </div>
  );
}
