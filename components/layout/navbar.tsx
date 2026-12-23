"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { navLinks, type NavLink } from "@/content/site";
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
          "mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full border border-neutral-200/80 bg-white/90 px-5 py-2.5 backdrop-blur-md transition-all duration-500 ease-out sm:mx-4 lg:mx-auto",
          isSolid
            ? "shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)]"
            : "shadow-[0_6px_20px_-16px_rgba(0,0,0,0.14)]"
        )}
      >
        <Link href="/#home" className="flex items-center gap-2">
          <Image
            src="/images/logo-mark-color.png"
            alt=""
            width={515}
            height={261}
            className="h-7 w-auto sm:h-8"
            priority
          />
          <span className="font-display text-base font-bold uppercase tracking-tight text-ink sm:text-lg">
            Aziende<span className="text-green">In</span>Campo
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navigazione principale">
          {navLinks.map((link) => (
            <DesktopNavItem key={link.label} link={link} />
          ))}
        </nav>

        <div className="hidden xl:block">
          <Button href="/#iscrizione" size="md">
            Iscrivi la tua azienda
          </Button>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full text-ink xl:hidden"
          aria-label="Apri il menu"
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-hidden={isMobileOpen}
          tabIndex={isMobileOpen ? -1 : 0}
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen ? <MobileMenu onClose={() => setIsMobileOpen(false)} /> : null}
      </AnimatePresence>
    </header>
  );
}

function DesktopNavItem({ link }: { link: NavLink }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!link.children) {
    return (
      <Link
        href={link.href}
        className="font-display text-sm font-medium uppercase tracking-wide text-ink/70 transition-colors hover:text-ink"
      >
        {link.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        className="flex items-center gap-1 font-display text-sm font-medium uppercase tracking-wide text-ink/70 transition-colors hover:text-ink"
      >
        {link.label}
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="absolute left-0 top-full mt-3 min-w-[200px] rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.2)] backdrop-blur-md"
          >
            {link.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="block rounded-lg px-4 py-2.5 font-display text-sm font-medium uppercase tracking-wide text-ink/70 transition-colors hover:bg-neutral-100 hover:text-ink"
              >
                {child.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink pt-28 pb-10 xl:hidden"
    >
      <div className="fixed inset-x-0 top-0 z-10">
        <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full bg-white px-5 py-2.5 shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)] sm:mx-4">
          <div className="flex items-center gap-2">
            <Image
              src="/images/logo-mark-color.png"
              alt=""
              width={515}
              height={261}
              className="h-7 w-auto sm:h-8"
            />
            <span className="font-display text-base font-bold uppercase tracking-tight text-ink sm:text-lg">
              Aziende<span className="text-green">In</span>Campo
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi il menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <nav className="container-page flex flex-1 flex-col justify-center gap-1" aria-label="Navigazione mobile">
        {navLinks.map((link, index) => (
          <MobileNavItem key={link.label} link={link} index={index} onClose={onClose} />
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

function MobileNavItem({
  link,
  index,
  onClose,
}: {
  link: NavLink;
  index: number;
  onClose: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (!link.children) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.35, ease: EASE_OUT }}
      >
        <Link
          href={link.href}
          onClick={onClose}
          className="block py-2 font-display text-3xl font-bold uppercase leading-tight text-white/85 transition-colors hover:text-green sm:text-4xl"
        >
          {link.label}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: EASE_OUT }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 py-2 font-display text-3xl font-bold uppercase leading-tight text-white/85 transition-colors hover:text-green sm:text-4xl"
      >
        {link.label}
        <ChevronDown
          className={cn("h-6 w-6 shrink-0 transition-transform duration-200", isOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1 py-2 pl-4">
              {link.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={onClose}
                  className="block py-1.5 font-display text-xl font-semibold uppercase text-white/65 transition-colors hover:text-green"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
