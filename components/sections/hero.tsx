"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Calendar, Volleyball, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, eventInfo } from "@/content/site";
import { DUR, EASE_OUT, staggerContainer } from "@/lib/motion";

const headlineLine = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE_OUT } },
};

const metaItems = [
  { icon: Volleyball, label: eventInfo.sport },
  { icon: Calendar, label: eventInfo.dateLabel },
  { icon: MapPin, label: eventInfo.location },
];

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
            alt="Giocatori di calcio a 5 di Aziende in Campo si stringono la mano a fine partita"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[32%_22%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink from-0% via-ink/55 via-40% to-transparent to-80%" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 from-0% via-transparent via-60% to-transparent" />
      </div>

      <motion.div
        className="container-page relative flex flex-col gap-10"
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
        variants={staggerContainer(0.12, 0.1)}
      >
        <div>
          <motion.p
            variants={item}
            className="mb-4 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-white/85"
          >
            <span aria-hidden="true">📅</span>
            {eventInfo.dateLabel} · Posti limitati
          </motion.p>
          <motion.h1
            variants={staggerContainer(0.15)}
            className="font-display text-[16vw] font-bold uppercase leading-[0.85] tracking-tight text-white sm:text-[9rem] lg:text-[10rem]"
          >
            <motion.span variants={headlineLine} className="block">
              Aziende
            </motion.span>
            <motion.span variants={headlineLine} className="block text-green">
              In Campo
            </motion.span>
          </motion.h1>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            variants={item}
            className="max-w-xl text-balance text-lg font-medium text-white/80 sm:text-xl"
          >
            C&rsquo;è un modo diverso per conoscersi, condividere emozioni e
            rafforzare i rapporti tra colleghi: una giornata di sport,
            divertimento e competizione in cui le aziende del territorio si
            incontrano, si sfidano e vivono qualcosa di nuovo.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <Button href="/#iscrizione" size="lg">
              Iscrivi la tua azienda
            </Button>
            <Button
              href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="outline-light"
            >
              Scrivici su WhatsApp
            </Button>
          </motion.div>
        </div>

        <motion.dl
          variants={item}
          className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-3"
        >
          {metaItems.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0 text-green" strokeWidth={2} aria-hidden="true" />
              <dd className="font-display text-sm font-medium uppercase tracking-wide text-white/85 sm:text-base">
                {label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
