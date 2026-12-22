"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Medal, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { hallOfFame, individualAwards, individualAwardsHeading, type HallOfFameEntry } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

function useHallOfFameStats() {
  return useMemo(() => {
    const verified = hallOfFame.filter((entry) => entry.verified);
    const champions = new Set(verified.map((entry) => entry.winner)).size;
    const finals = verified.filter((entry) => entry.score).length;
    const goals = verified.reduce(
      (acc, entry) => {
        if (!entry.score) return acc;
        const [winnerGoals, loserGoals] = entry.score.split("-").map(Number);
        if (Number.isNaN(winnerGoals) || Number.isNaN(loserGoals)) return acc;
        return { winner: acc.winner + winnerGoals, loser: acc.loser + loserGoals };
      },
      { winner: 0, loser: 0 }
    );

    return {
      editions: verified.length,
      champions,
      finals,
      goals: finals > 0 ? `${goals.winner}-${goals.loser}` : null,
    };
  }, []);
}

export function HallOfFame() {
  const [openYear, setOpenYear] = useState<string | null>(hallOfFame[hallOfFame.length - 1]?.year ?? null);
  const stats = useHallOfFameStats();

  const statItems: { value: number | string; label: string }[] = [
    { value: stats.editions, label: "Edizioni disputate" },
    { value: stats.champions, label: "Aziende campioni" },
    { value: stats.finals, label: "Finali disputate" },
    ...(stats.goals ? [{ value: stats.goals, label: "Gol segnati dalle vincitrici in finale" }] : []),
  ].filter((item) => Boolean(item.value));

  return (
    <section className="bg-white pb-20 pt-4 sm:pb-32">
      <div className="container-page flex flex-col gap-16 sm:gap-20">
        <div className="flex flex-col gap-16 sm:gap-24">
          {hallOfFame.map((entry, index) => (
            <Reveal key={entry.year} delay={index * 0.06}>
              <HallOfFameCard
                entry={entry}
                isOpen={openYear === entry.year}
                onToggle={() =>
                  setOpenYear((current) => (current === entry.year ? null : entry.year))
                }
                awards={individualAwards.filter((award) => award.year === entry.year)}
              />
            </Reveal>
          ))}
        </div>

        {statItems.length > 0 ? (
          <Reveal>
            <div className="rounded-3xl bg-neutral-100 p-8 sm:p-12">
              <h2 className="text-center font-display text-xl font-bold uppercase tracking-wide text-ink sm:text-2xl">
                I numeri della nostra storia.
              </h2>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 text-center sm:grid-cols-4">
                {statItems.map((item) => (
                  <div key={item.label}>
                    <dd className="font-display text-4xl font-bold text-ink sm:text-5xl">
                      {typeof item.value === "number" ? <AnimatedCounter value={item.value} /> : item.value}
                    </dd>
                    <dt className="mt-2 text-sm leading-snug text-neutral-600">{item.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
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

function HallOfFameCard({
  entry,
  isOpen,
  onToggle,
  awards,
}: {
  entry: HallOfFameEntry;
  isOpen: boolean;
  onToggle: () => void;
  awards: { year: string; award: string; name: string; photo?: string }[];
}) {
  const panelId = useId();

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
      {entry.verified && entry.photo ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={entry.photo}
            alt={`Squadra vincitrice ${entry.winner} — edizione ${entry.year} di Aziende in Campo`}
            fill
            sizes="(min-width: 640px) 70vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-6 p-8 sm:p-10">
        {entry.verified ? (
          <div className="flex flex-col gap-2">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Campione {entry.year}
            </p>
            <p className="flex items-center gap-2.5 font-display text-xl font-semibold uppercase tracking-wide text-ink sm:text-2xl">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-white">
                <Trophy className="h-4 w-4" aria-hidden="true" />
              </span>
              {entry.winner}
            </p>
          </div>
        ) : (
          <p className="font-display text-base font-medium uppercase tracking-wide text-neutral-400">
            Risultato da inserire
          </p>
        )}

        {entry.verified && entry.score ? (
          <ScoreBoard winner={entry.winner} opponent={entry.opponent} score={entry.score} />
        ) : null}

        <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">{entry.note}</p>

        {awards.length > 0 ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
            className="flex w-fit items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:text-green"
          >
            {isOpen ? "Nascondi i premi individuali" : "Scopri i premi individuali"}
            <ChevronDown
              className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")}
              aria-hidden="true"
            />
          </button>
        ) : null}
      </div>

      <AnimatePresence initial={false}>
        {isOpen && awards.length > 0 ? (
          <motion.div
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden border-t border-neutral-200"
          >
            <div className="px-8 pt-6">
              <p className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                {individualAwardsHeading.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                {individualAwardsHeading.description}
              </p>
            </div>
            <motion.div
              className="grid gap-4 p-8 sm:grid-cols-2"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
            >
              {awards.map((award) => (
                <motion.div
                  key={award.award}
                  className="flex flex-col gap-3"
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } } }}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
                    {award.photo ? (
                      <Image
                        src={award.photo}
                        alt={`${award.name} — ${award.award} edizione ${award.year}`}
                        fill
                        sizes="(min-width: 640px) 25vw, 50vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <PlaceholderVisual
                        icon={Medal}
                        label="Foto in arrivo"
                        tone="paper"
                        className="h-full w-full"
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-widest text-neutral-500">
                      {award.award}
                    </p>
                    <p className="font-display text-base font-semibold text-ink">{award.name}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
