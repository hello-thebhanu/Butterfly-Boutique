"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Package,
  ShieldCheck,
  CreditCard,
  MapPin,
  Phone,
  MessageCircle,
  Truck,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Order } from "@/types";
import { getOrderById } from "@/lib/store";
import { formatPrice, formatDate } from "@/lib/utils";
import { BRAND_CONFIG } from "@/lib/constants";
import OrderStatusTimeline from "@/components/orders/OrderStatusTimeline";
import AdvancePaymentModal from "@/components/orders/AdvancePaymentModal";
import RevealSection from "@/components/motion/RevealSection";

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    const found = getOrderById(orderId);
    if (found) setOrder(found);
  }, [orderId]);

  if (!order) {
    return (
      <RevealSection variant="revealScale" delay={0.05} className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
          Order Not Found
        </h2>
        <p className="text-xs text-brandText-secondary">
          We could not locate this order reference.
        </p>
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-xs"
        >
          <span>View My Orders</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </RevealSection>
    );
  }

  const isAdvancePayable =
    (order.status === "50% ADVANCE PENDING" ||
      order.status === "ADMIN CONFIRMED") &&
    !order.payment.advancePaid;

  const whatsappMessage = encodeURIComponent(
    `Hello Butterfly Boutique! I have a question regarding my Order #${order.orderNumber}. Can you help me?`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header (Fade Reveal) */}
      <RevealSection variant="revealFade" delay={0.05} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brandBorder">
        <div>
          <div className="flex items-center gap-2 text-xs text-brandText-secondary">
            <Link href="/orders" className="hover:text-burgundy-900 underline font-medium">
              Orders
            </Link>
            <span>/</span>
            <span className="font-mono font-bold text-burgundy-900">
              {order.orderNumber}
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 mt-1">
            Order Status & Timeline
          </h1>
        </div>

        {/* Advance Payment Banner CTA if pending */}
        {isAdvancePayable && (
          <button
            onClick={() => setShowPaymentModal(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs sm:text-sm font-bold hover:bg-burgundy-900 transition shadow-card animate-pulse"
          >
            <CreditCard className="w-4 h-4 text-gold-400" />
            <span>
              Pay 50% Advance ({formatPrice(order.payment.advanceAmountRequired)})
            </span>
          </button>
        )}
      </RevealSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Visual Status Timeline (Left Slide Reveal) */}
        <RevealSection variant="revealLeft" delay={0.1} className="lg:col-span-7 space-y-6">
          <OrderStatusTimeline order={order} />

          {/* If Shipped: Tracking Details */}
          {order.trackingNumber && (
            <div className="p-5 rounded-3xl bg-indigo-50/90 border border-indigo-200 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 font-serif text-sm font-bold text-indigo-950">
                <Truck className="w-4 h-4 text-indigo-700" />
                <span>Courier Tracking Details</span>
              </div>
              <p className="text-xs text-indigo-900">
                Carrier: <strong>{order.shippingCarrier || "DTDC / Professional Courier"}</strong> • Tracking AWB:{" "}
                <span className="font-mono font-bold">{order.trackingNumber}</span>
              </p>
              {order.trackingUrl && (
                <a
                  href={order.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-800 underline hover:text-indigo-950 mt-1"
                >
                  <span>Track Courier Package Online</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          {/* Delivery Address & Customer Contact Info */}
          <div className="p-6 rounded-3xl glass-feature space-y-3 shadow-subtle">
            <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-burgundy-800" />
              <span>Delivery Details (Andhra Pradesh)</span>
            </h4>
            <div className="text-xs text-brandText-secondary space-y-1 leading-relaxed">
              <p className="font-semibold text-brandText-primary">
                {order.customerName}
              </p>
              <p>
                {order.deliveryAddress.houseFlat}, {order.deliveryAddress.street},{" "}
                {order.deliveryAddress.area}
              </p>
              <p>
                {order.deliveryAddress.cityTownVillage},{" "}
                <strong>{order.deliveryAddress.district}</strong>,{" "}
                {order.deliveryAddress.state} -{" "}
                <span className="font-mono">{order.deliveryAddress.pincode}</span>
              </p>
              {order.deliveryAddress.landmark && (
                <p className="italic text-brandText-muted">
                  Landmark: {order.deliveryAddress.landmark}
                </p>
              )}

              <div className="pt-2 border-t border-brandBorder/60 flex flex-wrap gap-4 text-[11px] text-brandText-primary font-mono">
                <span>
                  Primary Phone: <strong>+91 {order.primaryPhone}</strong>
                </span>
                {order.alternativePhone1 && (
                  <span>
                    Alt 1: <strong>+91 {order.alternativePhone1}</strong>
                  </span>
                )}
                {order.alternativePhone2 && (
                  <span>
                    Alt 2: <strong>+91 {order.alternativePhone2}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Right Column: Order Items & Payment Details (Right Slide Reveal) */}
        <RevealSection variant="revealRight" delay={0.15} className="lg:col-span-5 space-y-6 glass-focus p-6 sm:p-8 rounded-3xl sticky top-28">
          <h3 className="font-serif text-lg font-bold text-burgundy-950 pb-3 border-b border-brandBorder">
            Ordered Items ({order.items.length})
          </h3>

          {/* Item List */}
          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-3.5 pb-4 border-b border-brandBorder/60"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-canvas border border-brandBorder shrink-0 shadow-xs">
                  <Image
                    src={item.productImage || "/placeholder.jpg"}
                    alt={item.productName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="font-serif text-xs font-bold text-burgundy-950 truncate">
                    {item.productName}
                  </h5>
                  <div className="text-[11px] text-brandText-secondary mt-0.5 space-x-2">
                    <span>Size: <strong>{item.size}</strong></span>
                    <span>Color: <strong>{item.color}</strong></span>
                  </div>
                  {item.customizationText && (
                    <p className="text-[10px] text-burgundy-900 italic mt-1 bg-gold-50 px-1.5 py-0.5 rounded border border-gold-200">
                      Note: &ldquo;{item.customizationText}&rdquo;
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs font-bold text-burgundy-900 mt-2">
                    <span className="text-brandText-secondary font-normal text-[11px]">
                      Qty: {item.quantity} × {formatPrice(item.unitPrice)}
                    </span>
                    <span className="font-sans">
                      {formatPrice(item.subtotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Payment Summary */}
          <div className="space-y-2 text-xs text-brandText-secondary pt-2">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-brandText-primary font-sans">
                {formatPrice(order.payment.productSubtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tracked Delivery (Andhra Pradesh)</span>
              <span className="font-semibold text-brandText-primary font-sans">
                {formatPrice(order.payment.deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-brandBorder font-bold text-base text-burgundy-950">
              <span>Total Order Value</span>
              <span className="font-sans text-burgundy-900">
                {formatPrice(order.payment.totalAmount)}
              </span>
            </div>
          </div>

          {/* 50% Advance Status Box */}
          <div
            className={`p-4 rounded-2xl border space-y-2 text-xs shadow-2xs ${
              order.payment.advancePaid
                ? "bg-emerald-50/90 border-emerald-300"
                : "bg-gold-50/90 border-gold-300"
            }`}
          >
            <div className="flex items-center justify-between font-bold">
              <span className="flex items-center gap-1.5 text-burgundy-950">
                <ShieldCheck
                  className={`w-4 h-4 ${
                    order.payment.advancePaid
                      ? "text-emerald-700"
                      : "text-gold-700"
                  }`}
                />
                50% Advance Payment:
              </span>
              <span
                className={`font-serif text-sm ${
                  order.payment.advancePaid
                    ? "text-emerald-800"
                    : "text-burgundy-900"
                }`}
              >
                {formatPrice(order.payment.advanceAmountRequired)}{" "}
                {order.payment.advancePaid ? "✓ PAID" : "PENDING"}
              </span>
            </div>

            {order.payment.advancePaid ? (
              <div className="text-[11px] text-emerald-800 space-y-0.5 pt-1 border-t border-emerald-200">
                <p>
                  Verified on {formatDate(order.payment.advancePaymentDate || "")} via{" "}
                  {order.payment.advancePaymentMethod}
                </p>
                <p className="font-mono text-[10px]">
                  Ref: {order.payment.advanceTransactionId}
                </p>
              </div>
            ) : isAdvancePayable ? (
              <div className="pt-2">
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-xs"
                >
                  Pay 50% Advance Now
                </button>
              </div>
            ) : (
              <p className="text-[10px] text-brandText-secondary italic pt-1 border-t border-gold-200">
                Awaiting artisan review before requesting advance payment.
              </p>
            )}

            <div className="flex items-center justify-between text-[11px] text-brandText-secondary pt-1">
              <span>Remaining Balance:</span>
              <span className="font-sans font-semibold">
                {formatPrice(order.payment.remainingAmount)} (Due on dispatch)
              </span>
            </div>
          </div>

          {/* WhatsApp Support CTA */}
          <div className="pt-2">
            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl glass-interactive border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-50 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Message Artisan regarding this Order</span>
            </a>
          </div>
        </RevealSection>
      </div>

      {/* Advance Payment Modal */}
      <AdvancePaymentModal
        order={order}
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentSuccess={(updated) => setOrder(updated)}
      />
    </div>
  );
}
