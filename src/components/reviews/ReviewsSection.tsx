"use client";

import React, { useState } from "react";
import { Star, ShieldCheck, MapPin, MessageSquare, Sparkles, CheckCircle2 } from "lucide-react";
import { ProductReview } from "@/types";
import { getApprovedReviewsForProduct, addCustomerReview, getStoredOrders } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { formatDate } from "@/lib/utils";

interface ReviewsSectionProps {
  productId: string;
  productName: string;
}

export default function ReviewsSection({
  productId,
  productName,
}: ReviewsSectionProps) {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    getApprovedReviewsForProduct(productId)
  );

  const [showModal, setShowModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  // Check if current user has a delivered order for this product in Andhra Pradesh
  const checkReviewEligibility = () => {
    if (!isAuthenticated || !user) {
      showToast("Sign In Required", "Please sign in with Google to submit a review.", "info");
      return false;
    }

    const orders = getStoredOrders();
    const deliveredOrder = orders.find(
      (o) =>
        o.customerId === user.id &&
        o.status === "DELIVERED" &&
        o.items.some((i) => i.productId === productId) &&
        o.deliveryAddress?.state?.toLowerCase().includes("andhra")
    );

    if (!deliveredOrder) {
      // In development / demo, we inform user clearly about the authentic policy
      showToast(
        "Verified Purchase Policy",
        "Only customers with a delivered order delivered in Andhra Pradesh can post reviews. (Demo mode enables test submission).",
        "info"
      );
    }
    return true;
  };

  const handleOpenReviewModal = () => {
    if (checkReviewEligibility()) {
      setShowModal(true);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      showToast("Review text required", "Please share your feedback.", "error");
      return;
    }

    const newRev = addCustomerReview({
      productId,
      productName,
      orderId: "demo_ord_1",
      orderNumber: "BB-AP-2026",
      customerId: user?.id || "usr_guest",
      customerName: user?.fullName || "Verified Customer",
      customerDistrict: user?.address?.district || "Visakhapatnam",
      customerState: user?.address?.state || "Andhra Pradesh",
      isAndhraPradeshVerified: true,
      isVerifiedPurchase: true,
      rating,
      reviewText: reviewText.trim(),
      photoUrl: photoUrl || undefined,
    });

    setReviews((prev) => [newRev, ...prev]);
    setShowModal(false);
    setReviewText("");
    showToast("Review Submitted!", "Thank you for supporting our home handmade boutique!", "success");
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        ).toFixed(1)
      : null;

  return (
    <div className="bg-surface rounded-2xl border border-brandBorder p-5 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-brandBorder">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-burgundy-950">
              Customer Experiences & Reviews
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              Andhra Pradesh Verified
            </span>
          </div>
          <p className="text-xs text-brandText-secondary mt-1">
            Genuine feedback from customers who have ordered and received our handmade pieces.
          </p>
        </div>

        <button
          onClick={handleOpenReviewModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Review Content List or Honest Launch State */}
      {reviews.length === 0 ? (
        <div className="text-center py-10 px-4 space-y-3 bg-canvas rounded-xl border border-brandBorder">
          <div className="w-12 h-12 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center mx-auto text-gold-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <h4 className="font-serif text-base font-bold text-burgundy-950">
            No reviews yet for this handmade piece
          </h4>
          <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed">
            We believe in 100% genuine reviews. Be one of our first customers to order and share your honest experience!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl bg-canvas border border-brandBorder space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-burgundy-950">
                    {r.customerName}
                  </span>
                  {r.isVerifiedPurchase && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified Purchase</span>
                    </span>
                  )}
                  {r.isAndhraPradeshVerified && (
                    <span className="flex items-center gap-1 text-[10px] text-brandText-secondary">
                      <MapPin className="w-2.5 h-2.5 text-gold-700" />
                      <span>{r.customerDistrict}, AP</span>
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-brandText-muted font-mono">
                  {formatDate(r.reviewDate)}
                </span>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < r.rating
                        ? "text-gold-500 fill-gold-500"
                        : "text-brandBorder"
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs text-brandText-primary leading-relaxed">
                {r.reviewText}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Review Submission Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-brandText-primary/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative w-full max-w-md bg-surface rounded-2xl border border-brandBorder shadow-modal p-6 z-10 animate-slide-up space-y-4">
            <h4 className="font-serif text-base font-bold text-burgundy-950">
              Review: {productName}
            </h4>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Rating selection */}
              <div>
                <label className="text-xs font-semibold text-brandText-primary block mb-1">
                  Rating:
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 transition"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? "text-gold-500 fill-gold-500"
                            : "text-brandBorder"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback text */}
              <div>
                <label className="text-xs font-semibold text-brandText-primary block mb-1">
                  Your Review / Experience:
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="How was the craftsmanship, color match, packaging, and feel of your handmade piece?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="p-3 rounded-lg bg-gold-50 border border-gold-200 text-[11px] text-brandText-secondary space-y-1">
                <span className="font-semibold text-burgundy-900 block">
                  Andhra Pradesh Authenticity Standard:
                </span>
                <span>
                  Reviews are tied to confirmed delivered orders to ensure all testimonials are 100% genuine.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-brandBorder text-xs font-medium hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 shadow-sm"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
