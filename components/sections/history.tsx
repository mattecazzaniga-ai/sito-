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

  return (
    <div
      ref={containerRef}
      className="sticky h-[70vh] max-h-[560px]"
      style={{ top: `calc(6rem + ${index * 20}px)` }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top" }}
        className="flex h-full flex-col gap-6 overflow-hidden rounded-[32px] border border-neutral-200 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] sm:flex-row sm:items-center sm:gap-10 sm:p-10"
      >
        <div className={entry.photo ? "flex flex-col gap-4 sm:w-1/2" : "flex flex-col gap-4"}>
          {entry.isNext ? (
            <span className="w-fit rounded-full bg-green/10 px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-green">
              Prossima edizione
            </span>
          ) : null}
          <span className="font-display text-5xl font-bold tabular-nums text-ink sm:text-6xl">
            {entry.year}
          </span>
          <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-ink">
            {entry.title}
          </h3>
          <p className="max-w-sm text-base leading-relaxed text-neutral-600">
            {entry.isNext
              ? `${eventInfo.dateLabel}. La terza edizione: nuove aziende, nuove squadre e un altro capitolo tutto da scrivere.`
              : entry.description}
          </p>
          {entry.isNext ? (
            <Button href="/#iscrizione" size="md" className="mt-1 w-fit">
              Porta la tua azienda in campo
            </Button>
          ) : null}
        </div>

        {entry.photo ? (
          <div className="relative hidden aspect-[4/3] flex-1 overflow-hidden rounded-2xl bg-neutral-100 sm:block">
            <Image
              src={entry.photo}
              alt={`Momento dell'edizione ${entry.year} di Aziende in Campo`}
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
