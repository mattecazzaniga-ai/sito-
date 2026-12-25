"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const ZOOM_MS = 4500;
const LOGO_DELAY_MS = 450;
const TEXT_DELAY_MS = 650;
const TEXT_STAGGER_MS = 40;
const TEXT_SETTLE_MS = 400;
const HOLD_MS = 1300;

const BRAND_SEGMENTS = [{ text: "Aziende" }, { text: "In", green: true }, { text: "Campo" }];
const BRAND_LETTERS = BRAND_SEGMENTS.flatMap((segment, segmentIndex) =>
  segment.text.split("").map((char, charIndex) => ({
    char,
    green: segment.green ?? false,
    key: `${segmentIndex}-${charIndex}`,
  }))
);
const DISPLAY_MS = TEXT_DELAY_MS + BRAND_LETTERS.length * TEXT_STAGGER_MS + TEXT_SETTLE_MS + HOLD_MS;

type LoaderState = "checking" | "visible" | "hidden";

/**
 * Opening splash: a real celebration photo fills the screen with a slow
 * Ken Burns zoom, then the logo and wordmark fade in over it before the
 * site opens.
 */
export function Loader() {
  const [state, setState] = useState<LoaderState>("checking");
  const pathname = usePathname();
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (pathname?.startsWith("/jack")) {
      const timer = setTimeout(() => setState("hidden"), 0);
      return () => clearTimeout(timer);
    }
    const showTimer = setTimeout(() => setState("visible"), 0);
    const hideTimer = setTimeout(() => setState("hidden"), DISPLAY_MS);
    const timers = timersRef.current;
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      timers.forEach(clearTimeout);
    };
    // Runs once per full page load, by design: the splash should always
    // play on entry rather than only the first time per session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {state === "visible" ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] overflow-hidden bg-ink"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: ZOOM_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/images/loader-celebrazione-diesa-mcdonalds.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink from-0% via-ink/50 via-40% to-ink/35 to-100%" />

          <div className="relative flex h-full flex-col items-center justify-center gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: LOGO_DELAY_MS / 1000, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-16 w-16 sm:h-20 sm:w-20"
            >
              <Image src="/images/logo-mark-white.png" alt="" fill sizes="80px" className="object-contain" priority />
            </motion.div>

            <div className="flex h-8 items-center justify-center sm:h-11">
              <div className="flex font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                {BRAND_LETTERS.map((letter, index) => (
                  <motion.span
                    key={letter.key}
                    initial={{ opacity: 0, y: 14, scale: 0.6 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: (TEXT_DELAY_MS + index * TEXT_STAGGER_MS) / 1000,
                      type: "spring",
                      stiffness: 320,
                      damping: 14,
                    }}
                    className={letter.green ? "text-green-light" : undefined}
                  >
                    {letter.char}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
