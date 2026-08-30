"use client";

import React from "react";
import {
  CheckCircle2,
  Clock,
  ShieldAlert,
  Sparkles,
  Package,
  Truck,
  Gift,
  AlertCircle,
} from "lucide-react";
import { Order, OrderStatus } from "@/types";
import { ORDER_STATUS_DETAILS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

interface OrderStatusTimelineProps {
  order: Order;
}

const TIMELINE_STEPS: {
  status: OrderStatus;
  title: string;
  icon: React.ElementType;
}[] = [
  { status: "ORDER REQUESTED", title: "Order Requested", icon: Clock },
  { status: "ADMIN CONFIRMED", title: "Artisan Confirmed", icon: Sparkles },
  { status: "ADVANCE PAYMENT RECEIVED", title: "50% Advance Paid", icon: CheckCircle2 },
  { status: "ORDER PROCESSING", title: "Handmade in Progress", icon: Package },
  { status: "READY TO SHIP", title: "Quality Checked & Boxed", icon: Gift },
  { status: "SHIPPED", title: "Dispatched", icon: Truck },
  { status: "DELIVERED", title: "Delivered Safely", icon: CheckCircle2 },
];

export default function OrderStatusTimeline({ order }: OrderStatusTimelineProps) {
  const currentStatusInfo =
    ORDER_STATUS_DETAILS[order.status] || {
      label: order.status,
      description: "",
      badgeColor: "bg-surface text-brandText-primary",
      stepIndex: 1,
    };

  const isFailedOrCancelled =
    order.status === "CANCELLED" ||
    order.status === "REJECTED" ||
    order.status === "PAYMENT FAILED";

  return (
    <div className="glass-feature rounded-3xl p-6 sm:p-8 space-y-6 shadow-subtle">
      {/* Current Status Pill Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-brandBorder">
        <div>
          <span className="text-[11px] text-brandText-muted uppercase tracking-wider font-semibold">
            Current Order Status
          </span>
          <div className="flex items-center gap-2.5 mt-1">
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-bold border ${currentStatusInfo.badgeColor}`}
            >
              {currentStatusInfo.label}
            </span>
            {order.status === "50% ADVANCE PENDING" && (
              <span className="text-xs font-semibold text-rose-700 animate-pulse">
                Action Required: 50% Advance
              </span>
            )}
          </div>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-[11px] text-brandText-muted block">
            Order Reference
          </span>
          <span className="font-mono text-xs font-bold text-burgundy-900">
            {order.orderNumber}
          </span>
        </div>
      </div>

      <p className="text-xs text-brandText-secondary leading-relaxed glass-ambient p-4 rounded-2xl">
        {currentStatusInfo.description}
      </p>

      {/* If Failed / Cancelled */}
      {isFailedOrCancelled ? (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
          <span>
            This order status is {order.status}. If you have questions, please reach out directly on WhatsApp (+91 8688697656).
          </span>
        </div>
      ) : (
        /* Progress Timeline Steps */
        <div className="relative pl-6 sm:pl-8 space-y-7 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-brandBorder">
          {TIMELINE_STEPS.map((step) => {
            const stepDetail = ORDER_STATUS_DETAILS[step.status];
            const isCompleted =
              currentStatusInfo.stepIndex >= stepDetail.stepIndex;
            const isCurrent = order.status === step.status;
            const Icon = step.icon;

            return (
              <div key={step.status} className="relative group">
                {/* Step Circle Pin */}
                <div
                  className={`absolute -left-6 sm:-left-8 top-0.5 w-5 sm:w-7 h-5 sm:h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                    isCompleted
                      ? "bg-burgundy-900 border-burgundy-900 text-[#FFFDF9] shadow-xs"
                      : "bg-surface border-brandBorder text-brandText-muted"
                  }`}
                >
                  <Icon className="w-2.5 sm:w-3.5 h-2.5 sm:h-3.5" />
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h5
                      className={`text-xs font-bold ${
                        isCompleted
                          ? "text-burgundy-950"
                          : "text-brandText-muted"
                      }`}
                    >
                      {step.title}
                    </h5>
                    {isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gold-100 text-gold-900 border border-gold-300">
                        In Progress
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-brandText-secondary">
                    {stepDetail.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* History Log */}
      {order.statusHistory && order.statusHistory.length > 0 && (
        <div className="pt-4 border-t border-brandBorder space-y-2">
          <h6 className="text-[11px] font-bold text-burgundy-950 uppercase tracking-wider">
            Activity Log
          </h6>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {order.statusHistory.map((h, i) => (
              <div
                key={i}
                className="text-[11px] flex items-start justify-between gap-2 p-2.5 rounded-xl glass-ambient"
              >
                <div>
                  <span className="font-semibold text-burgundy-900">
                    {h.status}:
                  </span>{" "}
                  <span className="text-brandText-secondary">{h.note}</span>
                </div>
                <span className="text-[10px] text-brandText-muted shrink-0 font-mono">
                  {formatDateTime(h.timestamp)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
