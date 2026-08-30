"use client";

import React from "react";
import Link from "next/link";
import { X, Sparkles, MessageCircle, Instagram, ShieldCheck, UserCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import ButterflyLogo from "@/components/brand/ButterflyLogo";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string; highlight?: boolean }[];
}

export default function MobileDrawer({
  isOpen,
  onClose,
  navLinks,
}: MobileDrawerProps) {
  const { user, isAuthenticated, loginWithGoogle, logout } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Level 4 Glass Backdrop */}
      <div
        className="fixed inset-0 bg-burgundy-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Level 4 Focus Glass Drawer Body */}
      <div className="relative w-4/5 max-w-xs glass-focus h-full flex flex-col justify-between overflow-y-auto z-10 animate-slide-up">
        {/* Top Header */}
        <div className="p-5 border-b border-brandBorder flex items-center justify-between">
          <ButterflyLogo variant="navbar" showTagline={false} />
          <button
            onClick={onClose}
            className="p-1.5 text-brandText-muted hover:text-burgundy-900 rounded-xl hover:bg-canvas transition"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="p-5 flex-1 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                link.highlight
                  ? "bg-gold-100/90 text-burgundy-950 border border-gold-300 shadow-xs"
                  : "text-brandText-primary hover:bg-canvas hover:text-burgundy-950"
              }`}
            >
              <span>{link.name}</span>
              {link.highlight && (
                <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              )}
            </Link>
          ))}

          {/* User Account / Profile Link */}
          <div className="pt-4 mt-4 border-t border-brandBorder">
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  href="/profile"
                  onClick={onClose}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium glass-interactive text-burgundy-900"
                >
                  <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div className="truncate">
                    <p className="font-bold">{user?.fullName}</p>
                    <p className="text-[10px] text-brandText-secondary truncate">
                      {user?.email}
                    </p>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="w-full text-left px-3.5 py-1 text-xs text-rose-700 hover:underline font-medium"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  loginWithGoogle();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition shadow-xs"
              >
                <span>Continue with Google</span>
              </button>
            )}
          </div>

          {/* Admin Portal Link */}
          <div className="pt-2">
            <Link
              href="/admin"
              onClick={onClose}
              className="flex items-center gap-2 px-3.5 py-2 text-xs text-brandText-muted hover:text-burgundy-900 transition"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
              <span>Artisan Admin Portal</span>
            </Link>
          </div>
        </div>

        {/* Footer & Direct Contact */}
        <div className="p-5 border-t border-brandBorder bg-canvas/60 space-y-3">
          <p className="text-[11px] text-brandText-secondary leading-relaxed font-sans">
            ✨ <strong className="text-burgundy-900">50% Advance Model</strong>: Each piece is handmade on order. We verify your order before crafting begins.
          </p>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl border border-brandBorder text-burgundy-900 hover:bg-surface transition"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
