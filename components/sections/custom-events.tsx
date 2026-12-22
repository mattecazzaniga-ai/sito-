import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { customEvents } from "@/content/site";

export function CustomEvents() {
  return (
    <section id="eventi-aziendali" className="section-y bg-ink">
      <div className="container-page grid gap-12 overflow-hidden rounded-[2.5rem] bg-anthracite-2 lg:grid-cols-2 lg:gap-0">
        <div className="relative min-h-[260px] lg:min-h-0">
          <Image
            src={customEvents.photo.src}
            alt={customEvents.photo.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-anthracite-2 via-anthracite-2/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-anthracite-2" />
        </div>

        <div className="flex flex-col justify-center gap-6 p-8 sm:p-12 lg:p-16">
          <Reveal>
            <span className="font-body text-sm font-semibold text-green-light">{customEvents.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-balance font-display text-3xl font-semibold uppercase leading-[0.95] text-white sm:text-4xl lg:text-5xl">
              {customEvents.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg text-balance leading-relaxed text-white/70">
              {customEvents.description}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex flex-wrap items-center gap-6">
              <Button href="/contatti?tipo=evento" size="lg" className="w-fit">
                Organizza il tuo evento
              </Button>
              <Link
                href="/eventi-aziendali"
                className="font-display text-sm font-semibold uppercase tracking-wide text-white/80 transition-colors hover:text-white"
              >
                Scopri tutte le formule →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
