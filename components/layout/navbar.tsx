"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { navDropdown, navLinks } from "@/content/site";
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
            ? "mt-3 rounded-full border border-white/10 bg-ink/80 px-6 py-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md sm:mx-4 lg:mx-auto"
            : "px-6 py-7 sm:px-10"
        )}
      >
        <Link href="/#home" className="flex items-center gap-2.5">
          <Image
            src="/images/logo-mark-white.png"
            alt=""
            width={515}
            height={261}
            className="h-8 w-auto sm:h-9"
            priority
          />
          <span className="font-display text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
            Aziende<span className="text-green">In</span>Campo
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigazione principale">
          <Link
            href={navLinks[0].href}
            className="font-display text-sm font-medium uppercase tracking-wide text-white/80 transition-colors hover:text-white"
          >
            {navLinks[0].label}
          </Link>

          <TournamentDropdown />

          {navLinks.slice(1).map((link) => (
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
        {isMobileOpen ? <MobileMenu onClose={() => setIsMobileOpen(false)} /> : null}
      </AnimatePresence>
    </header>
  );
}

function TournamentDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openNow() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsOpen(true);
  }

  function closeWithDelay() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsOpen(false), 150);
  }

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeWithDelay}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="flex items-center gap-1.5 font-display text-sm font-medium uppercase tracking-wide text-white/80 transition-colors hover:text-white"
      >
        {navDropdown.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="absolute left-1/2 top-full z-10 mt-3 w-56 -translate-x-1/2 rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            {navDropdown.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-4 py-2.5 font-display text-sm font-medium uppercase tracking-wide text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [isTournamentOpen, setIsTournamentOpen] = useState(false);

  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink pt-28 pb-10 lg:hidden"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Chiudi il menu"
        className="absolute right-5 top-6 flex h-10 w-10 items-center justify-center rounded-full text-white sm:right-8"
      >
        <X className="h-6 w-6" aria-hidden="true" />
      </button>
      <nav className="container-page flex flex-1 flex-col justify-center gap-2" aria-label="Navigazione mobile">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0, duration: 0.35, ease: EASE_OUT }}>
          <Link
            href={navLinks[0].href}
            onClick={onClose}
            className="block py-2 font-display text-4xl font-bold uppercase leading-tight text-white/85 transition-colors hover:text-green"
          >
            {navLinks[0].label}
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.35, ease: EASE_OUT }}>
          <button
            type="button"
            onClick={() => setIsTournamentOpen((current) => !current)}
            aria-expanded={isTournamentOpen}
            aria-controls="mobile-tournament-submenu"
            className="flex w-full items-center justify-between gap-2 py-2 font-display text-4xl font-bold uppercase leading-tight text-white/85 transition-colors hover:text-green"
          >
            {navDropdown.label}
            <ChevronDown
              className={cn("h-6 w-6 shrink-0 transition-transform duration-200", isTournamentOpen && "rotate-180")}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence initial={false}>
            {isTournamentOpen ? (
              <motion.div
                id="mobile-tournament-submenu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-1 py-2 pl-4">
                  {navDropdown.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="py-1.5 font-display text-xl font-medium uppercase text-white/70 transition-colors hover:text-green"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>

        {navLinks.slice(1).map((link, index) => (
          <motion.div
            key={link.href}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (index + 2) * 0.05, duration: 0.35, ease: EASE_OUT }}
          >
            <Link
              href={link.href}
              onClick={onClose}
              className="block py-2 font-display text-4xl font-bold uppercase leading-tight text-white/85 transition-colors hover:text-green"
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
      </nav>
      <div className="container-page">
        <Button href="/#iscrizione" size="lg" className="w-full" onClick={onClose}>
          Iscrivi la tua azienda
        </Button>
      </div>
    </motion.div>
  );
}
