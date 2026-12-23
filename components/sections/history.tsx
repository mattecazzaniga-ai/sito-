"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { eventInfo, history } from "@/content/site";

type HistoryEntry = (typeof history)[number];

export function History() {
  return (
    <section className="section-y bg-neutral-100">
      <div className="container-page">
        <SectionHeading
          eyebrow="Le edizioni"
          title="Anno per anno."
          description="Il percorso di Aziende in Campo, edizione dopo edizione."
        />

        <div className="mt-16 flex flex-col gap-6">
          {history.map((entry, index) => (
            <HistoryCard key={entry.year} entry={entry} index={index} total={history.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HistoryCard({ entry, index, total }: { entry: HistoryEntry; index: number; total: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "start start"] });
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const photo = entry.photo;
  const photo2 = entry.photo2;

  return (
    <div
      ref={containerRef}
      className="sticky h-[420px] sm:h-[480px]"
      style={{ top: `calc(6rem + ${index * 20}px)` }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top" }}
        className="relative flex h-full flex-col justify-end overflow-hidden rounded-[32px] p-8 sm:p-12"
      >
        {photo ? (
          <>
            <Image
              src={photo}
              alt={`Momento dell'edizione ${entry.year} di Aziende in Campo`}
              fill
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink from-10% via-ink/55 via-50% to-ink/10" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ink to-[#15203f]" />
        )}

        {photo2 ? (
          <div className="absolute right-8 top-8 hidden h-24 w-24 -rotate-6 overflow-hidden rounded-full border-4 border-white/80 shadow-[0_16px_32px_-12px_rgba(0,0,0,0.6)] sm:block sm:right-12 sm:top-12 sm:h-32 sm:w-32">
            <Image
              src={photo2}
              alt={`Un momento premiazione dell'edizione ${entry.year} di Aziende in Campo`}
              fill
              sizes="128px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="relative flex flex-col gap-3">
          {entry.isNext ? (
            <span className="w-fit rounded-full bg-green px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-white">
              Prossima edizione
            </span>
          ) : null}
          <span className="font-display text-6xl font-bold tabular-nums text-white sm:text-7xl">
            {entry.year}
          </span>
          <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
            {entry.title}
          </h3>
          <p className="max-w-md text-base leading-relaxed text-white/80">
            {entry.isNext
              ? `${eventInfo.dateLabel}. La terza edizione: nuove aziende, nuove squadre e un altro capitolo tutto da scrivere.`
              : entry.description}
          </p>
          {entry.isNext ? (
            <>
              <p className="max-w-md text-sm leading-relaxed text-white/60">
                Fino al {eventInfo.priorityDeadline} le aziende delle edizioni passate hanno la precedenza
                sull&rsquo;iscrizione.
              </p>
              <Button href="/#iscrizione" size="md" className="mt-2 w-fit">
                Porta la tua azienda in campo
              </Button>
            </>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
