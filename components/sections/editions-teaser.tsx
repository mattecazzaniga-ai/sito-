import Image from "next/image";
import { Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/tilt-card";
import { hallOfFame } from "@/content/site";

export function EditionsTeaser() {
  const verifiedEditions = hallOfFame.filter((entry) => entry.verified);

  if (verifiedEditions.length === 0) return null;

  return (
    <section id="edizioni" className="section-y bg-neutral-100">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow="Edizioni"
          title="Ogni edizione lascia il segno."
          description="Anno dopo anno, nuove squadre scendono in campo per scrivere il proprio nome nell'Albo d'oro."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {verifiedEditions.map((entry, index) => (
            <Reveal key={entry.year} delay={index * 0.08}>
              <TiltCard className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.04)]">
                {entry.photo ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={entry.photo}
                      alt={`Squadra vincitrice ${entry.winner} — edizione ${entry.year}`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
                    <span className="absolute left-5 top-4 flex items-center gap-1.5 rounded-full bg-green px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-white">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      Campione
                    </span>
                    <span className="absolute bottom-4 left-5 font-display text-2xl font-bold text-white">
                      {entry.year}
                    </span>
                  </div>
                ) : null}
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
                    {entry.winner}
                  </h3>
                  {entry.opponent && entry.score ? (
                    <p className="text-sm font-medium text-neutral-500">
                      {entry.score} in finale su {entry.opponent}
                    </p>
                  ) : null}
                  <p className="text-sm leading-relaxed text-neutral-600">{entry.note}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Button href="/albo-doro" variant="secondary" size="md" className="w-fit">
            Guarda l&rsquo;Albo d&rsquo;oro completo →
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
