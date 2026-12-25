"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const BRAND_SEGMENTS = [{ text: "Aziende" }, { text: "In", green: true }, { text: "Campo" }];
const BRAND_LETTERS = BRAND_SEGMENTS.flatMap((segment, segmentIndex) =>
  segment.text.split("").map((char, charIndex) => ({
    char,
    green: segment.green ?? false,
    key: `${segmentIndex}-${charIndex}`,
  }))
);

const LOGO_IN_S = 0.9;
const TEXT_DELAY_MS = 750;
const TEXT_STAGGER_MS = 40;
const TEXT_SETTLE_MS = 450;
const HOLD_MS = 900;
const DISPLAY_MS = TEXT_DELAY_MS + BRAND_LETTERS.length * TEXT_STAGGER_MS + TEXT_SETTLE_MS + HOLD_MS;

type LoaderState = "checking" | "visible" | "hidden";

/**
 * Opening splash: the logo mark materializes with a soft colored glow on a
 * dark backdrop, then the wordmark cascades in letter by letter underneath.
 */
export function Loader() {
  const [state, setState] = useState<LoaderState>("checking");
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith("/jack")) {
      const timer = setTimeout(() => setState("hidden"), 0);
      return () => clearTimeout(timer);
    }
    const showTimer = setTimeout(() => setState("visible"), 0);
    const hideTimer = setTimeout(() => setState("hidden"), DISPLAY_MS);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--color-navy) 0%, var(--color-navy-dark) 55%, #080b16 100%)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: LOGO_IN_S, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-36 w-36 sm:h-52 sm:w-52"
          >
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                filter:
                  "drop-shadow(0 0 14px rgba(34,168,85,0.85)) drop-shadow(0 0 32px rgba(255,255,255,0.55)) drop-shadow(0 0 60px rgba(34,168,85,0.5)) drop-shadow(0 14px 18px rgba(0,0,0,0.55)) drop-shadow(0 -3px 6px rgba(255,255,255,0.25))",
              }}
            >
              <Image
                src="/images/logo-mark-color.png"
                alt=""
                fill
                sizes="208px"
                className="object-contain"
                priority
              />
            </motion.div>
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
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
