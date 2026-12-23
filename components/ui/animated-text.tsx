"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

type AnimatedTextProps = {
  text: string;
  className?: string;
};

/**
 * Scroll-driven character reveal: each character brightens as the paragraph
 * crosses the viewport. Falls back to plain static text under reduced motion.
 */
export function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.4"] });
  const characters = Array.from(text);

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {characters.map((char, index) => (
          <Character key={index} char={char} index={index} total={characters.length} progress={scrollYProgress} />
        ))}
      </span>
    </p>
  );
}

function Character({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.25, 1]);
  const display = char === " " ? "\u00A0" : char;

  return (
    <span className="relative inline-block">
      <span className="invisible">{display}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {display}
      </motion.span>
    </span>
  );
}
