import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HallOfFame } from "@/components/sections/hall-of-fame";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { eventInfo, hallOfFame, hallOfFameCta, siteConfig } from "@/content/site";

const title = "Albo d'oro";
const description =
  "Scopri tutte le squadre vincitrici, i risultati delle finali e i premi individuali delle edizioni di Aziende in Campo a Oristano.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/albo-doro" },
  openGraph: {
    title: `${siteConfig.name} — ${title}`,
    description,
    url: "/albo-doro",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: { title: `${siteConfig.name} — ${title}`, description },
};

export default function AlboDoroPage() {
  // Solo le edizioni con isoDate confermato: SportsEvent richiede startDate,
  // le altre voci dell'Albo d'oro restano fuori dai dati strutturati.
  // endDate: ogni edizione si è svolta in una sola giornata, quindi coincide
  // con startDate. performer: le due finaliste, le uniche squadre di cui
  // l'esito di quell'edizione è verificato (non l'elenco completo iscritti).
  const pastEditionsJsonLd = hallOfFame
    .filter((entry) => entry.verified && entry.isoDate)
    .map((entry) => ({
      "@context": "https://schema.org",
      "@type": "SportsEvent",
      name: `${siteConfig.name} — Edizione ${entry.year}`,
      startDate: entry.isoDate,
      endDate: entry.isoDate,
      sport: "Calcio a 5",
      location: {
        "@type": "Place",
        name: "MC Sport Oristano",
        address: { "@type": "PostalAddress", addressLocality: "Oristano", addressCountry: "IT" },
      },
      ...(entry.photo ? { image: [`${siteConfig.url}${entry.photo}`] } : {}),
      ...(siteConfig.organizer
        ? { organizer: { "@type": "Organization", name: siteConfig.organizer } }
        : {}),
      performer: [
        { "@type": "SportsTeam", name: entry.winner },
        ...(entry.opponent ? [{ "@type": "SportsTeam", name: entry.opponent }] : []),
      ],
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      description: entry.note,
    }));

  return (
    <>
      {pastEditionsJsonLd.map((jsonLd) => (
        <script
          key={jsonLd.startDate}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ))}
      <Navbar forceSolid />
      <main className="flex-1 bg-ink pt-32 sm:pt-40">
        <div className="container-page pb-14 sm:pb-20">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-green-light">
            Aziende in Campo · Hall of Fame
          </span>
          <h1 className="mt-3 max-w-3xl text-balance font-display text-4xl font-bold uppercase leading-[0.95] text-white sm:text-5xl lg:text-6xl">
            I nomi che hanno fatto la storia.
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Ogni edizione ha i suoi protagonisti. Squadre che hanno conquistato il campo,
            giocatori che si sono distinti e momenti che meritano di essere ricordati.
            Questa è la nostra storia sportiva.
          </p>
        </div>

        <HallOfFame />

        <section className="bg-ink py-20 sm:py-28">
          <div className="container-page flex flex-col items-center gap-6 text-center">
            <Reveal>
              <h2 className="max-w-2xl text-balance font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
                {hallOfFameCta.title}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-xl text-white/70">{hallOfFameCta.description}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="font-display text-lg font-semibold uppercase tracking-wide text-green-light">
                Chi sarà il prossimo campione?
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="font-display text-sm font-medium uppercase tracking-wide text-white/60">
                {eventInfo.dateLabel}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Button href="/#iscrizione" size="lg">
                Porta la tua azienda in campo
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
