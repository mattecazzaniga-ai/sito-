"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "aic-loader-shown";
const DISPLAY_MS = 1300;

type LoaderState = "checking" | "visible" | "hidden";

export function Loader() {
  const [state, setState] = useState<LoaderState>("checking");
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    const skip = pathname?.startsWith("/jack") || sessionStorage.getItem(STORAGE_KEY);
    if (skip) {
      const timer = setTimeout(() => setState("hidden"), 0);
      return () => clearTimeout(timer);
    }
    const showTimer = setTimeout(() => setState("visible"), 0);
    const hideTimer = setTimeout(() => {
      setState("hidden");
      sessionStorage.setItem(STORAGE_KEY, "1");
    }, DISPLAY_MS);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {state === "visible" ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
        >
          <div style={{ perspective: 900 }}>
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotateY: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative aspect-[3876/1727] w-48 sm:w-64"
            >
              <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                <Image
                  src="/images/logo-aziende-in-campo.png"
                  alt="Aziende in Campo"
                  fill
                  sizes="256px"
                  className="object-contain"
                  priority
                />
              </div>
              <div
                className="absolute inset-0"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <Image
                  src="/images/logo-aziende-in-campo.png"
                  alt=""
                  fill
                  sizes="256px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
