"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Upload,
  Calendar,
  MessageCircle,
  CheckCircle2,
  Image as ImageIcon,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { BRAND_CONFIG, ANDHRA_PRADESH_DISTRICTS } from "@/lib/constants";
import { validateIndianPhone } from "@/lib/utils";
import { createCustomOrderRequest } from "@/lib/store";
import { useToast } from "@/context/ToastContext";
import { useAuth } from "@/context/AuthContext";

export default function CustomOrderForm() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState(user?.fullName || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");
  const [primaryPhone, setPrimaryPhone] = useState(
    user?.primaryPhone || ""
  );
  const [altPhone, setAltPhone] = useState(
    user?.alternativePhone1 || ""
  );

  const [productType, setProductType] = useState<
    "bangle-set" | "crochet-custom" | "gift-hamper" | "bridal-ensemble" | "other"
  >("bangle-set");
  const [desiredDesign, setDesiredDesign] = useState("");
  const [colorPalette, setColorPalette] = useState("");
  const [sizeRequirements, setSizeRequirements] = useState("Size 2.6 (Standard)");
  const [quantity, setQuantity] = useState(1);
  const [personalization, setPersonalization] = useState("");
  const [referenceImages, setReferenceImages] = useState<string[]>([]);
  const [deadline, setDeadline] = useState("");
  const [deliveryDistrict, setDeliveryDistrict] = useState(
    user?.address?.district || "Visakhapatnam"
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequestNumber, setSubmittedRequestNumber] = useState<
    string | null
  >(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      // Simulate image upload preview URL
      const fakeUrl = URL.createObjectURL(files[0]);
      setReferenceImages((prev) => [...prev, fakeUrl]);
      showToast("Reference Image Attached", "Image added to your custom design brief.", "info");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim()) {
      showToast("Name Required", "Please provide your full name.", "error");
      return;
    }
    if (!validateIndianPhone(primaryPhone)) {
      showToast("Phone Number Required", "Enter a valid 10-digit Indian mobile number.", "error");
      return;
    }
    if (!desiredDesign.trim()) {
      showToast("Design Details Required", "Please describe what you would like crafted.", "error");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newReq = createCustomOrderRequest({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim() || "customer@example.com",
        primaryPhone: primaryPhone.trim(),
        alternativePhone: altPhone.trim() || undefined,
        productType,
        desiredDesign: desiredDesign.trim(),
        preferredColorPalette: colorPalette.trim() || "Artisan Recommendation",
        sizeRequirements: sizeRequirements.trim(),
        quantity,
        personalizationNotes: personalization.trim(),
        referenceImages,
        preferredDeadline: deadline || undefined,
        deliveryDistrict,
        deliveryState: "Andhra Pradesh",
      });

      setIsSubmitting(false);
      setSubmittedRequestNumber(newReq.requestNumber);
      showToast(
        "Custom Order Request Received!",
        `Request #${newReq.requestNumber} logged. Our artisan will contact you shortly.`,
        "success"
      );
    }, 1000);
  };

  if (submittedRequestNumber) {
    const whatsappText = encodeURIComponent(
      `Hello Butterfly Boutique! I have submitted a custom creation request (${submittedRequestNumber}) for a ${productType}. Design notes: ${desiredDesign}. Looking forward to your quote!`
    );

    return (
      <div className="bg-surface rounded-2xl border border-brandBorder p-6 sm:p-10 text-center space-y-6 shadow-card max-w-2xl mx-auto animate-slide-up">
        <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-800">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-burgundy-900 bg-gold-100 px-3 py-1 rounded-full border border-gold-300">
            Request #{submittedRequestNumber}
          </span>
          <h3 className="font-serif text-2xl font-bold text-burgundy-950">
            Custom Creation Request Logged!
          </h3>
          <p className="text-xs sm:text-sm text-brandText-secondary max-w-md mx-auto leading-relaxed">
            Our artisan will review your design requirements, verify thread/yarn availability, calculate preparation timeline, and reach out to you directly with a custom price quote.
          </p>
        </div>

        {/* Workflow steps reminder */}
        <div className="p-4 rounded-xl bg-canvas border border-brandBorder text-left space-y-2 text-xs">
          <h5 className="font-bold text-burgundy-950 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-gold-700" />
            <span>Next Steps in Your Custom Order:</span>
          </h5>
          <ol className="list-decimal list-inside space-y-1 text-brandText-secondary text-[11px]">
            <li>Artisan reviews your design & color palette</li>
            <li>We share a custom quote & time estimate on WhatsApp / Call</li>
            <li>You approve & pay the 50% advance to start crafting</li>
            <li>Handmade crafting begins in our Andhra Pradesh studio</li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp regarding this Quote</span>
          </a>

          <button
            onClick={() => {
              setSubmittedRequestNumber(null);
              setDesiredDesign("");
              setPersonalization("");
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-brandBorder bg-surface text-xs font-semibold text-brandText-primary hover:bg-canvas transition"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface rounded-2xl border border-brandBorder p-5 sm:p-8 space-y-6 shadow-card max-w-3xl mx-auto"
    >
      {/* Introduction banner */}
      <div className="p-4 rounded-xl bg-gold-50 border border-gold-300 space-y-1.5">
        <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-700" />
          <span>Bespoke Handcrafted Studio</span>
        </h4>
        <p className="text-xs text-brandText-secondary leading-relaxed">
          &ldquo;Custom creations are handmade specially for you.&rdquo; We specialize in exact saree blouse color matching, personalized bridal bangles, and bespoke crochet gifts.
        </p>
      </div>

      {/* 1. Customer Contact */}
      <div className="space-y-4">
        <h5 className="text-xs font-bold uppercase tracking-wider text-burgundy-950">
          1. Contact & Delivery District
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Your Name <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. S. Bhanu"
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Primary Phone (10-Digit) <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-xs text-brandText-muted">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                required
                value={primaryPhone}
                onChange={(e) => setPrimaryPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="9876543210"
                className="w-full pl-11 pr-3 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs font-mono focus:outline-none focus:border-burgundy-800"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-secondary">
              Alternative Contact Phone
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-xs text-brandText-muted">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={altPhone}
                onChange={(e) => setAltPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="Backup phone"
                className="w-full pl-11 pr-3 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs font-mono focus:outline-none focus:border-burgundy-800"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Delivery District (Andhra Pradesh) <span className="text-rose-600">*</span>
            </label>
            <select
              value={deliveryDistrict}
              onChange={(e) => setDeliveryDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            >
              {ANDHRA_PRADESH_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 2. Custom Creation Specifications */}
      <div className="space-y-4 pt-2 border-t border-brandBorder">
        <h5 className="text-xs font-bold uppercase tracking-wider text-burgundy-950">
          2. Creation Specifications
        </h5>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Creation Type */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Creation Category <span className="text-rose-600">*</span>
            </label>
            <select
              value={productType}
              onChange={(e) =>
                setProductType(
                  e.target.value as
                    | "bangle-set"
                    | "crochet-custom"
                    | "gift-hamper"
                    | "bridal-ensemble"
                    | "other"
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            >
              <option value="bangle-set">Handmade Silk Thread Bangle Set</option>
              <option value="bridal-ensemble">Bridal Silk Kada & Bangle Ensemble</option>
              <option value="crochet-custom">Custom Yarn Crochet Creation</option>
              <option value="gift-hamper">Handmade Artisanal Gift Box / Hamper</option>
              <option value="other">Other Bespoke Craft</option>
            </select>
          </div>

          {/* Quantity */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Quantity / Sets Required
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
          </div>

          {/* Color Palette */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Preferred Color Palette
            </label>
            <input
              type="text"
              value={colorPalette}
              onChange={(e) => setColorPalette(e.target.value)}
              placeholder="e.g. Deep Maroon & Mustard Gold / Mint Green & Baby Pink"
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
          </div>

          {/* Size / Dimensions */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brandText-primary">
              Size / Wrist Measurement
            </label>
            <input
              type="text"
              value={sizeRequirements}
              onChange={(e) => setSizeRequirements(e.target.value)}
              placeholder="e.g. 2.4 size (57mm) or custom dimensions"
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
          </div>
        </div>

        {/* Detailed Design Description */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-brandText-primary">
            Describe Your Desired Design <span className="text-rose-600">*</span>
          </label>
          <textarea
            rows={3}
            required
            value={desiredDesign}
            onChange={(e) => setDesiredDesign(e.target.value)}
            placeholder="Provide any details on stone work (Kundan, Zircon, Zari beads), patterns, floral motifs, or special requirements..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800 leading-relaxed"
          />
        </div>

        {/* Personalization / Gift Message */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-brandText-secondary">
            Personalization / Initial Embroideries (Optional)
          </label>
          <input
            type="text"
            value={personalization}
            onChange={(e) => setPersonalization(e.target.value)}
            placeholder="e.g. Initials 'S & B' on box ribbon or specific bridal date"
            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
          />
        </div>

        {/* Reference Image Upload & Deadline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Reference Image */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-burgundy-800" />
              <span>Attach Reference / Saree Photo</span>
            </label>
            <label className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed border-brandBorder bg-canvas hover:border-burgundy-400 cursor-pointer transition text-center">
              <ImageIcon className="w-6 h-6 text-brandText-muted" />
              <span className="text-[11px] text-brandText-secondary mt-1">
                Upload image (PNG/JPG)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {referenceImages.length > 0 && (
              <div className="flex gap-2 mt-2">
                {referenceImages.map((src, i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-lg border border-brandBorder overflow-hidden relative"
                  >
                    <Image
                      src={src}
                      alt="Ref"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Preferred Deadline */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-burgundy-800" />
              <span>Target Delivery Date / Event Date</span>
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
            <p className="text-[10px] text-brandText-muted">
              * Most custom creations require 5–8 days of handcrafting.
            </p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-burgundy-800 transition shadow-sm flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Sparkles className="w-4 h-4 text-gold-400" />
        )}
        <span>
          {isSubmitting ? "Submitting Request..." : "Submit Custom Creation Request"}
        </span>
      </button>
    </form>
  );
}
