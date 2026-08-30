"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Heart,
  MessageCircle,
  Instagram,
  CheckCircle2,
  Package,
  Layers,
  Rotate3d,
  Scissors,
  Feather,
} from "lucide-react";
import { Product } from "@/types";
import { getStoredProducts } from "@/lib/store";
import { BRAND_CONFIG } from "@/lib/constants";
import ProductCard from "@/components/product/ProductCard";
import ButterflyLogo from "@/components/brand/ButterflyLogo";
import ThreadMotif from "@/components/brand/ThreadMotif";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getStoredProducts());
  }, []);

  const threadBangles = products.filter((p) => p.category === "thread-bangles");
  const yarnCrochet = products.filter((p) => p.category === "yarn-crochet");

  return (
    <div className="space-y-20 sm:space-y-36 bg-[#FAF7F2] overflow-hidden">
      {/* ==================================================== */}
      {/* 1. SIGNATURE HERO: EDITORIAL DEEP BURGUNDY ATELIER   */}
      {/* ==================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#160206] via-[#24040D] to-[#160206] text-[#FFFDF9] pt-16 pb-20 sm:pt-24 sm:pb-32 px-4 sm:px-6 lg:px-8 border-b border-gold-500/20">
        {/* Controlled Atmospheric Lighting (Subtle, Not Neon) */}
        <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-burgundy-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#FFFDF9_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          {/* Left Column: Asymmetric Brand Authority & Manifesto */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Step 1: Artisan Origin Indicator */}
            <RevealSection variant="revealDown" delay={0.05} duration={0.6}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold-500/30 bg-burgundy-950/60 text-gold-300 text-xs font-semibold backdrop-blur-sm shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                <span>Home Artisan Studio • Andhra Pradesh</span>
              </div>
            </RevealSection>

            {/* Step 2: Primary BUTTERFLY BOUTIQUE Signature Lockup */}
            <RevealSection variant="revealScale" delay={0.15} duration={0.7}>
              <ButterflyLogo variant="hero" showTagline={true} />
            </RevealSection>

            {/* Step 3: High-Impact Editorial Statement */}
            <div className="space-y-4 pt-1 max-w-xl mx-auto lg:mx-0">
              <RevealSection variant="revealMask" delay={0.3} duration={0.75}>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#FFFDF9] leading-[1.18]">
                  Handmade pieces,{" "}
                  <span className="italic font-normal text-gold-300">
                    wound & stitched one at a time.
                  </span>
                </h1>
              </RevealSection>

              <RevealSection variant="revealFade" delay={0.4} duration={0.65}>
                <p className="text-xs sm:text-sm text-gold-100/80 leading-relaxed font-sans font-normal">
                  In a world of factory-molded plastics, we craft bespoke silk thread bangles and tactile yarn crochet treasures with the warmth of patient human hands.
                </p>
              </RevealSection>
            </div>

            {/* Step 4: Restrained Luxury Action Controls */}
            <RevealSection variant="revealUp" delay={0.5} duration={0.65}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-burgundy-950 text-xs font-bold border border-gold-200 shadow-md shadow-gold-500/15 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0"
                >
                  <span>Explore the Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 text-burgundy-950" />
                </Link>

                <Link
                  href="/custom-creations"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gold-500/30 bg-burgundy-950/40 text-gold-200 text-xs font-semibold backdrop-blur-sm hover:border-gold-400 hover:text-white transition-all duration-300"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>Custom Saree Matching</span>
                </Link>
              </div>
            </RevealSection>

            {/* Step 5: Tactile Trust Coordinates */}
            <RevealSection variant="revealFade" delay={0.6} duration={0.7}>
              <div className="pt-6 border-t border-burgundy-900/80 grid grid-cols-3 gap-4 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
                <div>
                  <span className="text-xs sm:text-sm font-bold text-gold-300 block font-serif">
                    100% Pure Silk
                  </span>
                  <span className="text-[11px] text-stone-400 font-sans">
                    Hand-wound thread
                  </span>
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-gold-300 block font-serif">
                    50% Advance
                  </span>
                  <span className="text-[11px] text-stone-400 font-sans">
                    Transparent workflow
                  </span>
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-gold-300 block font-serif">
                    Tracked AP Courier
                  </span>
                  <span className="text-[11px] text-stone-400 font-sans">
                    All 26 Districts
                  </span>
                </div>
              </div>
            </RevealSection>
          </div>

          {/* Right Column: Signature Physical Craft Showcase (Large Focal Anchor) */}
          <div className="lg:col-span-5 relative">
            <RevealSection variant="revealRight" delay={0.35} duration={0.85}>
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-3xl overflow-hidden bg-[#2D0612] border border-gold-500/30 shadow-2xl p-3">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-burgundy-950">
                  <Image
                    src="/products/thread-bangles/royal-kundan-wine-front.svg"
                    alt="Handcrafted Royal Wine Kundan Silk Thread Bangles by Butterfly Boutique"
                    fill
                    priority
                    className="object-cover"
                  />

                  {/* Refined Catalogue Plate with Tactile Craft Notes */}
                  <div className="absolute bottom-3 left-3 right-3 p-4 rounded-2xl bg-[#1A0308]/90 border border-gold-500/30 text-white backdrop-blur-md shadow-xl flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span className="text-[9px] uppercase font-bold text-gold-400 tracking-wider">
                          Signature Creation
                        </span>
                      </div>
                      <p className="font-serif text-sm font-bold text-[#FFFDF9]">
                        Royal Wine Kundan Bangle Set
                      </p>
                      <p className="text-[11px] text-stone-300 font-sans">
                        Mulberry silk • Hand-set Kundan stones
                      </p>
                    </div>

                    <Link
                      href="/shop/royal-kundan-silk-bangle-set"
                      className="px-4 py-2 rounded-full bg-gold-500 text-burgundy-950 text-xs font-bold hover:bg-gold-400 transition-all duration-300 shadow-xs shrink-0 flex items-center gap-1"
                    >
                      <span>View 360°</span>
                      <Rotate3d className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 2. THE EDITORIAL MANIFESTO: "CRAFTED, NOT GENERATED" */}
      {/* ==================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Oversized Editorial Typography (70%) */}
          <div className="lg:col-span-8 space-y-6">
            <RevealSection variant="revealDown" delay={0.05}>
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-burgundy-900 block">
                The Butterfly Manifesto
              </span>
            </RevealSection>

            <RevealSection variant="revealMask" delay={0.15}>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-burgundy-950 leading-[1.25]">
                We believe true elegance belongs to things made slowly with patience, fine silk thread, and caring hands.
              </h2>
            </RevealSection>

            <RevealSection variant="revealFade" delay={0.25}>
              <p className="text-xs sm:text-base text-brandText-secondary leading-relaxed max-w-2xl font-sans">
                Every bangle requires hours of delicate winding so that the silk never slips. Every crochet motif is looped stitch by stitch. There are no automated assembly lines or factory shortcuts here—only real craftsmanship crafted from our home studio in Andhra Pradesh.
              </p>
            </RevealSection>

            <RevealSection variant="revealLine" delay={0.35}>
              <ThreadMotif variant="needle-thread" color="#8C2D40" />
            </RevealSection>
          </div>

          {/* Right Column: Tactile Craft Palette & Dimensions (30%) */}
          <div className="lg:col-span-4">
            <RevealSection variant="revealRight" delay={0.2}>
              <div className="p-6 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] space-y-4 shadow-sm">
                <div className="flex items-center gap-2 pb-3 border-b border-[#E8DCCB]">
                  <Scissors className="w-4 h-4 text-burgundy-900" />
                  <h4 className="font-serif text-sm font-bold text-burgundy-950">
                    Artisan Studio Standards
                  </h4>
                </div>

                <ul className="space-y-2.5 text-xs text-brandText-secondary font-sans leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-burgundy-900 font-bold">•</span>
                    <span><strong>Pure Mulberry Silk:</strong> High-sheen thread for rich festive vibrancy.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-burgundy-900 font-bold">•</span>
                    <span><strong>Organic Milk Cotton:</strong> Ultra-soft yarn that retains crisp crochet shape.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-burgundy-900 font-bold">•</span>
                    <span><strong>Authentic Kundan:</strong> Hand-placed stones with zircon & zari embellishments.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-burgundy-900 font-bold">•</span>
                    <span><strong>Exact Wrist Sizing:</strong> Custom fits for 2.2, 2.4, 2.6, 2.8, and bridal kada sets.</span>
                  </li>
                </ul>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 3. DUAL EXHIBITION A: SILK THREAD BANGLES (JEWELLERY) */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-brandBorder">
            <RevealSection variant="revealMask" delay={0.05}>
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-burgundy-900">
                Collection 01 • Festive Jewels
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-burgundy-950 mt-1">
                Handmade Silk Thread Bangles
              </h2>
            </RevealSection>

            <RevealSection variant="revealFade" delay={0.15}>
              <Link
                href="/shop?category=thread-bangles"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-burgundy-900 hover:text-burgundy-700 underline underline-offset-4 font-sans"
              >
                <span>View Complete Bangle Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </RevealSection>
          </div>

          {/* Asymmetric 60/40 Exhibition Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Hero Showcase Card (60%) */}
            <div className="lg:col-span-7">
              <RevealSection variant="revealLeft" delay={0.1} className="h-full">
                <div className="relative h-full min-h-[420px] rounded-3xl overflow-hidden bg-[#2D0612] text-white p-8 sm:p-10 flex flex-col justify-between shadow-card border border-gold-500/20">
                  <div className="relative z-10 space-y-2 max-w-md">
                    <span className="px-3 py-1 rounded-full bg-gold-400 text-burgundy-950 text-[10px] font-bold uppercase tracking-wider">
                      Masterpiece Creation
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFDF9] pt-2">
                      Royal Kundan Silk Bangle Ensemble
                    </h3>
                    <p className="text-xs sm:text-sm text-gold-100/80 leading-relaxed font-sans">
                      Hand-wrapped with thousands of dense silk loops in deep regal wine. Adorned with faceted Kundan stones, micro-beaded zari lace, and protective velvet lining.
                    </p>
                  </div>

                  <div className="relative z-10 pt-6 flex items-center justify-between border-t border-gold-500/20">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gold-300 block">
                        Handmade Price
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-[#FFFDF9]">
                        ₹799 <span className="text-xs text-stone-300 font-sans font-normal">(50% Advance ₹400)</span>
                      </span>
                    </div>
                    <Link
                      href="/shop/royal-kundan-silk-bangle-set"
                      className="px-6 py-2.5 rounded-full bg-gold-500 text-burgundy-950 text-xs font-bold hover:bg-gold-400 transition-all duration-300 shadow-sm"
                    >
                      Inspect in 360° Studio
                    </Link>
                  </div>

                  {/* Atmospheric Background Image */}
                  <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                    <Image
                      src="/products/thread-bangles/royal-kundan-wine-front.svg"
                      alt="Royal Kundan Silk Bangle"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </RevealSection>
            </div>

            {/* Companion Product Cards (40%) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <RevealStagger staggerDelay={0.1} delayChildren={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {threadBangles.slice(1, 3).map((item) => (
                  <RevealItem key={item.id} variant="up">
                    <ProductCard product={item} />
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 4. DUAL EXHIBITION B: YARN CROCHET (SOFT & TACTILE)  */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-brandBorder">
            <RevealSection variant="revealMask" delay={0.05}>
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#7C5A38]">
                Collection 02 • Tactile Softcraft
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-burgundy-950 mt-1">
                Handmade Yarn Crochet Products
              </h2>
            </RevealSection>

            <RevealSection variant="revealFade" delay={0.15}>
              <Link
                href="/shop?category=yarn-crochet"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-burgundy-900 hover:text-burgundy-700 underline underline-offset-4 font-sans"
              >
                <span>View Complete Crochet Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </RevealSection>
          </div>

          {/* Asymmetric 40/60 Warm Crochet Exhibition Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Companion Product Cards (40%) */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between gap-6">
              <RevealStagger staggerDelay={0.1} delayChildren={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {yarnCrochet.slice(0, 2).map((item) => (
                  <RevealItem key={item.id} variant="up">
                    <ProductCard product={item} />
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>

            {/* Featured Crochet Story Card (60%) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <RevealSection variant="revealRight" delay={0.1} className="h-full">
                <div className="relative h-full min-h-[420px] rounded-3xl overflow-hidden bg-[#FAF4EC] text-burgundy-950 p-8 sm:p-10 flex flex-col justify-between shadow-card border border-[#E8DCCB]">
                  <div className="relative z-10 space-y-2 max-w-md">
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold uppercase tracking-wider">
                      Stitch-by-Stitch Art
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 pt-2">
                      Sunflower Cotton Granny Square Tote
                    </h3>
                    <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed font-sans">
                      Crocheted with organic milk cotton yarn. Features 13 interlocking floral granny square panels with reinforced shoulder straps, roomy interior, and soft organic drape.
                    </p>
                  </div>

                  <div className="relative z-10 pt-6 flex items-center justify-between border-t border-[#E8DCCB]">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-brandText-secondary block">
                        Handmade Price
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-burgundy-900">
                        ₹1,299 <span className="text-xs text-brandText-muted font-sans font-normal">(50% Advance ₹650)</span>
                      </span>
                    </div>
                    <Link
                      href="/shop/sunflower-cotton-crochet-tote-bag"
                      className="px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-bold hover:bg-burgundy-900 transition-all duration-300 shadow-sm"
                    >
                      Inspect in 360° Studio
                    </Link>
                  </div>

                  {/* Atmospheric Background Image */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <Image
                      src="/products/yarn-crochet/sunflower-tote-front.svg"
                      alt="Sunflower Crochet Tote"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 5. THE 5-PHASE ARTISAN WORKSHOP (HOW IT IS CRAFTED) */}
      {/* ==================================================== */}
      <section className="bg-gradient-to-b from-[#180307] via-[#2A0510] to-[#180307] text-[#FFFDF9] py-20 sm:py-28 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <RevealSection variant="revealDown" delay={0.05}>
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-gold-400">
                The Artisan Studio Narrative
              </span>
            </RevealSection>
            <RevealSection variant="revealMask" delay={0.15}>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FFFDF9]">
                From Raw Thread to Your Doorstep
              </h2>
            </RevealSection>
            <RevealSection variant="revealFade" delay={0.25}>
              <p className="text-xs sm:text-sm text-gold-100/80 leading-relaxed font-sans">
                Every custom order follows our thoughtful 5-step handcrafted journey designed for transparency, quality, and personalized care.
              </p>
            </RevealSection>
          </div>

          {/* 5 Sequential Craft Pillars */}
          <RevealStagger staggerDelay={0.08} delayChildren={0.1} className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Step 1 */}
            <RevealItem variant="up">
              <div className="p-6 rounded-3xl bg-[#2D0612]/70 border border-gold-500/20 space-y-3 h-full flex flex-col justify-between shadow-sm">
                <div>
                  <span className="font-serif text-2xl font-bold text-gold-400 block pb-1">
                    01
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#FFFDF9]">
                    Idea & Palette
                  </h4>
                  <p className="text-xs text-gold-100/75 leading-relaxed pt-1 font-sans">
                    You choose the design or send saree swatch photos on WhatsApp for custom color coordination.
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                  Step 1 • Consultation
                </span>
              </div>
            </RevealItem>

            {/* Step 2 */}
            <RevealItem variant="up">
              <div className="p-6 rounded-3xl bg-[#2D0612]/70 border border-gold-500/20 space-y-3 h-full flex flex-col justify-between shadow-sm">
                <div>
                  <span className="font-serif text-2xl font-bold text-gold-400 block pb-1">
                    02
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#FFFDF9]">
                    Artisan Review
                  </h4>
                  <p className="text-xs text-gold-100/75 leading-relaxed pt-1 font-sans">
                    We review wrist measurements (2.2 to 2.8), verify thread supplies, and confirm crafting days.
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                  Step 2 • Verification
                </span>
              </div>
            </RevealItem>

            {/* Step 3 */}
            <RevealItem variant="up">
              <div className="p-6 rounded-3xl bg-gold-500/15 border border-gold-400/50 space-y-3 h-full flex flex-col justify-between shadow-md">
                <div>
                  <span className="font-serif text-2xl font-bold text-gold-300 block pb-1">
                    03
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#FFFDF9]">
                    50% Advance
                  </h4>
                  <p className="text-xs text-gold-100/90 leading-relaxed pt-1 font-sans">
                    You pay a fair 50% advance via UPI / Card. This locks your crafting spot and allocates materials.
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                  Step 3 • 50% Advance
                </span>
              </div>
            </RevealItem>

            {/* Step 4 */}
            <RevealItem variant="up">
              <div className="p-6 rounded-3xl bg-[#2D0612]/70 border border-gold-500/20 space-y-3 h-full flex flex-col justify-between shadow-sm">
                <div>
                  <span className="font-serif text-2xl font-bold text-gold-400 block pb-1">
                    04
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#FFFDF9]">
                    Hand Winding
                  </h4>
                  <p className="text-xs text-gold-100/75 leading-relaxed pt-1 font-sans">
                    Patient manual thread wrapping, tweezer Kundan stone settings, and rigorous quality inspection.
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                  Step 4 • Handcrafting
                </span>
              </div>
            </RevealItem>

            {/* Step 5 */}
            <RevealItem variant="up">
              <div className="p-6 rounded-3xl bg-[#2D0612]/70 border border-gold-500/20 space-y-3 h-full flex flex-col justify-between shadow-sm">
                <div>
                  <span className="font-serif text-2xl font-bold text-gold-400 block pb-1">
                    05
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#FFFDF9]">
                    Boxed & Tracked
                  </h4>
                  <p className="text-xs text-gold-100/75 leading-relaxed pt-1 font-sans">
                    Securely gift-boxed and dispatched via tracked courier to all 26 districts of Andhra Pradesh.
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                  Step 5 • Delivery
                </span>
              </div>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 6. BESPOKE ATELIER: "MADE SPECIFICALLY FOR YOU"     */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#24040D] via-[#350713] to-[#24040D] text-white p-8 sm:p-14 lg:p-16 border border-gold-500/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-5">
              <RevealSection variant="revealDown" delay={0.05}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>Bespoke Atelier Service</span>
                </div>
              </RevealSection>

              <RevealSection variant="revealMask" delay={0.15}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFDF9] leading-tight">
                  Have a specific saree or bridal outfit in mind?
                </h2>
              </RevealSection>

              <RevealSection variant="revealFade" delay={0.25}>
                <p className="text-xs sm:text-base text-gold-100/80 leading-relaxed font-sans">
                  Send us photos of your fabric swatches, blouse embroidery, or wedding theme. Our artisan will personally recommend thread shades and craft custom bridal bangles matched to your celebration.
                </p>
              </RevealSection>

              <RevealSection variant="revealUp" delay={0.35}>
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                  <Link
                    href="/custom-creations"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-burgundy-950 text-xs font-bold hover:brightness-110 transition-all duration-300 shadow-md"
                  >
                    Start Custom Brief
                  </Link>
                  <a
                    href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      "Hello Butterfly Boutique! I would like to consult with the artisan regarding custom saree-matching bangles."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-emerald-400/60 bg-emerald-950/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-900/60 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp Atelier Chat</span>
                  </a>
                </div>
              </RevealSection>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold-500/30 bg-burgundy-950 shadow-md">
                <Image
                  src="/products/thread-bangles/festive-emerald-kada-front.svg"
                  alt="Custom Emerald Kada Bangle"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold-500/30 bg-burgundy-950 shadow-md mt-6">
                <Image
                  src="/products/custom-creations/bespoke-bridal-ensemble.svg"
                  alt="Bespoke Bridal Silk Ensemble"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 7. HUMAN TRUST & DIRECT ARTISAN CONCIERGE           */}
      {/* ==================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <RevealSection variant="revealScale" delay={0.1}>
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] text-center space-y-6 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-burgundy-900 text-gold-300 flex items-center justify-center mx-auto shadow-xs font-serif text-xl font-bold">
              BB
            </div>

            <div className="space-y-2 max-w-xl mx-auto">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
                Direct Communication with S. Bhanu
              </h3>
              <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed font-sans">
                When you order from Butterfly Boutique, you are talking to the real person making your jewellery. No call centers, no bots.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-burgundy-950">
              <span className="px-4 py-2 rounded-full bg-white border border-[#E8DCCB] shadow-2xs">
                📍 Studio: Andhra Pradesh, India
              </span>
              <span className="px-4 py-2 rounded-full bg-white border border-[#E8DCCB] shadow-2xs">
                📞 Direct Phone: +91 {BRAND_CONFIG.whatsappNumber}
              </span>
              <span className="px-4 py-2 rounded-full bg-white border border-[#E8DCCB] shadow-2xs">
                📸 Instagram: {BRAND_CONFIG.instagramHandle}
              </span>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
