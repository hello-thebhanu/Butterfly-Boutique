"use client";

import React, { ReactNode } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  variant?: "up" | "scale" | "fade" | "blur";
}

const itemVariantsMap: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 24, filter: "blur(2px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.93, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  },
};

export default function RevealItem({
  children,
  className = "",
  variant = "up",
}: RevealItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const selectedVariant = itemVariantsMap[variant] || itemVariantsMap.up;

  return (
    <motion.div variants={selectedVariant} className={className}>
      {children}
    </motion.div>
  );
}
