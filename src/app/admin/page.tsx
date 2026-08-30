"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Package,
  Clock,
  Sparkles,
  ShoppingBag,
  CreditCard,
  MessageCircle,
  Truck,
  CheckCircle2,
  Users,
  Lock,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { Order, CustomCreationRequest } from "@/types";
import {
  getStoredOrders,
  getStoredCustomOrders,
  getStoredProducts,
} from "@/lib/store";
import { formatPrice, formatDate } from "@/lib/utils";
import { BRAND_CONFIG, ORDER_STATUS_DETAILS } from "@/lib/constants";

export default function AdminDashboardPage() {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [customOrders, setCustomOrders] = useState<CustomCreationRequest[]>([]);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    // Check if session admin is set
    const auth = sessionStorage.getItem("bb_admin_session");
    if (auth === "true") {
      setIsAdminAuthenticated(true);
    }
    loadData();
  }, []);

  const loadData = () => {
    setOrders(getStoredOrders());
    setCustomOrders(getStoredCustomOrders());
    setProductCount(getStoredProducts().length);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === "8688" || pinInput === "admin") {
      sessionStorage.setItem("bb_admin_session", "true");
      setIsAdminAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("bb_admin_session");
    setIsAdminAuthenticated(false);
    setPinInput("");
  };

  // Metrics
  const requestedOrders = orders.filter((o) => o.status === "ORDER REQUESTED");
  const advancePendingOrders = orders.filter(
    (o) => o.status === "50% ADVANCE PENDING" || o.status === "ADMIN CONFIRMED"
  );
  const inProductionOrders = orders.filter(
    (o) =>
      o.status === "ORDER PROCESSING" ||
      o.status === "ADVANCE PAYMENT RECEIVED"
  );
  const readyOrShippedOrders = orders.filter(
    (o) => o.status === "READY TO SHIP" || o.status === "SHIPPED"
  );
  const completedOrders = orders.filter((o) => o.status === "DELIVERED");
  const pendingCustomRequests = customOrders.filter(
    (c) => c.status === "REQUESTED" || c.status === "UNDER REVIEW"
  );

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-surface p-8 rounded-3xl border border-brandBorder shadow-modal text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-burgundy-100 border border-burgundy-200 flex items-center justify-center mx-auto text-burgundy-900">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-burgundy-950">
              Artisan Control Center
            </h2>
            <p className="text-xs text-brandText-secondary">
              Enter the 4-digit artisan access PIN to manage orders, products, and 50% advances.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              maxLength={8}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError(false);
              }}
              placeholder="Enter PIN (Default: 8688)"
              className="w-full px-4 py-3 rounded-xl bg-canvas border border-brandBorder text-center font-mono text-lg tracking-widest focus:outline-none focus:border-burgundy-800"
              autoFocus
            />

            {pinError && (
              <p className="text-xs text-rose-600 font-medium">
                Incorrect PIN. Please try again.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition shadow-sm"
            >
              Unlock Admin Portal
            </button>
          </form>

          <p className="text-[11px] text-brandText-muted">
            Authorized home studio access for Butterfly Boutique.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brandBorder">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-burgundy-900 text-gold-300 flex items-center justify-center font-serif text-lg font-bold">
            🦋
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950">
                Artisan Dashboard
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                Live Store
              </span>
            </div>
            <p className="text-xs text-brandText-secondary">
              Managing Butterfly Boutique • Andhra Pradesh
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-brandBorder text-xs font-semibold text-brandText-primary hover:bg-canvas transition"
            title="Refresh data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-xs font-semibold hover:bg-rose-100 transition"
          >
            Lock Dashboard
          </button>
        </div>
      </div>

      {/* Navigation Sub-bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Link
          href="/admin/orders"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold shadow-sm shrink-0"
        >
          <Package className="w-4 h-4 text-gold-400" />
          <span>Orders Pipeline ({orders.length})</span>
        </Link>
        <Link
          href="/admin/products"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-brandBorder text-brandText-primary hover:border-burgundy-400 text-xs font-semibold shrink-0"
        >
          <ShoppingBag className="w-4 h-4 text-burgundy-800" />
          <span>Product Catalog ({productCount})</span>
        </Link>
        <Link
          href="/admin/custom-orders"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-brandBorder text-brandText-primary hover:border-burgundy-400 text-xs font-semibold shrink-0"
        >
          <Sparkles className="w-4 h-4 text-gold-700" />
          <span>Custom Quotes ({customOrders.length})</span>
        </Link>
        <Link
          href="/admin/reviews"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-brandBorder text-brandText-primary hover:border-burgundy-400 text-xs font-semibold shrink-0"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Review Moderation</span>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* 1. New Requests */}
        <Link
          href="/admin/orders?status=ORDER REQUESTED"
          className="p-5 rounded-2xl bg-amber-50 border border-amber-300 space-y-1 hover:shadow-hover transition block"
        >
          <div className="flex items-center justify-between text-amber-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              1. New Requests
            </span>
            <Clock className="w-4 h-4" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold text-amber-950 block">
            {requestedOrders.length}
          </span>
          <span className="text-[10px] text-amber-800 block">
            Needs Artisan Review
          </span>
        </Link>

        {/* 2. Advance Pending */}
        <Link
          href="/admin/orders?status=50% ADVANCE PENDING"
          className="p-5 rounded-2xl bg-orange-50 border border-orange-300 space-y-1 hover:shadow-hover transition block"
        >
          <div className="flex items-center justify-between text-orange-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              2. Advance Due
            </span>
            <CreditCard className="w-4 h-4" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold text-orange-950 block">
            {advancePendingOrders.length}
          </span>
          <span className="text-[10px] text-orange-800 block">
            Awaiting 50% Payment
          </span>
        </Link>

        {/* 3. In Production */}
        <Link
          href="/admin/orders?status=ORDER PROCESSING"
          className="p-5 rounded-2xl bg-purple-50 border border-purple-300 space-y-1 hover:shadow-hover transition block"
        >
          <div className="flex items-center justify-between text-purple-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              3. In Production
            </span>
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold text-purple-950 block">
            {inProductionOrders.length}
          </span>
          <span className="text-[10px] text-purple-800 block">
            Handmade in Studio
          </span>
        </Link>

        {/* 4. Ready / Shipped */}
        <Link
          href="/admin/orders?status=SHIPPED"
          className="p-5 rounded-2xl bg-teal-50 border border-teal-300 space-y-1 hover:shadow-hover transition block"
        >
          <div className="flex items-center justify-between text-teal-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              4. In Transit
            </span>
            <Truck className="w-4 h-4" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold text-teal-950 block">
            {readyOrShippedOrders.length}
          </span>
          <span className="text-[10px] text-teal-800 block">
            Tracked AP Courier
          </span>
        </Link>

        {/* 5. Custom Requests */}
        <Link
          href="/admin/custom-orders"
          className="p-5 rounded-2xl bg-gold-50 border border-gold-300 space-y-1 hover:shadow-hover transition block col-span-2 lg:col-span-1"
        >
          <div className="flex items-center justify-between text-gold-900">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              Custom Quotes
            </span>
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 block">
            {pendingCustomRequests.length}
          </span>
          <span className="text-[10px] text-gold-800 block">
            Bespoke Inquiries
          </span>
        </Link>
      </div>

      {/* Recent Orders Queue */}
      <div className="bg-surface rounded-2xl border border-brandBorder p-6 space-y-4 shadow-subtle">
        <div className="flex items-center justify-between pb-3 border-b border-brandBorder">
          <div>
            <h3 className="font-serif text-lg font-bold text-burgundy-950">
              Recent Order Requests
            </h3>
            <p className="text-xs text-brandText-secondary">
              Incoming orders awaiting review and status advancement.
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-bold text-burgundy-900 hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="text-xs text-brandText-muted italic py-6 text-center">
            No orders placed yet. Place a test order from the shop to test the workflow!
          </p>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 5).map((order) => {
              const statusInfo =
                ORDER_STATUS_DETAILS[order.status] || {
                  label: order.status,
                  badgeColor: "bg-canvas text-brandText-primary",
                };

              return (
                <div
                  key={order.id}
                  className="p-4 rounded-xl bg-canvas border border-brandBorder flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-burgundy-900">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusInfo.badgeColor}`}
                      >
                        {statusInfo.label}
                      </span>
                      <span className="text-[11px] text-brandText-muted">
                        {formatDate(order.createdAt)}
                      </span>
                    </div>

                    <p className="text-xs text-brandText-primary font-semibold">
                      {order.customerName} (+91 {order.primaryPhone}) •{" "}
                      <span className="font-normal text-brandText-secondary">
                        {order.deliveryAddress.district}, AP
                      </span>
                    </p>

                    <p className="text-[11px] text-brandText-secondary">
                      {order.items.map((i) => `${i.productName} (${i.size})`).join(", ")}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                    <div className="text-right">
                      <span className="text-xs font-bold text-burgundy-900 font-sans block">
                        {formatPrice(order.payment.totalAmount)}
                      </span>
                      <span className="text-[10px] text-brandText-muted">
                        50% Adv: {formatPrice(order.payment.advanceAmountRequired)}
                      </span>
                    </div>

                    <Link
                      href={`/admin/orders?highlight=${order.id}`}
                      className="px-3.5 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition"
                    >
                      Manage Order
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
