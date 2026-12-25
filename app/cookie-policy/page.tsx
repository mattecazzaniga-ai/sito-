import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { contact, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Informativa sui cookie di ${siteConfig.name}.`,
  alternates: { canonical: "/cookie-policy" },
  robots: { index: false, follow: true },
};

export default function CookiePolicyPage() {
  return (
    <>
      <Navbar forceSolid />
      <main className="flex-1 bg-white pt-36 pb-24">
        <div className="container-page">
        <div className="max-w-prose">
          <h1 className="font-display text-4xl font-bold uppercase text-ink sm:text-5xl">Cookie Policy</h1>
          <p className="mt-4 text-sm text-neutral-500">
            Questa pagina riflette esattamente i cookie e i servizi di terze parti in uso su questo sito a oggi:
            aggiornarla se in futuro vengono aggiunti strumenti di analisi, remarketing o altri cookie non tecnici.
          </p>

          <div className="mt-10 flex flex-col gap-8 text-neutral-700">
            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Cosa sono i cookie</h2>
              <p className="mt-2 leading-relaxed">
                I cookie sono piccoli file di testo che i siti visitati inviano al browser dell&rsquo;utente,
                dove vengono memorizzati per essere ritrasmessi agli stessi siti alla visita successiva.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Cookie utilizzati da questo sito</h2>
              <p className="mt-2 leading-relaxed">
                Questo sito <strong>non installa alcun cookie</strong>: non utilizza cookie tecnici, di analytics,
                di profilazione né di terze parti, e non salva alcun dato nel browser tramite localStorage o
                sessionStorage. I moduli di iscrizione e contatto inviano i dati inseriti direttamente al server
                nel momento dell&rsquo;invio, senza impostare cookie. Per questo motivo il sito non mostra alcun
                banner di consenso: non c&rsquo;è nulla, al momento, per cui chiedere un consenso ai sensi delle
                Linee guida cookie del Garante per la protezione dei dati personali.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Se in futuro verranno aggiunti cookie</h2>
              <p className="mt-2 leading-relaxed">
                Se in futuro il sito dovesse adottare strumenti di analisi del traffico, pixel di remarketing o
                altri cookie non strettamente necessari al funzionamento tecnico del sito, questa pagina verrà
                aggiornata con l&rsquo;elenco dettagliato di ciascun cookie (finalità, durata e fornitore) e verrà
                introdotto un banner che permetterà di accettarli o rifiutarli prima che vengano installati.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Gestione delle preferenze</h2>
              <p className="mt-2 leading-relaxed">
                È comunque possibile gestire le preferenze sui cookie direttamente dalle impostazioni del proprio
                browser. Per domande scrivere a{" "}
                <a href={`mailto:${contact.email}`} className="text-green underline underline-offset-2">
                  {contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
