"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Package,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Filter,
  RefreshCw,
  AlertCircle,
  X,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { Order, OrderStatus } from "@/types";
import {
  getStoredOrders,
  updateOrderStatus,
  recordAdvancePayment,
} from "@/lib/store";
import { formatPrice, formatDate, formatDateTime } from "@/lib/utils";
import { ORDER_STATUS_DETAILS, BRAND_CONFIG } from "@/lib/constants";
import { useToast } from "@/context/ToastContext";

function AdminOrdersContent() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status") || "all";
  const highlightId = searchParams.get("highlight");

  const { showToast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState(initialStatus);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(highlightId);

  // Modal states for action dialogs
  const [shippingModalOrder, setShippingModalOrder] = useState<Order | null>(null);
  const [carrierName, setCarrierName] = useState("DTDC Courier");
  const [trackingNumber, setTrackingNumber] = useState("");

  const [paymentModalOrder, setPaymentModalOrder] = useState<Order | null>(null);
  const [manualTxnId, setManualTxnId] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    setOrders(getStoredOrders());
  };

  const filteredOrders = orders.filter((o) => {
    if (selectedStatusFilter === "all") return true;
    return o.status === selectedStatusFilter;
  });

  // Action: Accept order -> 50% Advance Pending
  const handleAcceptOrder = (order: Order) => {
    const updated = updateOrderStatus(
      order.id,
      "50% ADVANCE PENDING",
      "Artisan accepted the order. 50% advance requested."
    );
    if (updated) {
      loadOrders();
      showToast(
        "Order Confirmed & Advance Requested",
        `Order ${order.orderNumber} is now awaiting 50% advance payment.`,
        "success"
      );
    }
  };

  // Action: Confirm Advance Payment -> In Production
  const handleConfirmAdvance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentModalOrder) return;
    if (!manualTxnId.trim()) {
      showToast("Transaction Ref Required", "Enter UPI or Bank Ref ID.", "error");
      return;
    }

    const updated = recordAdvancePayment(
      paymentModalOrder.id,
      manualTxnId.trim(),
      "Manual Verified"
    );
    if (updated) {
      updateOrderStatus(
        updated.id,
        "ORDER PROCESSING",
        "Materials allocated and crafting commenced in studio."
      );
      loadOrders();
      setPaymentModalOrder(null);
      setManualTxnId("");
      showToast(
        "Advance Payment Confirmed!",
        `Order ${updated.orderNumber} is now in production!`,
        "success"
      );
    }
  };

  // Action: Mark Ready to Ship
  const handleMarkReady = (order: Order) => {
    const updated = updateOrderStatus(
      order.id,
      "READY TO SHIP",
      "Crafting completed and quality-checked. Boxed for shipping."
    );
    if (updated) {
      loadOrders();
      showToast(
        "Marked Ready to Ship",
        `Order ${order.orderNumber} is boxed and ready for courier pickup.`,
        "success"
      );
    }
  };

  // Action: Mark Shipped with Tracking
  const handleConfirmShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingModalOrder) return;
    if (!trackingNumber.trim()) {
      showToast("Tracking Number Required", "Enter courier AWB number.", "error");
      return;
    }

    const updated = updateOrderStatus(
      shippingModalOrder.id,
      "SHIPPED",
      `Dispatched via ${carrierName}. Tracking AWB: ${trackingNumber.trim()}`,
      {
        shippingCarrier: carrierName,
        trackingNumber: trackingNumber.trim(),
        trackingUrl: `https://www.dtdc.in/tracking.asp?trno=${trackingNumber.trim()}`,
      }
    );

    if (updated) {
      loadOrders();
      setShippingModalOrder(null);
      setTrackingNumber("");
      showToast(
        "Order Marked Shipped!",
        `Order ${updated.orderNumber} is on its way via ${carrierName}.`,
        "success"
      );
    }
  };

  // Action: Mark Delivered
  const handleMarkDelivered = (order: Order) => {
    const updated = updateOrderStatus(
      order.id,
      "DELIVERED",
      "Customer confirmed safe delivery of handmade order."
    );
    if (updated) {
      loadOrders();
      showToast(
        "Order Completed & Delivered!",
        `Order ${order.orderNumber} marked delivered. Customer can now review!`,
        "success"
      );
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
            <span className="font-bold text-burgundy-950">Orders Pipeline</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 mt-1">
            Order Lifecycle Management
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadOrders}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-brandBorder text-xs font-semibold text-brandText-primary hover:bg-canvas transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Status Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { id: "all", label: `All (${orders.length})` },
          { id: "ORDER REQUESTED", label: "1. Requested" },
          { id: "50% ADVANCE PENDING", label: "2. Advance Due" },
          { id: "ADVANCE PAYMENT RECEIVED", label: "3. Advance Paid" },
          { id: "ORDER PROCESSING", label: "4. In Production" },
          { id: "READY TO SHIP", label: "5. Ready to Ship" },
          { id: "SHIPPED", label: "6. Shipped" },
          { id: "DELIVERED", label: "7. Delivered" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedStatusFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              selectedStatusFilter === tab.id
                ? "bg-burgundy-900 text-[#FFFDF9] shadow-xs"
                : "bg-surface border border-brandBorder text-brandText-primary hover:border-burgundy-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center bg-surface rounded-2xl border border-brandBorder space-y-2">
            <p className="text-xs text-brandText-muted italic">
              No orders found in this status category.
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const statusInfo =
              ORDER_STATUS_DETAILS[order.status] || {
                label: order.status,
                badgeColor: "bg-canvas text-brandText-primary",
              };
            const isExpanded = expandedOrderId === order.id;

            const whatsappCustomerUrl = `https://wa.me/91${order.primaryPhone}?text=${encodeURIComponent(
              `Hello ${order.customerName}! This is Butterfly Boutique regarding your Order #${order.orderNumber}. (Status: ${order.status}). Total: ${formatPrice(order.payment.totalAmount)}, 50% Advance: ${formatPrice(order.payment.advanceAmountRequired)}.`
            )}`;

            return (
              <div
                key={order.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isExpanded
                    ? "bg-surface border-burgundy-400 shadow-card"
                    : "bg-surface border-brandBorder shadow-subtle hover:border-burgundy-300"
                }`}
              >
                {/* Summary Bar */}
                <div
                  onClick={() =>
                    setExpandedOrderId(isExpanded ? null : order.id)
                  }
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-burgundy-900">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-3 py-0.5 rounded-full text-[11px] font-bold border ${statusInfo.badgeColor}`}
                      >
                        {statusInfo.label}
                      </span>
                      <span className="text-xs text-brandText-muted">
                        {formatDateTime(order.createdAt)}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-burgundy-950">
                      {order.customerName} • +91 {order.primaryPhone} •{" "}
                      <span className="font-normal text-brandText-secondary">
                        {order.deliveryAddress.district}, AP ({order.deliveryAddress.pincode})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                    <div className="text-right">
                      <span className="text-xs font-bold text-burgundy-900 font-sans block">
                        Total: {formatPrice(order.payment.totalAmount)}
                      </span>
                      <span className="text-[10px] text-brandText-secondary block">
                        50% Adv: {formatPrice(order.payment.advanceAmountRequired)}{" "}
                        {order.payment.advancePaid ? (
                          <strong className="text-emerald-700">✓ Paid</strong>
                        ) : (
                          <strong className="text-orange-700">Pending</strong>
                        )}
                      </span>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-brandText-muted transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded Details & Actions */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 border-t border-brandBorder bg-canvas/40 space-y-6 animate-slide-up">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Products & Customizations */}
                      <div className="space-y-3">
                        <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-burgundy-950">
                          Requested Products ({order.items.length})
                        </h4>
                        <div className="space-y-2">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-surface border border-brandBorder text-xs space-y-1"
                            >
                              <div className="flex justify-between font-bold text-burgundy-950">
                                <span>{item.productName}</span>
                                <span className="font-sans">
                                  {formatPrice(item.subtotal)}
                                </span>
                              </div>
                              <div className="text-[11px] text-brandText-secondary flex gap-3">
                                <span>Size: <strong>{item.size}</strong></span>
                                <span>Color: <strong>{item.color}</strong></span>
                                <span>Qty: <strong>{item.quantity}</strong></span>
                              </div>
                              {item.customizationText && (
                                <p className="text-[10px] text-burgundy-900 italic bg-gold-50 p-1.5 rounded border border-gold-200">
                                  Custom Note: &ldquo;{item.customizationText}&rdquo;
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Delivery Contact Info */}
                      <div className="space-y-3">
                        <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-burgundy-950">
                          Delivery & Phone Details
                        </h4>
                        <div className="p-3.5 rounded-xl bg-surface border border-brandBorder text-xs text-brandText-secondary space-y-1.5 leading-relaxed">
                          <p className="font-semibold text-burgundy-950">
                            {order.customerName} ({order.customerEmail})
                          </p>
                          <p>
                            {order.deliveryAddress.houseFlat},{" "}
                            {order.deliveryAddress.street},{" "}
                            {order.deliveryAddress.area}
                          </p>
                          <p>
                            {order.deliveryAddress.cityTownVillage},{" "}
                            <strong>{order.deliveryAddress.district}</strong>,{" "}
                            {order.deliveryAddress.state} -{" "}
                            <span className="font-mono">{order.deliveryAddress.pincode}</span>
                          </p>

                          <div className="pt-2 border-t border-brandBorder font-mono text-[11px] text-brandText-primary space-y-0.5">
                            <p>
                              Primary: <strong>+91 {order.primaryPhone}</strong>
                            </p>
                            {order.alternativePhone1 && (
                              <p>
                                Alt 1: <strong>+91 {order.alternativePhone1}</strong>
                              </p>
                            )}
                            {order.alternativePhone2 && (
                              <p>
                                Alt 2: <strong>+91 {order.alternativePhone2}</strong>
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Status Action Buttons */}
                    <div className="pt-4 border-t border-brandBorder flex flex-wrap items-center justify-between gap-3">
                      {/* WhatsApp Button */}
                      <a
                        href={whatsappCustomerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition shadow-xs"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Chat with Customer on WhatsApp</span>
                      </a>

                      {/* Lifecycle Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2">
                        {order.status === "ORDER REQUESTED" && (
                          <button
                            onClick={() => handleAcceptOrder(order)}
                            className="px-4 py-2.5 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition"
                          >
                            Accept Order & Request 50% Advance
                          </button>
                        )}

                        {(order.status === "50% ADVANCE PENDING" ||
                          order.status === "ADMIN CONFIRMED") && (
                          <button
                            onClick={() => setPaymentModalOrder(order)}
                            className="px-4 py-2.5 rounded-xl bg-gold-500 text-burgundy-950 text-xs font-bold hover:bg-gold-400 transition shadow-sm"
                          >
                            Verify 50% Advance Received
                          </button>
                        )}

                        {(order.status === "ORDER PROCESSING" ||
                          order.status === "ADVANCE PAYMENT RECEIVED") && (
                          <button
                            onClick={() => handleMarkReady(order)}
                            className="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition"
                          >
                            Mark Ready to Ship (Boxed)
                          </button>
                        )}

                        {order.status === "READY TO SHIP" && (
                          <button
                            onClick={() => setShippingModalOrder(order)}
                            className="px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800 transition"
                          >
                            Dispatch & Add Tracking
                          </button>
                        )}

                        {order.status === "SHIPPED" && (
                          <button
                            onClick={() => handleMarkDelivered(order)}
                            className="px-4 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900 transition"
                          >
                            Mark Delivered
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Manual Payment Verification Dialog */}
      {paymentModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-brandText-primary/60 backdrop-blur-sm"
            onClick={() => setPaymentModalOrder(null)}
          />
          <div className="relative w-full max-w-md bg-surface rounded-2xl border border-brandBorder shadow-modal p-6 z-10 space-y-4 animate-slide-up">
            <h4 className="font-serif text-base font-bold text-burgundy-950">
              Verify 50% Advance Payment
            </h4>
            <p className="text-xs text-brandText-secondary">
              Confirm that the 50% advance ({formatPrice(paymentModalOrder.payment.advanceAmountRequired)}) for Order #{paymentModalOrder.orderNumber} was credited to your UPI / Bank account.
            </p>

            <form onSubmit={handleConfirmAdvance} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-brandText-primary">
                  UPI UTR / Bank Reference Number <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={manualTxnId}
                  onChange={(e) => setManualTxnId(e.target.value)}
                  placeholder="e.g. 423871928374 / UPI-REF"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs font-mono focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentModalOrder(null)}
                  className="px-4 py-2 rounded-xl border border-brandBorder text-xs font-medium hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800"
                >
                  Confirm & Move to Production
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Shipping / Tracking Dialog */}
      {shippingModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-brandText-primary/60 backdrop-blur-sm"
            onClick={() => setShippingModalOrder(null)}
          />
          <div className="relative w-full max-w-md bg-surface rounded-2xl border border-brandBorder shadow-modal p-6 z-10 space-y-4 animate-slide-up">
            <h4 className="font-serif text-base font-bold text-burgundy-950">
              Dispatch Order #{shippingModalOrder.orderNumber}
            </h4>

            <form onSubmit={handleConfirmShipping} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-brandText-primary">
                  Courier Carrier
                </label>
                <input
                  type="text"
                  required
                  value={carrierName}
                  onChange={(e) => setCarrierName(e.target.value)}
                  placeholder="e.g. DTDC / Speed Post / Professional Courier"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brandText-primary">
                  Tracking AWB Number <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="e.g. D19283746 / SP82910IN"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs font-mono focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShippingModalOrder(null)}
                  className="px-4 py-2 rounded-xl border border-brandBorder text-xs font-medium hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800"
                >
                  Save Tracking & Mark Shipped
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-xs text-brandText-muted flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-burgundy-900" />
          <span>Loading orders pipeline...</span>
        </div>
      }
    >
      <AdminOrdersContent />
    </Suspense>
  );
}
