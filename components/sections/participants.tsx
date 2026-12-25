import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/ui/marquee";
import { participants, type Participant } from "@/content/site";
import { cn } from "@/lib/utils";

export function Participants() {
  return (
    <section id="aziende" className="bg-white py-12 sm:py-16">
      <div className="container-page flex flex-col gap-6">
        <Reveal>
          <p className="text-center font-display text-base font-bold uppercase tracking-wide text-ink sm:text-lg">
            Le aziende che hanno già scelto di scendere in campo
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <Marquee className="py-2" durationSeconds={32}>
            {participants
              .filter((participant) => participant.logo)
              .map((participant) => (
                <div key={`marquee-${participant.name}`} className="flex shrink-0 items-center">
                  <ParticipantMark participant={participant} />
                </div>
              ))}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}

function ParticipantMark({ participant }: { participant: Participant }) {
  if (participant.logo) {
    return (
      <span className={cn("relative h-11 w-[88px] sm:h-16 sm:w-32", participant.large && "h-14 w-28 sm:h-24 sm:w-48")}>
        <Image
          src={participant.logo}
          alt={participant.name}
          fill
          sizes={participant.large ? "(min-width: 640px) 192px, 112px" : "(min-width: 640px) 128px, 88px"}
          className="object-contain"
        />
      </span>
    );
  }

  const initial = participant.name.trim().charAt(0).toUpperCase() || "?";
  return (
    <span
      className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink font-display text-lg font-bold text-white"
      role="img"
      aria-label={participant.name}
    >
      {initial}
    </span>
  );
}
