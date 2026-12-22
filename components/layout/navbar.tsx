"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

export function Navbar({ forceSolid = false }: { forceSolid?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const isSolid = forceSolid || isScrolled;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ease-out",
          isSolid
            ? "mt-3 rounded-full border border-white/10 bg-ink/80 px-5 py-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md sm:mx-4 lg:mx-auto"
            : "px-5 py-6 sm:px-8"
        )}
      >
        <Link href="/#home" className="flex items-center gap-2.5">
          <Image
            src="/images/logo-mark-white.png"
            alt=""
            width={515}
            height={261}
            className="h-7 w-auto sm:h-8"
            priority
          />
          <span className="font-display text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
            Aziende<span className="text-green">In</span>Campo
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigazione principale">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-sm font-medium uppercase tracking-wide text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/#iscrizione" size="md">
            Iscrivi la tua azienda
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          aria-label="Apri il menu"
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-hidden={isMobileOpen}
          tabIndex={isMobileOpen ? -1 : 0}
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-28 pb-10 lg:hidden"
          >
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Chiudi il menu"
              className="absolute right-5 top-6 flex h-10 w-10 items-center justify-center rounded-full text-white sm:right-8"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
            <nav className="container-page flex flex-1 flex-col justify-center gap-2" aria-label="Navigazione mobile">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.35, ease: EASE_OUT }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block py-2 font-display text-4xl font-bold uppercase leading-tight text-white/85 transition-colors hover:text-green"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-page">
              <Button
                href="/#iscrizione"
                size="lg"
                className="w-full"
                onClick={() => setIsMobileOpen(false)}
              >
                Iscrivi la tua azienda
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
