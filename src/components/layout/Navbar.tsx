"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShoppingBag,
  User,
  Search,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { BRAND_CONFIG } from "@/lib/constants";
import ButterflyLogo from "@/components/brand/ButterflyLogo";
import MobileDrawer from "./MobileDrawer";

export default function Navbar() {
  const pathname = usePathname();
  const { summary, openCart } = useCart();
  const { user, isAuthenticated, loginWithGoogle } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Thread Bangles", href: "/shop?category=thread-bangles" },
    { name: "Yarn Crochet", href: "/shop?category=yarn-crochet" },
    { name: "Custom Creations", href: "/custom-creations" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      {/* 1. Deep Burgundy Announcement Bar */}
      <div className="bg-burgundy-950 text-[#FFFDF9] text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-gold-500/20">
        <Sparkles className="w-3.5 h-3.5 text-gold-400 shrink-0" />
        <span className="truncate">
          Handmade in Andhra Pradesh • 50% Advance Model • WhatsApp Inquiries:{" "}
          <a
            href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-gold-300 hover:text-gold-200 font-semibold ml-1"
          >
            {BRAND_CONFIG.whatsappDisplay}
          </a>
        </span>
      </div>

      {/* 2. Refined Glassmorphic Navbar (Sticky with Ambient Glass Blur) */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-brandBorder shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Mobile Menu Trigger (Mobile only) */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 -ml-2 rounded-xl text-burgundy-950 hover:bg-canvas transition"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Left: Dominant Luxury Fashion Brand Area */}
            <div className="flex items-center shrink-0 pr-4">
              <ButterflyLogo variant="navbar" showTagline={true} />
            </div>

            {/* Center: Clean Minimalist Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href.split("?")[0]);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs xl:text-[13px] font-medium tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                      isActive
                        ? "text-burgundy-950 font-bold bg-burgundy-50/70 border-b-2 border-burgundy-900 shadow-2xs"
                        : "text-brandText-primary hover:text-burgundy-950 hover:bg-surface/80 hover:shadow-2xs"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-burgundy-900 via-gold-500 to-burgundy-900 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Compact Glassmorphism Search, Account & Craft Bag */}
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-full glass-interactive text-brandText-primary hover:text-burgundy-950"
                title="Search products"
                aria-label="Search products"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Account / Sign In */}
              {isAuthenticated ? (
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-interactive text-xs font-semibold text-burgundy-950"
                  title="My Account"
                >
                  <div className="w-5 h-5 rounded-full bg-burgundy-900 text-[#FFFDF9] flex items-center justify-center text-[10px] font-serif font-bold">
                    {user?.fullName?.charAt(0) || "U"}
                  </div>
                  <span className="hidden md:inline font-sans text-xs">
                    {user?.fullName?.split(" ")[0]}
                  </span>
                </Link>
              ) : (
                <button
                  onClick={() => loginWithGoogle()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-interactive text-xs font-semibold text-brandText-primary hover:text-burgundy-950"
                  title="Sign In with Google"
                >
                  <User className="w-3.5 h-3.5 text-burgundy-900" />
                  <span className="hidden sm:inline text-xs">Account</span>
                </button>
              )}

              {/* Craft Bag / Cart */}
              <button
                onClick={openCart}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 hover:-translate-y-0.5 transition-all duration-300 shadow-xs active:translate-y-0"
                aria-label={`Craft Bag with ${summary.itemCount} items`}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-gold-400" />
                <span className="font-bold font-sans">
                  Bag {summary.itemCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Input (Level 4 Glass Focus) */}
        {searchOpen && (
          <div className="border-t border-brandBorder bg-surface/95 backdrop-blur-md py-3 px-4 shadow-inner">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search className="w-4 h-4 text-brandText-muted absolute left-3.5" />
                <input
                  type="text"
                  placeholder="Search silk thread bangles, sunflower crochet, bridal sets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 rounded-full bg-canvas/80 border border-brandBorder focus:border-burgundy-800 focus:outline-none text-xs sm:text-sm text-brandText-primary font-sans shadow-inner"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 text-brandText-muted hover:text-brandText-primary"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
