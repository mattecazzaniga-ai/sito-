"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { eventInfo, history } from "@/content/site";

export function History() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.5"],
  });

  return (
    <section className="section-y bg-neutral-100">
      <div className="container-page">
        <SectionHeading
          eyebrow="Le edizioni"
          title="Anno per anno."
          description="Il percorso di Aziende in Campo, edizione dopo edizione."
        />

        <ol
          ref={containerRef}
          className="relative mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6"
        >
          <div
            className="absolute left-4 top-4 hidden h-[2px] w-[calc(100%-2rem)] bg-neutral-300 sm:block"
            aria-hidden="true"
          />
          <motion.div
            className="absolute left-4 top-4 hidden h-[2px] origin-left bg-green sm:block"
            style={{ scaleX: scrollYProgress, width: "calc(100% - 2rem)" }}
            aria-hidden="true"
          />

          {history.map((entry, index) => (
            <Reveal
              as="li"
              key={entry.year}
              delay={index * 0.06}
              className={cn(
                "relative flex flex-col gap-3",
                entry.isNext && "rounded-3xl border border-green/30 bg-white p-5 sm:-m-1"
              )}
            >
              <span
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-green bg-neutral-100"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-green" />
              </span>
              {entry.isNext ? (
                <span className="w-fit rounded-full bg-green/10 px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-green">
                  Prossima edizione
                </span>
              ) : entry.photo ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={entry.photo}
                    alt={`Momento dell'edizione ${entry.year} di Aziende in Campo`}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <span className="font-display text-3xl font-bold tabular-nums text-ink sm:text-4xl">
                {entry.year}
              </span>
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
                {entry.title}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
                {entry.isNext
                  ? `${eventInfo.dateLabel}. Il prossimo capitolo non è ancora stato scritto: potrebbe esserci anche la tua azienda.`
                  : entry.description}
              </p>
              {entry.isNext ? (
                <Button href="/#iscrizione" size="md" className="mt-1 w-fit">
                  Porta la tua azienda in campo
                </Button>
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
