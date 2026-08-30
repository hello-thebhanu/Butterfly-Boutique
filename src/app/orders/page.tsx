"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Package, ArrowRight, Clock, ShieldCheck, ShoppingBag } from "lucide-react";
import { Order } from "@/types";
import { getStoredOrders } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { formatPrice, formatDate } from "@/lib/utils";
import { ORDER_STATUS_DETAILS } from "@/lib/constants";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

export default function OrdersPage() {
  const { user, isAuthenticated, loginWithGoogle } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const all = getStoredOrders();
    if (user) {
      setOrders(all.filter((o) => o.customerId === user.id || o.customerEmail === user.email));
    } else {
      setOrders(all);
    }
  }, [user]);

  if (!isAuthenticated && orders.length === 0) {
    return (
      <RevealSection variant="revealScale" delay={0.05} className="max-w-4xl mx-auto px-4 py-24 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-burgundy-50 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-900 shadow-xs">
          <Package className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            Track Your Handmade Orders
          </h2>
          <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed">
            Please sign in with your Google account to view your active craft requests and live order tracking.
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header (Mask Reveal) */}
      <RevealSection variant="revealMask" delay={0.05} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brandBorder">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
            My Craft Orders & Tracking
          </h1>
          <p className="text-xs text-brandText-secondary mt-0.5 font-sans">
            Follow the live status of your handmade thread bangles and crochet creations.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-burgundy-900 hover:underline"
        >
          <span>Browse More Handcrafts</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </RevealSection>

      {orders.length === 0 ? (
        <RevealSection variant="revealScale" delay={0.1} className="p-16 glass-feature rounded-3xl text-center space-y-4 shadow-subtle">
          <div className="w-14 h-14 rounded-full bg-canvas border border-brandBorder flex items-center justify-center mx-auto text-brandText-muted shadow-2xs">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-burgundy-950">
            No Orders Placed Yet
          </h3>
          <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed">
            You have not submitted any handmade order requests. Discover our new arrivals in the shop!
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition shadow-xs"
          >
            <span>Explore Handcrafted Shop</span>
          </Link>
        </RevealSection>
      ) : (
        <RevealStagger staggerDelay={0.08} delayChildren={0.05} className="space-y-4">
          {orders.map((order) => {
            const statusDetail =
              ORDER_STATUS_DETAILS[order.status] || {
                label: order.status,
                badgeColor: "bg-canvas text-brandText-primary",
              };

            return (
              <RevealItem key={order.id} variant="up">
                <div className="p-5 sm:p-7 rounded-3xl glass-feature shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-burgundy-900">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-3 py-0.5 rounded-full text-[11px] font-bold border ${statusDetail.badgeColor}`}
                      >
                        {statusDetail.label}
                      </span>
                      <span className="text-xs text-brandText-muted">
                        Placed on {formatDate(order.createdAt)}
                      </span>
                    </div>

                    <div className="text-xs text-brandText-primary">
                      <span className="font-semibold">
                        {order.items.length} {order.items.length === 1 ? "Item" : "Items"}:{" "}
                      </span>
                      <span className="text-brandText-secondary">
                        {order.items.map((i) => `${i.productName} (${i.size})`).join(", ")}
                      </span>
                    </div>

                    <div className="text-xs text-brandText-secondary flex flex-wrap items-center gap-4 pt-1">
                      <span>
                        Total: <strong>{formatPrice(order.payment.totalAmount)}</strong>
                      </span>
                      <span>
                        50% Advance:{" "}
                        <strong className="text-burgundy-900">
                          {formatPrice(order.payment.advanceAmountRequired)}
                        </strong>{" "}
                        {order.payment.advancePaid ? (
                          <span className="text-emerald-700 font-semibold">(Paid ✓)</span>
                        ) : (
                          <span className="text-orange-700 font-semibold">(Pending)</span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      href={`/orders/${order.id}`}
                      className="flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                    >
                      <span>View Tracking & Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealStagger>
      )}
    </div>
  );
}
