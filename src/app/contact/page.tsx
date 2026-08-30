"use client";

import React, { useState } from "react";
import {
  MessageCircle,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";
import { useToast } from "@/context/ToastContext";
import RevealSection from "@/components/motion/RevealSection";

export default function ContactPage() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      showToast("Missing Fields", "Please provide your name and message.", "error");
      return;
    }

    setIsSent(true);
    showToast(
      "Message Received!",
      "Thank you! We will reply on WhatsApp / Phone shortly.",
      "success"
    );
  };

  const whatsappDirectUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Butterfly Boutique! My name is ${name || "Customer"}. I have a question: ${message || "I'd like to inquire about your handcrafted products."}`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12 sm:space-y-16">
      {/* Header (Mask Reveal) */}
      <RevealSection variant="revealMask" delay={0.05} className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest font-bold text-burgundy-800">
          Get in Touch
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-burgundy-950">
          Contact the Artisan
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed max-w-xl mx-auto font-sans">
          We love discussing color customisations, bridal bangle designs, and custom gift hampers. Reach out to us directly!
        </p>
      </RevealSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
        {/* Contact Channels (Left Slide Reveal) */}
        <RevealSection variant="revealLeft" delay={0.1} className="lg:col-span-5 space-y-4">
          {/* WhatsApp Card */}
          <a
            href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-3xl glass-feature border-emerald-300/60 shadow-subtle hover:border-emerald-500 transition-all duration-300 block group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 shadow-2xs">
                <MessageCircle className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider block">
                  Fastest Response (WhatsApp)
                </span>
                <h4 className="font-serif text-sm font-bold text-burgundy-950 group-hover:text-emerald-800 transition">
                  {BRAND_CONFIG.whatsappDisplay}
                </h4>
                <p className="text-xs text-brandText-secondary mt-0.5 font-sans">
                  Click to chat directly with our home artisan.
                </p>
              </div>
            </div>
          </a>

          {/* Instagram Card */}
          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-3xl glass-feature shadow-subtle hover:border-gold-400 transition-all duration-300 block group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-800 flex items-center justify-center shrink-0 shadow-2xs">
                <Instagram className="w-6 h-6 text-burgundy-700" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-burgundy-800 tracking-wider block">
                  Instagram Handcraft Reels
                </span>
                <h4 className="font-serif text-sm font-bold text-burgundy-950 group-hover:text-burgundy-700 transition">
                  {BRAND_CONFIG.instagramHandle}
                </h4>
                <p className="text-xs text-brandText-secondary mt-0.5 font-sans">
                  Watch behind-the-scenes handcrafting videos.
                </p>
              </div>
            </div>
          </a>

          {/* Location & Studio Hours */}
          <div className="p-6 rounded-3xl glass-feature space-y-3.5 shadow-subtle">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
              <div className="text-xs text-brandText-secondary space-y-0.5 font-sans">
                <strong className="text-burgundy-950 block">
                  Studio Location:
                </strong>
                <p>Andhra Pradesh, India</p>
                <p className="text-[11px] text-brandText-muted">
                  (Home-based artisan boutique — all shipping handled via tracked courier across AP and India)
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-brandBorder/80 flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
              <div className="text-xs text-brandText-secondary font-sans">
                <strong className="text-burgundy-950 block">
                  Artisan Hours:
                </strong>
                <p>Monday – Saturday: 9:30 AM – 7:30 PM</p>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Contact Form (Right Slide Reveal) */}
        <RevealSection variant="revealRight" delay={0.15} className="lg:col-span-7 glass-focus p-6 sm:p-8 rounded-3xl shadow-card">
          <h3 className="font-serif text-lg font-bold text-burgundy-950 mb-1">
            Send a Quick Inquiry
          </h3>
          <p className="text-xs text-brandText-secondary mb-5 font-sans">
            Leave your message below or send it directly to WhatsApp with pre-filled text.
          </p>

          {isSent ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
              <h4 className="font-serif text-base font-bold text-emerald-950">
                Message Sent Successfully!
              </h4>
              <p className="text-xs text-emerald-900 leading-relaxed font-sans">
                Thank you! We will reach out to you shortly. You can also chat directly on WhatsApp:
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-brandText-primary">
                  Your Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. S. Bhanu"
                  className="w-full px-4 py-2.5 rounded-2xl bg-canvas/80 border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800 font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brandText-primary">
                  Phone Number (WhatsApp) <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-2.5 rounded-2xl bg-canvas/80 border border-brandBorder text-xs font-mono focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brandText-primary">
                  Message / Question <span className="text-rose-600">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about a specific product, custom colors, bangle sizes, or order status..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-canvas/80 border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800 leading-relaxed font-sans"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
                >
                  <Send className="w-3.5 h-3.5 text-gold-400" />
                  <span>Submit Inquiry</span>
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-6 rounded-full glass-interactive border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-50 transition"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </RevealSection>
      </div>
    </div>
  );
}
