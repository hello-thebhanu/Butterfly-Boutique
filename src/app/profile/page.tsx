"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Phone, MapPin, Package, LogOut, CheckCircle2, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import AddressForm from "@/components/address/AddressForm";
import { CustomerAddress } from "@/types";
import RevealSection from "@/components/motion/RevealSection";

export default function ProfilePage() {
  const { user, isAuthenticated, loginWithGoogle, logout, updateProfile } =
    useAuth();
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  if (!isAuthenticated || !user) {
    return (
      <RevealSection variant="revealScale" delay={0.05} className="max-w-4xl mx-auto px-4 py-24 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-burgundy-50 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-900 shadow-xs">
          <User className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            Customer Profile
          </h2>
          <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed font-sans">
            Please sign in with Google to view and manage your delivery details, alternative phone numbers, and order history.
          </p>
        </div>
        <button
          onClick={() => loginWithGoogle()}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-sm hover:-translate-y-0.5"
        >
          <span>Continue with Google</span>
        </button>
      </RevealSection>
    );
  }

  const handleSaveProfile = (data: {
    fullName: string;
    primaryPhone: string;
    alternativePhone1?: string;
    alternativePhone2?: string;
    address: CustomerAddress;
  }) => {
    updateProfile(data);
    setIsEditing(false);
    showToast("Profile Updated", "Your contact and delivery details have been saved.", "success");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header (Mask Reveal) */}
      <RevealSection variant="revealMask" delay={0.05} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brandBorder">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            My Customer Profile
          </h1>
          <p className="text-xs text-brandText-secondary mt-0.5 font-sans">
            Manage your Google account, alternative delivery phones, and Andhra Pradesh address.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/orders"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full glass-interactive text-xs font-semibold text-burgundy-900"
          >
            <Package className="w-3.5 h-3.5" />
            <span>My Orders</span>
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-50 text-rose-800 border border-rose-200 text-xs font-semibold hover:bg-rose-100 transition shadow-2xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </RevealSection>

      {/* Profile Overview Card (Level 3 Feature Glass - Scale Reveal) */}
      <RevealSection variant="revealScale" delay={0.1}>
        <div className="p-6 sm:p-8 rounded-3xl glass-feature flex flex-col sm:flex-row items-center gap-5 shadow-subtle">
          <div className="w-16 h-16 rounded-full bg-burgundy-950 text-gold-300 font-serif text-2xl font-bold flex items-center justify-center border-2 border-gold-400/40 shrink-0 shadow-sm">
            {user.fullName.charAt(0)}
          </div>

          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h3 className="font-serif text-lg font-bold text-burgundy-950">
                {user.fullName}
              </h3>
              <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold shadow-2xs">
                Google Authenticated
              </span>
            </div>
            <p className="text-xs text-brandText-secondary">{user.email}</p>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-5 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition-all duration-300 shadow-xs shrink-0"
          >
            {isEditing ? "Close Editor" : "Edit Details & Phones"}
          </button>
        </div>
      </RevealSection>

      {/* Editor or Read-only Display */}
      {isEditing ? (
        <RevealSection variant="revealUp" delay={0.15} className="space-y-4">
          <h4 className="font-serif text-base font-bold text-burgundy-950">
            Edit Contact & Delivery Profile
          </h4>
          <AddressForm
            profile={user}
            onSave={handleSaveProfile}
            submitButtonText="Save Changes to Profile"
          />
        </RevealSection>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phone Numbers Box (Slide Left Reveal) */}
          <RevealSection variant="revealLeft" delay={0.15} className="p-6 rounded-3xl glass-feature space-y-4 shadow-subtle">
            <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-2">
              <Phone className="w-4 h-4 text-burgundy-800" />
              <span>Contact Phone Numbers</span>
            </h4>

            <div className="space-y-2 text-xs text-brandText-primary font-mono">
              <div className="p-3 rounded-2xl glass-ambient flex justify-between">
                <span className="font-sans text-brandText-secondary font-semibold">
                  Primary Phone:
                </span>
                <span className="font-bold text-burgundy-900">
                  +91 {user.primaryPhone || "Not configured"}
                </span>
              </div>
              <div className="p-3 rounded-2xl glass-ambient flex justify-between">
                <span className="font-sans text-brandText-secondary">
                  Alternative Phone 1:
                </span>
                <span>
                  {user.alternativePhone1
                    ? `+91 ${user.alternativePhone1}`
                    : "None set"}
                </span>
              </div>
              <div className="p-3 rounded-2xl glass-ambient flex justify-between">
                <span className="font-sans text-brandText-secondary">
                  Alternative Phone 2:
                </span>
                <span>
                  {user.alternativePhone2
                    ? `+91 ${user.alternativePhone2}`
                    : "None set"}
                </span>
              </div>
            </div>
          </RevealSection>

          {/* Delivery Address Box (Slide Right Reveal) */}
          <RevealSection variant="revealRight" delay={0.15} className="p-6 rounded-3xl glass-feature space-y-4 shadow-subtle">
            <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-burgundy-800" />
              <span>Saved Delivery Address</span>
            </h4>

            {user.address ? (
              <div className="text-xs text-brandText-secondary space-y-1.5 leading-relaxed glass-ambient p-4 rounded-2xl">
                <p className="font-semibold text-brandText-primary">
                  {user.address.houseFlat}, {user.address.street}
                </p>
                {user.address.area && <p>{user.address.area}</p>}
                <p>
                  {user.address.cityTownVillage},{" "}
                  <strong>{user.address.district}</strong>, {user.address.state}
                </p>
                <p className="font-mono text-burgundy-900 font-bold">
                  PIN: {user.address.pincode}
                </p>
                {user.address.landmark && (
                  <p className="italic text-brandText-muted">
                    Landmark: {user.address.landmark}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-brandText-muted italic">
                No delivery address saved yet. Click Edit Details to configure your Andhra Pradesh address.
              </p>
            )}
          </RevealSection>
        </div>
      )}
    </div>
  );
}
