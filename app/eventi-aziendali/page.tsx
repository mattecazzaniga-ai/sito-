import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { customEvents, customEventFormats, siteConfig } from "@/content/site";

const title = "Eventi aziendali";
const description =
  "Tornei aziendali, giornate di team building ed esperienze personalizzate per dipendenti, clienti e partner: Aziende in Campo progetta l'evento su misura per la tua azienda.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/eventi-aziendali" },
  openGraph: {
    title: `${siteConfig.name} — ${title}`,
    description,
    url: "/eventi-aziendali",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: { title: `${siteConfig.name} — ${title}`, description },
};

export default function EventiAziendaliPage() {
  return (
    <>
      <Navbar forceSolid />
      <main className="flex-1 bg-ink pt-32 sm:pt-40">
        <div className="container-page grid gap-10 pb-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-24">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-green-light">
              {customEvents.eyebrow}
            </span>
            <h1 className="mt-3 text-balance font-display text-4xl font-bold uppercase leading-[0.95] text-white sm:text-5xl lg:text-6xl">
              Creiamo esperienze per le aziende.
            </h1>
            <p className="mt-4 max-w-xl text-white/70">{customEvents.description}</p>
            <div className="mt-8">
              <Button href="/contatti?tipo=evento" size="lg">
                Organizza il tuo evento
              </Button>
            </div>
          </div>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Image
                src={customEvents.photo.src}
                alt={customEvents.photo.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <section className="border-t border-white/10 py-16 sm:py-24">
          <div className="container-page">
            <Reveal>
              <h2 className="max-w-2xl text-balance font-display text-2xl font-bold uppercase leading-tight text-white sm:text-3xl">
                Tre modi per portare la tua azienda in campo.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {customEventFormats.map((format, index) => (
                <Reveal key={format.title} delay={index * 0.06}>
                  <div className="flex h-full flex-col gap-3 rounded-3xl border border-white/10 bg-anthracite-2 p-7">
                    <span className="font-display text-sm font-bold text-green-light">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                      {format.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/70">{format.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-20 sm:py-28">
          <div className="container-page flex flex-col items-center gap-6 text-center">
            <Reveal>
              <h2 className="max-w-2xl text-balance font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
                Raccontaci cosa ti serve, pensiamo noi al format.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-xl text-white/70">
                Scrivici tramite il modulo di contatto: ci confrontiamo con te sugli obiettivi, il numero di
                partecipanti e le esigenze della tua azienda, per costruire l&rsquo;evento più adatto.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <Button href="/contatti?tipo=evento" size="lg">
                Organizza il tuo evento
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
