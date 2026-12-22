"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Medal, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { hallOfFame, individualAwards, individualAwardsHeading } from "@/content/site";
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
  const verified = hallOfFame.filter((entry) => entry.verified);
  const latest = verified[verified.length - 1];
  const previous = verified.slice(0, -1).reverse();

  if (!latest) return null;

  const latestIndex = hallOfFame.indexOf(latest);
  const latestAwards = individualAwards.filter((award) => award.year === latest.year);

  return (
    <section className="bg-white pb-20 pt-4 sm:pb-32">
      <div className="container-page flex flex-col gap-20 sm:gap-28">
        <Reveal>
          <div className="flex flex-col gap-8">
            {latest.photo ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl">
                <Image
                  src={latest.photo}
                  alt={`Squadra vincitrice ${latest.winner} — edizione ${latest.year} di Aziende in Campo`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="flex flex-col gap-6">
              <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-6">
                <div className="flex flex-col gap-2">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-green">
                    Campione {latest.year}
                  </p>
                  <p className="flex items-center gap-3 font-display text-3xl font-bold uppercase leading-none text-ink sm:text-5xl">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green text-white sm:h-14 sm:w-14">
                      <Trophy className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </span>
                    {latest.winner}
                  </p>
                  {latest.date ? (
                    <p className="font-display text-sm font-medium uppercase tracking-wide text-neutral-500">
                      {ordinalEdition(latestIndex)} edizione · {latest.date}
                    </p>
                  ) : null}
                </div>
                <span className="hidden shrink-0 font-display text-6xl font-bold text-neutral-200 sm:block lg:text-8xl">
                  {String(latestIndex + 1).padStart(2, "0")}
                </span>
              </div>

              {latest.score ? (
                <div>
                  <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                    Finale
                  </p>
                  <ScoreBoard winner={latest.winner} opponent={latest.opponent} score={latest.score} />
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>

        {latestAwards.length > 0 ? (
          <Reveal delay={0.06}>
            <div className="flex flex-col gap-6 border-t border-neutral-200 pt-10">
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                  I protagonisti del {latest.year}
                </p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-neutral-600">
                  {individualAwardsHeading.description}
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {latestAwards.map((award) => (
                  <div key={award.award} className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                      {award.photo ? (
                        <Image
                          src={award.photo}
                          alt={`${award.name} — ${award.award} edizione ${award.year}`}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <PlaceholderVisual icon={Medal} label="" tone="paper" className="h-full w-full" />
                      )}
                    </div>
                    <div>
                      <p className="font-display text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        {award.award}
                      </p>
                      <p className="font-display text-base font-semibold text-ink">{award.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}

        {previous.length > 0 ? (
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6 border-t border-neutral-200 pt-10">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Edizioni precedenti
              </p>
              <ul className="flex flex-col gap-5">
                {previous.map((entry) => (
                  <li
                    key={entry.year}
                    className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-bold tabular-nums text-neutral-300 sm:text-3xl">
                        {entry.year}
                      </span>
                      <span className="flex items-center gap-2 font-display text-base font-semibold uppercase tracking-wide text-ink sm:text-lg">
                        <Trophy className="h-4 w-4 text-green" aria-hidden="true" />
                        {entry.winner}
                      </span>
                    </div>
                    {entry.score ? (
                      <p className="font-display text-sm font-medium uppercase tracking-wide text-neutral-500">
                        Finale {entry.score}
                        {entry.opponent ? ` contro ${entry.opponent}` : ""}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
