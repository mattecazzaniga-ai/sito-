import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/ui/marquee";
import { participants, type Participant } from "@/content/site";

export function Participants() {
  return (
    <section id="aziende" className="bg-white py-12 sm:py-16">
      <div className="container-page flex flex-col gap-6">
        <Reveal>
          <p className="text-center font-display text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Hanno già giocato con noi
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <Marquee className="py-2" durationSeconds={32}>
            {participants.map((participant) => (
              <div key={`marquee-${participant.name}`} className="flex shrink-0 items-center gap-3 px-4">
                <ParticipantMark participant={participant} />
                <span className="font-display text-base font-medium uppercase tracking-wide text-neutral-700">
                  {participant.name}
                </span>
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
      <span className="relative h-14 w-28" aria-hidden="true">
        <Image src={participant.logo} alt="" fill sizes="112px" className="object-contain" />
      </span>
    );
  }

  const initial = participant.name.trim().charAt(0).toUpperCase() || "?";
  return (
    <span
      className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink font-display text-lg font-bold text-white"
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}
