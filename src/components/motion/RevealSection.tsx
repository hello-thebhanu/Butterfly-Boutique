"use client";

import React, { ReactNode } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

export type RevealVariant =
  | "revealFade"
  | "revealUp"
  | "revealDown"
  | "revealLeft"
  | "revealRight"
  | "revealScale"
  | "revealBlur"
  | "revealMask"
  | "revealImage"
  | "revealText"
  | "revealLine"
  | "revealParallax";

interface RevealSectionProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  once?: boolean;
  style?: React.CSSProperties;
}

const revealVariantsMap: Record<RevealVariant, Variants> = {
  revealFade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  revealUp: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  revealDown: {
    hidden: { opacity: 0, y: -28 },
    visible: { opacity: 1, y: 0 },
  },
  revealLeft: {
    hidden: { opacity: 0, x: -36, filter: "blur(4px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
  revealRight: {
    hidden: { opacity: 0, x: 36, filter: "blur(4px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
  revealScale: {
    hidden: { opacity: 0, scale: 0.94, filter: "blur(3px)" },
    visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
  },
  revealBlur: {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
  revealMask: {
    hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)", y: 16 },
    visible: { opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0 },
  },
  revealImage: {
    hidden: { opacity: 0, scale: 1.06, filter: "blur(6px)" },
    visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
  },
  revealText: {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0 },
  },
  revealLine: {
    hidden: { scaleX: 0, originX: 0, opacity: 0 },
    visible: { scaleX: 1, originX: 0, opacity: 1 },
  },
  revealParallax: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
};

export default function RevealSection({
  children,
  variant = "revealUp",
  delay = 0,
  duration = 0.65,
  className = "",
  threshold = 0.15,
  once = true,
  style,
}: RevealSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const selectedVariants = revealVariantsMap[variant] || revealVariantsMap.revealUp;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={selectedVariants}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Buttery smooth custom luxury cubic bezier
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
