import React from "react";
import Link from "next/link";
import {
  MessageCircle,
  Instagram,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Truck,
  HeartHandshake,
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";
import ButterflyLogo from "@/components/brand/ButterflyLogo";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-burgundy-950 via-[#26050E] to-burgundy-950 text-[#FFFDF9] border-t border-gold-500/25 mt-20">
      {/* Artisanal Trust Guarantee Bar (Level 1 Ambient Glass on Dark) */}
      <div className="glass-ambient-dark border-b border-gold-500/20 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center gap-3.5 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-burgundy-900 border border-gold-500/30 flex items-center justify-center text-gold-300 shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h5 className="font-serif font-bold text-xs sm:text-sm text-[#FFFDF9]">
                100% Handcrafted
              </h5>
              <p className="text-[11px] text-stone-300">
                Wound and stitched in Andhra Pradesh
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-burgundy-900 border border-gold-500/30 flex items-center justify-center text-gold-300 shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h5 className="font-serif font-bold text-xs sm:text-sm text-[#FFFDF9]">
                50% Advance Model
              </h5>
              <p className="text-[11px] text-stone-300">
                Transparent & fair order workflow
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-burgundy-900 border border-gold-500/30 flex items-center justify-center text-gold-300 shrink-0 shadow-xs">
              <Truck className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h5 className="font-serif font-bold text-xs sm:text-sm text-[#FFFDF9]">
                AP Tracked Delivery
              </h5>
              <p className="text-[11px] text-stone-300">
                Courier tracking for all 26 districts
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-burgundy-900 border border-gold-500/30 flex items-center justify-center text-gold-300 shrink-0 shadow-xs">
              <HeartHandshake className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h5 className="font-serif font-bold text-xs sm:text-sm text-[#FFFDF9]">
                Direct Artisan Chat
              </h5>
              <p className="text-[11px] text-stone-300">
                Personal WhatsApp consultations
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Intro & Insignia */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-white">
              <ButterflyLogo variant="navbar" className="filter brightness-125" />
            </div>
            <p className="text-xs sm:text-sm text-gold-100/80 leading-relaxed max-w-sm font-sans">
              Butterfly Boutique is a home-based artisan studio in Andhra Pradesh crafting custom silk thread bangles, intricate crochet accessories, and personalized gifts made with love and patience.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-500 transition shadow-xs"
                title="WhatsApp Support"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-interactive-dark text-gold-300 flex items-center justify-center hover:border-gold-400 transition"
                title="Instagram Profile"
              >
                <Instagram className="w-4 h-4 text-gold-400" />
              </a>
            </div>
          </div>

          {/* Handcrafted Collections */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-300 uppercase tracking-wider">
              Handmade Shop
            </h4>
            <ul className="space-y-2 text-xs text-gold-100/75">
              <li>
                <Link href="/shop" className="hover:text-gold-300 transition">
                  Shop All Items
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=thread-bangles"
                  className="hover:text-gold-300 transition"
                >
                  Handmade Thread Bangles
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=yarn-crochet"
                  className="hover:text-gold-300 transition"
                >
                  Handmade Yarn Crochet
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-creations"
                  className="hover:text-gold-300 transition font-semibold text-[#FFFDF9]"
                >
                  Custom Creations Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutique Policies */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-300 uppercase tracking-wider">
              Customer Policies
            </h4>
            <ul className="space-y-2 text-xs text-gold-100/75">
              <li>
                <Link
                  href="/policies/advance-payment"
                  className="hover:text-gold-300 transition font-medium text-gold-300"
                >
                  50% Advance Model Explained
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/shipping"
                  className="hover:text-gold-300 transition"
                >
                  Andhra Pradesh Shipping & Tracking
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/custom-orders"
                  className="hover:text-gold-300 transition"
                >
                  Custom Sizing & Color Matching
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/cancellation"
                  className="hover:text-gold-300 transition"
                >
                  Cancellations & Quality Promise
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/privacy"
                  className="hover:text-gold-300 transition"
                >
                  Privacy & Data Protection
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-300 uppercase tracking-wider">
              Artisan Studio
            </h4>
            <div className="space-y-2.5 text-xs text-gold-100/75">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Andhra Pradesh, India</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                  className="hover:text-gold-300 font-mono"
                >
                  {BRAND_CONFIG.whatsappDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300"
                >
                  {BRAND_CONFIG.instagramHandle}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Artisan Notice */}
        <div className="pt-8 mt-12 border-t border-burgundy-900/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gold-100/60 gap-4">
          <p>© {new Date().getFullYear()} Butterfly Boutique. Crafted by hand with love in Andhra Pradesh.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-gold-300">
              Our Story
            </Link>
            <Link href="/contact" className="hover:text-gold-300">
              Contact Artisan
            </Link>
            <Link href="/admin" className="text-gold-300 font-semibold hover:underline">
              Artisan Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
