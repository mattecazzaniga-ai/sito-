"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "li";
};

/**
 * Scroll-triggered fade/slide-up wrapper used across sections so entrance
 * motion stays consistent. When the user prefers reduced motion, mounts
 * directly in the "show" state so nothing animates and content is visible
 * immediately.
 */
export function Reveal({ children, className, variants = fadeUp, delay = 0, as = "div" }: RevealProps) {
  const MotionTag = as === "li" ? motion.li : motion.div;
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <MotionTag className={className} initial={false} animate="show" variants={variants}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
