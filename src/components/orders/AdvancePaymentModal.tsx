"use client";

import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  QrCode,
  CreditCard,
  CheckCircle2,
  Lock,
  ArrowRight,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import { Order } from "@/types";
import { formatPrice } from "@/lib/utils";
import { BRAND_CONFIG } from "@/lib/constants";
import { recordAdvancePayment } from "@/lib/store";
import { useToast } from "@/context/ToastContext";

interface AdvancePaymentModalProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (updatedOrder: Order) => void;
}

export default function AdvancePaymentModal({
  order,
  isOpen,
  onClose,
  onPaymentSuccess,
}: AdvancePaymentModalProps) {
  const { showToast } = useToast();
  const [method, setMethod] = useState<"UPI" | "Card">("UPI");
  const [transactionId, setTransactionId] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const upiId = "8688697656@upi";

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
    showToast("UPI ID copied to clipboard", upiId, "info");
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim() || transactionId.trim().length < 6) {
      showToast(
        "Invalid Transaction Ref",
        "Please enter your 12-digit UPI UTR or Bank Transaction Reference ID.",
        "error"
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const updated = recordAdvancePayment(
        order.id,
        transactionId.trim(),
        method === "UPI" ? "UPI" : "Card"
      );
      setLoading(false);
      if (updated) {
        showToast(
          "50% Advance Verified!",
          `Payment of ${formatPrice(
            order.payment.advanceAmountRequired
          )} confirmed. Crafting begins!`,
          "success"
        );
        onPaymentSuccess(updated);
        onClose();
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brandText-primary/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-surface rounded-2xl border border-brandBorder shadow-modal overflow-hidden z-10 animate-slide-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-brandBorder bg-canvas/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gold-100 flex items-center justify-center text-gold-800 shrink-0">
              <ShieldCheck className="w-5 h-5 text-gold-700" />
            </div>
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
                50% Advance Payment
              </h3>
              <p className="text-xs text-brandText-secondary">
                Order: <span className="font-mono font-bold text-burgundy-900">{order.orderNumber}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-brandText-muted hover:text-burgundy-900 rounded-lg hover:bg-canvas transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Amount Box */}
          <div className="p-4 rounded-xl bg-gold-50 border border-gold-300 flex items-center justify-between">
            <div>
              <span className="text-xs text-brandText-secondary block">
                50% Advance Required Now
              </span>
              <span className="font-serif text-2xl font-bold text-burgundy-900">
                {formatPrice(order.payment.advanceAmountRequired)}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-brandText-muted block">
                Total Order
              </span>
              <span className="text-xs font-semibold text-brandText-primary">
                {formatPrice(order.payment.totalAmount)}
              </span>
              <span className="text-[10px] text-brandText-secondary block mt-0.5">
                Bal. {formatPrice(order.payment.remainingAmount)} due on dispatch
              </span>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMethod("UPI")}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border transition ${
                method === "UPI"
                  ? "bg-burgundy-900 text-[#FFFDF9] border-burgundy-900 shadow-xs"
                  : "bg-canvas border-brandBorder text-brandText-primary hover:border-burgundy-300"
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>UPI / QR Pay</span>
            </button>
            <button
              type="button"
              onClick={() => setMethod("Card")}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border transition ${
                method === "Card"
                  ? "bg-burgundy-900 text-[#FFFDF9] border-burgundy-900 shadow-xs"
                  : "bg-canvas border-brandBorder text-brandText-primary hover:border-burgundy-300"
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Card / Gateway</span>
            </button>
          </div>

          {/* Method Content */}
          {method === "UPI" ? (
            <div className="space-y-4 text-center">
              {/* Simulated QR Box */}
              <div className="w-44 h-44 mx-auto p-3 rounded-2xl bg-white border border-brandBorder shadow-xs flex flex-col items-center justify-center">
                <div className="w-32 h-32 bg-stone-900 rounded-lg flex items-center justify-center text-white text-[10px] font-mono p-2 text-center">
                  [UPI QR CODE]
                  <br />
                  Scan with GPay / PhonePe / Paytm
                </div>
                <span className="text-[10px] text-brandText-secondary font-mono mt-1">
                  Amount: {formatPrice(order.payment.advanceAmountRequired)}
                </span>
              </div>

              {/* UPI ID copy */}
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-canvas border border-brandBorder max-w-sm mx-auto">
                <span className="text-xs font-mono text-burgundy-950 font-bold px-2">
                  {upiId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface border border-brandBorder text-xs font-medium text-brandText-primary hover:border-burgundy-600 transition"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy UPI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-canvas border border-brandBorder space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-burgundy-950">
                <Lock className="w-4 h-4 text-emerald-700" />
                <span>Secure 256-Bit Encrypted Payment Gateway</span>
              </div>
              <p className="text-xs text-brandText-secondary leading-relaxed">
                Debit/Credit Card and NetBanking gateways are initialized securely.
              </p>
            </div>
          )}

          {/* Reference Verification Input */}
          <form onSubmit={handleConfirmPayment} className="space-y-3 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brandText-primary flex items-center justify-between">
                <span>Enter UPI UTR / Bank Reference Number <span className="text-rose-600">*</span></span>
              </label>
              <input
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="e.g. 423871928374 / BANK-REF-902"
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs font-mono focus:outline-none focus:border-burgundy-800"
                required
              />
              <p className="text-[10px] text-brandText-muted">
                Found on your UPI receipt screen (12-digit UTR) after completing transfer.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-burgundy-800 transition shadow-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
              )}
              <span>
                {loading
                  ? "Verifying Payment..."
                  : `Submit 50% Advance Verification (${formatPrice(
                      order.payment.advanceAmountRequired
                    )})`}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
