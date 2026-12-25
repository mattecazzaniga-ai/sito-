"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Medal, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { hallOfFame, individualAwards, individualAwardsHeading, type HallOfFameEntry } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ORDINALS = ["Prima", "Seconda", "Terza", "Quarta", "Quinta", "Sesta", "Settima", "Ottava", "Nona", "Decima"];

function ordinalEdition(index: number) {
  return ORDINALS[index] ?? `${index + 1}ª`;
}

function ScoreBoard({ winner, opponent, score }: { winner: string; opponent?: string; score: string }) {
  const chars = score.split("");

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-neutral-100 px-5 py-6 sm:px-8">
      <p className="min-w-0 flex-1 truncate text-left font-display text-sm font-semibold uppercase tracking-wide text-ink sm:text-base">
        {winner}
      </p>
      <div className="flex shrink-0 items-center gap-1">
        {chars.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            initial={{ opacity: 0, y: -16, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1, ease: EASE_OUT }}
            className={cn(
              "font-display text-3xl font-bold tabular-nums text-ink sm:text-4xl",
              char === "-" && "text-neutral-300"
            )}
          >
            {char}
          </motion.span>
        ))}
      </div>
      {opponent ? (
        <p className="min-w-0 flex-1 truncate text-right font-display text-sm font-medium uppercase tracking-wide text-neutral-500 sm:text-base">
          {opponent}
        </p>
      ) : null}
    </div>
  );
}

export function HallOfFame() {
  const [openYear, setOpenYear] = useState<string | null>(hallOfFame[hallOfFame.length - 1]?.year ?? null);

  return (
    <section className="bg-white pb-20 pt-4 sm:pb-32">
      <div className="container-page flex flex-col gap-10 sm:gap-16">
        {hallOfFame.map((entry, index) => (
          <Reveal key={entry.year} delay={index * 0.06}>
            <div className={index > 0 ? "border-t border-neutral-200 pt-10 sm:pt-16" : undefined}>
              <HallOfFameCard
                entry={entry}
                index={hallOfFame.indexOf(entry)}
                isOpen={openYear === entry.year}
                onToggle={() =>
                  setOpenYear((current) => (current === entry.year ? null : entry.year))
                }
                awards={individualAwards.filter((award) => award.year === entry.year)}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HallOfFameCard({
  entry,
  index,
  isOpen,
  onToggle,
  awards,
}: {
  entry: HallOfFameEntry;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  awards: { year: string; award: string; name: string; photo?: string }[];
}) {
  const panelId = useId();

  return (
    <div className="flex flex-col gap-6">
      {entry.verified ? (
        <div className="flex flex-col gap-3">
          <p className="font-display text-6xl font-bold leading-none text-neutral-200 sm:text-8xl">
            {entry.year}
          </p>
          <p className="flex items-center gap-2.5 font-display text-xl font-semibold uppercase tracking-wide text-ink sm:text-2xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-white">
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </span>
            {entry.winner}
          </p>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">
            Campione {entry.year}
          </p>
        </div>
      ) : (
        <p className="font-display text-base font-medium uppercase tracking-wide text-neutral-600">
          Risultato da inserire
        </p>
      )}

      {entry.verified && entry.photo ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <Image
            src={entry.photo}
            alt={`Squadra vincitrice ${entry.winner} — edizione ${entry.year} di Aziende in Campo`}
            fill
            sizes="(min-width: 640px) 70vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      {entry.verified ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-fit items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:text-green"
        >
          {isOpen ? "Nascondi i dettagli" : "Scopri i dettagli"}
          <ChevronDown
            className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      ) : null}

      <AnimatePresence initial={false}>
        {isOpen && entry.verified ? (
          <motion.div
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-6 border-t border-neutral-200 pt-6">
              {entry.date ? (
                <p className="font-display text-xs font-medium uppercase tracking-wide text-neutral-600">
                  {ordinalEdition(index)} edizione · {entry.date}
                </p>
              ) : null}

              {entry.score ? (
                <ScoreBoard winner={entry.winner} opponent={entry.opponent} score={entry.score} />
              ) : null}

              {awards.length > 0 ? (
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                      I protagonisti del {entry.year}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                      {individualAwardsHeading.description}
                    </p>
                  </div>
                  <motion.div
                    className="grid gap-4 sm:grid-cols-2"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
                  >
                    {awards.map((award) => (
                      <motion.div
                        key={award.award}
                        className="flex items-center gap-4"
                        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } } }}
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                          {award.photo ? (
                            <Image
                              src={award.photo}
                              alt={`${award.name} — ${award.award} edizione ${award.year}`}
                              fill
                              sizes="56px"
                              className="object-cover object-top"
                            />
                          ) : (
                            <PlaceholderVisual
                              icon={Medal}
                              label=""
                              tone="paper"
                              className="h-full w-full"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-display text-xs font-semibold uppercase tracking-widest text-neutral-500">
                            {award.award}
                          </p>
                          <p className="font-display text-sm font-semibold text-ink">{award.name}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
