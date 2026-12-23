"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { eventInfo } from "@/content/site";
import { DUR, EASE_OUT, staggerContainer } from "@/lib/motion";

const heroCity = eventInfo.location.split(",").pop()?.trim() ?? eventInfo.location;

const headlineLine = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE_OUT } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE_OUT } },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", prefersReducedMotion ? "0%" : "18%"]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-dvh items-end overflow-hidden bg-ink pt-32 pb-16 sm:pt-40"
    >
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="relative h-[120%] w-full"
          style={{ y: parallaxY }}
          initial={{ scale: prefersReducedMotion ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 5, ease: EASE_OUT }}
        >
          <Image
            src="/images/hero-calcio-a-5.jpg"
            alt="Giocatori di calcio a 5 di Aziende in Campo si danno il cinque a fine partita"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[2%_30%] sm:object-[22%_32%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink from-0% via-ink/55 via-45% to-transparent to-100%" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 from-0% via-ink/55 via-50% to-ink/30 to-100%" />
      </div>

      <motion.div
        className="container-page relative flex flex-col gap-8"
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
        variants={staggerContainer(0.12, 0.1)}
      >
        <div>
          <motion.div
            variants={item}
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green" aria-hidden="true" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white sm:text-sm">
              {eventInfo.dateLabel} · {heroCity}
            </span>
          </motion.div>
          <motion.h1
            variants={staggerContainer(0.15)}
            className="max-w-2xl text-balance font-display text-4xl font-bold uppercase leading-[1] tracking-tight text-white [text-shadow:0_4px_24px_rgb(0_0_0_/_45%)] sm:text-6xl lg:text-7xl"
          >
            <motion.span variants={headlineLine} className="block">
              Molto più di un torneo.
            </motion.span>
            <motion.span variants={headlineLine} className="block text-green-light">
              La tua azienda diventa una squadra.
            </motion.span>
          </motion.h1>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            variants={item}
            className="max-w-lg text-pretty font-body text-base font-normal leading-relaxed text-white/90 [text-shadow:0_2px_12px_rgb(0_0_0_/_55%)] sm:text-lg"
          >
            Il torneo di calcio a 5 dove le aziende scendono in campo, i
            colleghi diventano una squadra e lo sport crea legami che
            vanno oltre il lavoro.
          </motion.p>

          <motion.div variants={item} className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-3">
              <Magnetic className="inline-flex">
                <Button href="/#iscrizione" size="lg">
                  Porta la tua azienda in campo
                </Button>
              </Magnetic>
              <Magnetic className="inline-flex">
                <Button href="/#perche-partecipare" size="lg" variant="outline-light">
                  Scopri il progetto
                </Button>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
