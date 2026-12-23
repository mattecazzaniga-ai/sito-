"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { contact } from "@/content/site";

export function WhatsAppButton() {
  const pathname = usePathname();
  const digits = contact.phone.replace(/\D/g, "");
  const message = encodeURIComponent("Ciao! Vorrei avere informazioni su Aziende in Campo.");

  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hideNearForm, setHideNearForm] = useState(false);

  useEffect(() => {
    const formSection = document.getElementById("iscrizione");
    if (!formSection) return;
    const observer = new IntersectionObserver(([entry]) => setHideNearForm(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    observer.observe(formSection);
    return () => observer.disconnect();
  }, []);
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

  if (pathname?.startsWith("/jack")) return null;

  return (
    <motion.a
      ref={ref}
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
      animate={{ scale: hideNearForm ? 0 : 1, opacity: hideNearForm ? 0 : 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 260, damping: 18, delay: hideNearForm ? 0 : 0.8 }
      }
      whileTap={{ scale: 0.88 }}
      aria-hidden={hideNearForm}
      style={{
        pointerEvents: hideNearForm ? "none" : "auto",
        ...(prefersReducedMotion
          ? {}
          : { rotateX, rotateY, transformPerspective: 400, transformStyle: "preserve-3d" }),
      }}
      className="fixed bottom-6 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5)] transition-shadow duration-200 ease-out hover:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.55)] sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
    >
      <span
        style={prefersReducedMotion ? undefined : { transform: "translateZ(22px)" }}
        className="relative block h-full w-full overflow-hidden rounded-full"
      >
        <Image src="/images/icons/whatsapp.png" alt="" fill sizes="(min-width: 640px) 56px, 48px" className="object-cover" />
      </span>
    </motion.a>
  );
}
