"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  MessageCircle,
  Clock,
  Calendar,
  CheckCircle2,
  Image as ImageIcon,
  DollarSign,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { CustomCreationRequest } from "@/types";
import { getStoredCustomOrders, saveStoredCustomOrders } from "@/lib/store";
import { formatPrice, formatDate } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";
import { BRAND_CONFIG } from "@/lib/constants";

export default function AdminCustomOrdersPage() {
  const { showToast } = useToast();
  const [customRequests, setCustomRequests] = useState<
    CustomCreationRequest[]
  >([]);
  const [quotingRequestId, setQuotingRequestId] = useState<string | null>(null);
  const [quotePrice, setQuotePrice] = useState<number>(1499);
  const [estimatedDays, setEstimatedDays] = useState<number>(6);
  const [quoteNote, setQuoteNote] = useState("");

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    setCustomRequests(getStoredCustomOrders());
  };

  const handleOpenQuote = (req: CustomCreationRequest) => {
    setQuotingRequestId(req.id);
    setQuotePrice(req.quotedPrice || 1499);
    setEstimatedDays(req.estimatedDays || 6);
    setQuoteNote(req.adminResponseNote || "");
  };

  const handleSaveQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quotingRequestId) return;

    const updated = customRequests.map((r) => {
      if (r.id === quotingRequestId) {
        return {
          ...r,
          status: "PRICE QUOTED" as const,
          quotedPrice: quotePrice,
          advanceRequired: Math.round(quotePrice * 0.5),
          estimatedDays,
          adminResponseNote: quoteNote.trim(),
        };
      }
      return r;
    });

    saveStoredCustomOrders(updated);
    setCustomRequests(updated);
    setQuotingRequestId(null);
    showToast("Quote Saved", `Price quote updated to ${formatPrice(quotePrice)}.`, "success");
  };

  const handleStatusChange = (
    id: string,
    newStatus: CustomCreationRequest["status"]
  ) => {
    const updated = customRequests.map((r) =>
      r.id === id ? { ...r, status: newStatus } : r
    );
    saveStoredCustomOrders(updated);
    setCustomRequests(updated);
    showToast("Custom Order Status Updated", `Status is now ${newStatus}`, "info");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brandBorder">
        <div>
          <div className="flex items-center gap-2 text-xs text-brandText-secondary">
            <Link href="/admin" className="hover:text-burgundy-900 underline">
              Admin
            </Link>
            <span>/</span>
            <span className="font-bold text-burgundy-950">Custom Creations</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 mt-1">
            Custom Creations & Quotes Studio
          </h1>
        </div>

        <button
          onClick={loadRequests}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-brandBorder text-xs font-semibold text-brandText-primary hover:bg-canvas transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Inquiries</span>
        </button>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {customRequests.length === 0 ? (
          <div className="p-12 text-center bg-surface rounded-2xl border border-brandBorder space-y-2">
            <Sparkles className="w-8 h-8 text-gold-600 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-burgundy-950">
              No Custom Requests Yet
            </h3>
            <p className="text-xs text-brandText-secondary max-w-sm mx-auto">
              Custom bridal bangle briefs and crochet personalization requests will appear here.
            </p>
          </div>
        ) : (
          customRequests.map((req) => {
            const whatsappQuoteUrl = `https://wa.me/91${req.primaryPhone}?text=${encodeURIComponent(
              `Hello ${req.customerName}! This is Butterfly Boutique regarding your custom creation request (#${req.requestNumber}) for '${req.desiredDesign}'. Our quote is ${
                req.quotedPrice ? formatPrice(req.quotedPrice) : "under review"
              } with an estimated crafting time of ${req.estimatedDays || 5} days. 50% advance: ${
                req.advanceRequired ? formatPrice(req.advanceRequired) : "TBD"
              }.`
            )}`;

            return (
              <div
                key={req.id}
                className="p-5 sm:p-6 rounded-2xl bg-surface border border-brandBorder shadow-subtle space-y-5"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-brandBorder">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-burgundy-900 bg-gold-100 px-2.5 py-0.5 rounded-full border border-gold-300">
                      #{req.requestNumber}
                    </span>
                    <span className="text-xs font-bold text-burgundy-950">
                      {req.productType.toUpperCase()}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-900 border border-purple-200">
                      {req.status}
                    </span>
                  </div>
                  <span className="text-xs text-brandText-muted">
                    Requested on {formatDate(req.createdAt)}
                  </span>
                </div>

                {/* Customer & Design Brief */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-brandText-secondary leading-relaxed">
                  <div className="space-y-2">
                    <strong className="text-burgundy-950 block text-xs">
                      Customer Contact & Delivery District:
                    </strong>
                    <p>
                      <strong>{req.customerName}</strong> • +91 {req.primaryPhone}{" "}
                      {req.alternativePhone && `(Alt: +91 ${req.alternativePhone})`}
                    </p>
                    <p>
                      Delivery: <strong>{req.deliveryDistrict}, {req.deliveryState}</strong>
                    </p>
                    {req.preferredDeadline && (
                      <p className="flex items-center gap-1 text-burgundy-900 font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Target Event Date: {req.preferredDeadline}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <strong className="text-burgundy-950 block text-xs">
                      Design & Sizing Specifications:
                    </strong>
                    <p>
                      <strong>Colors:</strong> {req.preferredColorPalette}
                    </p>
                    <p>
                      <strong>Size / Qty:</strong> {req.sizeRequirements} (Qty: {req.quantity})
                    </p>
                    <p className="p-2.5 rounded-xl bg-canvas border border-brandBorder text-brandText-primary">
                      &ldquo;{req.desiredDesign}&rdquo;
                    </p>
                    {req.personalizationNotes && (
                      <p className="italic text-burgundy-900">
                        Personalization: {req.personalizationNotes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Reference Images */}
                {req.referenceImages && req.referenceImages.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-burgundy-950 block mb-2">
                      Attached Reference Photos:
                    </span>
                    <div className="flex gap-3 overflow-x-auto">
                      {req.referenceImages.map((src, i) => (
                        <div
                          key={i}
                          className="w-20 h-20 rounded-xl overflow-hidden border border-brandBorder relative bg-canvas"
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
                  </div>
                )}

                {/* Quote Display & Actions */}
                <div className="pt-4 border-t border-brandBorder flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-canvas/40 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 p-4 sm:p-5 rounded-b-2xl">
                  <div>
                    {req.quotedPrice ? (
                      <div className="text-xs">
                        <span className="font-bold text-burgundy-900 font-sans text-sm block">
                          Quoted: {formatPrice(req.quotedPrice)}
                        </span>
                        <span className="text-[11px] text-brandText-secondary">
                          50% Advance Required: {formatPrice(req.advanceRequired || 0)} • {req.estimatedDays} Days Prep
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-semibold text-rose-700">
                        No price quote set yet
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleOpenQuote(req)}
                      className="px-4 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition"
                    >
                      {req.quotedPrice ? "Update Quote" : "Set Custom Quote"}
                    </button>

                    <a
                      href={whatsappQuoteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send Quote on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Set Quote Modal Dialog */}
      {quotingRequestId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-brandText-primary/60 backdrop-blur-sm"
            onClick={() => setQuotingRequestId(null)}
          />
          <div className="relative w-full max-w-md bg-surface rounded-2xl border border-brandBorder shadow-modal p-6 z-10 space-y-4 animate-slide-up">
            <h4 className="font-serif text-base font-bold text-burgundy-950">
              Provide Custom Creation Price Quote
            </h4>

            <form onSubmit={handleSaveQuote} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-brandText-primary">
                  Total Custom Price (₹) *
                </label>
                <input
                  type="number"
                  required
                  min={100}
                  value={quotePrice}
                  onChange={(e) => setQuotePrice(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder font-sans focus:outline-none focus:border-burgundy-800"
                />
                <span className="text-[10px] text-brandText-muted">
                  50% Advance will be calculated as {formatPrice(Math.round(quotePrice * 0.5))}.
                </span>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brandText-primary">
                  Estimated Crafting Days *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  max={30}
                  value={estimatedDays}
                  onChange={(e) => setEstimatedDays(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-brandText-primary">
                  Artisan Quote Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={quoteNote}
                  onChange={(e) => setQuoteNote(e.target.value)}
                  placeholder="e.g. Includes custom dye silk thread and gift boxing..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setQuotingRequestId(null)}
                  className="px-4 py-2 rounded-xl border border-brandBorder text-xs font-medium hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800"
                >
                  Save Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
