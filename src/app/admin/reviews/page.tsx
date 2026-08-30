"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Star,
  CheckCircle2,
  XCircle,
  MapPin,
  RefreshCw,
  Info,
} from "lucide-react";
import { ProductReview } from "@/types";
import { getStoredReviews, saveStoredReviews } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";

export default function AdminReviewsPage() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<ProductReview[]>([]);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = () => {
    setReviews(getStoredReviews());
  };

  const handleToggleApproval = (id: string) => {
    const updated = reviews.map((r) =>
      r.id === id ? { ...r, isApprovedByAdmin: !r.isApprovedByAdmin } : r
    );
    saveStoredReviews(updated);
    setReviews(updated);
    showToast("Review Moderation Updated", "Visibility changed.", "info");
  };

  const handleDeleteReview = (id: string) => {
    if (confirm("Remove this review?")) {
      const updated = reviews.filter((r) => r.id !== id);
      saveStoredReviews(updated);
      setReviews(updated);
      showToast("Review Removed", "Deleted from database.", "info");
    }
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
            <span className="font-bold text-burgundy-950">Reviews</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 mt-1">
            Review Moderation & AP Verification
          </h1>
        </div>

        <button
          onClick={loadReviews}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-brandBorder text-xs font-semibold text-brandText-primary hover:bg-canvas transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Policy banner */}
      <div className="p-4 rounded-xl bg-gold-50 border border-gold-300 flex items-start gap-3">
        <Info className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
        <div className="text-xs text-brandText-secondary space-y-1">
          <strong className="text-burgundy-950 block">
            Andhra Pradesh Authenticity Rule:
          </strong>
          <p>
            Zero fake reviews are permitted. Verified reviews only appear on product pages when submitted by real customers from Andhra Pradesh with delivered orders.
          </p>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="p-12 text-center bg-surface rounded-2xl border border-brandBorder space-y-2">
            <ShieldCheck className="w-8 h-8 text-gold-600 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-burgundy-950">
              No Reviews Submitted Yet
            </h3>
            <p className="text-xs text-brandText-secondary max-w-sm mx-auto">
              Customer reviews submitted after verified order delivery in Andhra Pradesh will appear here for moderation.
            </p>
          </div>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl bg-surface border border-brandBorder shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-xs text-burgundy-950">
                    {rev.customerName}
                  </span>
                  <span className="text-[10px] text-brandText-muted font-mono">
                    (Order: {rev.orderNumber})
                  </span>
                  {rev.isAndhraPradeshVerified && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
                      <MapPin className="w-2.5 h-2.5 text-emerald-600" />
                      <span>{rev.customerDistrict}, AP Verified</span>
                    </span>
                  )}
                  <span className="text-[10px] text-brandText-muted">
                    {formatDate(rev.reviewDate)}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating
                          ? "text-gold-500 fill-gold-500"
                          : "text-brandBorder"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-brandText-secondary font-semibold ml-1">
                    for {rev.productName}
                  </span>
                </div>

                <p className="text-xs text-brandText-primary leading-relaxed">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleApproval(rev.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    rev.isApprovedByAdmin
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : "bg-amber-50 border-amber-300 text-amber-900"
                  }`}
                >
                  {rev.isApprovedByAdmin ? "Approved (Visible)" : "Hidden (Pending)"}
                </button>
                <button
                  onClick={() => handleDeleteReview(rev.id)}
                  className="px-3 py-1.5 rounded-xl border border-brandBorder text-xs text-rose-700 hover:bg-rose-50 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
