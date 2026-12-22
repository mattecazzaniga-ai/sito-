"use client";

import { type MouseEvent, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { contact } from "@/content/site";

export function WhatsAppButton() {
  const digits = contact.phone.replace(/\D/g, "");
  const message = encodeURIComponent("Ciao! Vorrei avere informazioni su Aziende in Campo.");

  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springX = useSpring(px, { stiffness: 300, damping: 20 });
  const springY = useSpring(py, { stiffness: 300, damping: 20 });
  const rotateX = useTransform(springY, [0, 1], [20, -20]);
  const rotateY = useTransform(springX, [0, 1], [-20, 20]);

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.a
      ref={ref}
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.8 }}
      whileTap={{ scale: 0.88 }}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 400, transformStyle: "preserve-3d" }
      }
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5)] transition-shadow duration-200 ease-out hover:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.55)] sm:bottom-7 sm:right-7"
    >
      <span
        style={prefersReducedMotion ? undefined : { transform: "translateZ(22px)" }}
        className="relative block h-full w-full overflow-hidden rounded-full"
      >
        <Image src="/images/icons/whatsapp.png" alt="" fill sizes="56px" className="object-cover" />
      </span>
    </motion.a>
  );
}
