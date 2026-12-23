"use client";

import type { ElementType, ReactNode } from "react";
import { motion, type Transition } from "framer-motion";

const EASE: Transition["ease"] = [0.25, 0.1, 0.25, 1];

const MOTION_TAGS = {
  div: motion.div,
  nav: motion.nav,
  section: motion.section,
  span: motion.span,
  p: motion.p,
} as const;

type FadeInProps = {
  children: ReactNode;
  as?: keyof typeof MOTION_TAGS;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
};

export function FadeIn({
  children,
  as = "div",
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  ...rest
}: FadeInProps & Record<string, unknown>) {
  const MotionComponent = MOTION_TAGS[as] as ElementType;

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay, duration, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionComponent>
  );
}
