"use client";

import React, { ReactNode } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

interface RevealStaggerProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
  threshold?: number;
  once?: boolean;
}

const containerVariants: (staggerDelay: number, delayChildren: number) => Variants = (
  staggerDelay,
  delayChildren
) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: delayChildren,
    },
  },
});

export default function RevealStagger({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.05,
  className = "",
  threshold = 0.1,
  once = true,
}: RevealStaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={containerVariants(staggerDelay, delayChildren)}
      className={className}
    >
      {children}
    </motion.div>
  );
}
