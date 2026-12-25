import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { contact, legalEntity, organizerIndividual, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Informativa sulla privacy di ${siteConfig.name}, ai sensi del Regolamento UE 2016/679 (GDPR).`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  const titolareName = legalEntity.ragioneSociale ?? siteConfig.organizer;
  const hasIndividualTitolare = Boolean(organizerIndividual.name && organizerIndividual.comune);

  return (
    <>
      <Navbar forceSolid />
      <main className="flex-1 bg-white pt-36 pb-24">
        <div className="container-page">
        <div className="max-w-prose">
          <h1 className="font-display text-4xl font-bold uppercase text-ink sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-neutral-500">
            Informativa resa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (&laquo;GDPR&raquo;) a
            chi compila i moduli di iscrizione o contatto presenti su questo sito.
          </p>

          <div className="mt-10 flex flex-col gap-8 text-neutral-700">
            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Titolare del trattamento</h2>
              {titolareName ? (
                <p className="mt-2 leading-relaxed">
                  Il titolare del trattamento è {titolareName}
                  {legalEntity.sedeLegale ? `, con sede in ${legalEntity.sedeLegale}` : ""}
                  {legalEntity.piva ? ` (P.IVA ${legalEntity.piva})` : ""}, contattabile all&rsquo;indirizzo{" "}
                  <a href={`mailto:${contact.email}`} className="text-green underline underline-offset-2">
                    {contact.email}
                  </a>
                  .
                </p>
              ) : hasIndividualTitolare ? (
                <p className="mt-2 leading-relaxed">
                  In attesa della costituzione di una società dedicata, l&rsquo;evento è organizzato da persone
                  fisiche. Titolare del trattamento è {organizerIndividual.name}, {organizerIndividual.comune}, in
                  qualità di organizzatore dell&rsquo;evento, contattabile all&rsquo;indirizzo{" "}
                  <a href={`mailto:${contact.notificationRecipient}`} className="text-green underline underline-offset-2">
                    {contact.notificationRecipient}
                  </a>
                  .
                </p>
              ) : (
                <p className="mt-2 leading-relaxed">
                  L&rsquo;evento è organizzato privatamente, in attesa dell&rsquo;apertura di una società dedicata.
                  Per qualsiasi richiesta relativa al trattamento dei dati, scrivi a{" "}
                  <a href={`mailto:${contact.email}`} className="text-green underline underline-offset-2">
                    {contact.email}
                  </a>
                  .
                </p>
              )}
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Dati raccolti</h2>
              <p className="mt-2 leading-relaxed">
                Attraverso il modulo di iscrizione e il modulo contatti raccogliamo: nome dell&rsquo;azienda, nome
                del referente, email, telefono, numero di squadre, eventuali informazioni fornite volontariamente
                nel campo note o messaggio, il tipo di richiesta (informazioni generali o partnership) e la data e
                ora in cui hai prestato il consenso a questa informativa. Non raccogliamo altri dati personali e il
                sito non installa cookie di profilazione (vedi la{" "}
                <a href="/cookie-policy" className="text-green underline underline-offset-2">
                  Cookie Policy
                </a>
                ).
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Finalità e base giuridica</h2>
              <p className="mt-2 leading-relaxed">
                I dati raccolti tramite il modulo di iscrizione vengono trattati per gestire la tua richiesta di
                iscrizione all&rsquo;evento e le comunicazioni ad essa relative: la base giuridica è l&rsquo;esecuzione
                di misure precontrattuali adottate su tua richiesta (art. 6.1.b GDPR). I dati raccolti tramite il
                modulo contatti vengono trattati per rispondere alla tua richiesta di informazioni o di partnership,
                sulla base del legittimo interesse del titolare a dare seguito alle richieste ricevute (art. 6.1.f
                GDPR). In nessun caso i dati vengono utilizzati per finalità di marketing senza un consenso
                specifico e separato.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Tempi di conservazione</h2>
              <p className="mt-2 leading-relaxed">
                I dati sono conservati per il tempo necessario a gestire la tua iscrizione o la tua richiesta e,
                successivamente, per il periodo previsto dagli obblighi di legge applicabili (ad esempio fiscali o
                contabili, se viene emessa fattura). Puoi chiedere la cancellazione anticipata dei tuoi dati in
                qualsiasi momento, salvo che debbano essere conservati per adempiere a un obbligo di legge.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Destinatari dei dati</h2>
              <p className="mt-2 leading-relaxed">
                I dati sono trattati dal personale del titolare autorizzato al trattamento e possono essere
                conosciuti dai fornitori tecnici che erogano il sito e i servizi collegati, nominati responsabili
                del trattamento ove previsto: il fornitore di hosting (Vercel Inc.) e, quando configurato, il
                fornitore usato per l&rsquo;invio delle email di notifica (Resend). I dati non vengono venduti né
                comunicati a terzi per finalità commerciali.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Diritti dell&rsquo;interessato</h2>
              <p className="mt-2 leading-relaxed">
                In qualsiasi momento puoi esercitare, scrivendo a{" "}
                <a href={`mailto:${contact.email}`} className="text-green underline underline-offset-2">
                  {contact.email}
                </a>
                , i diritti previsti dagli articoli 15-22 del GDPR: accesso, rettifica, cancellazione, limitazione
                del trattamento, portabilità dei dati e opposizione. Hai inoltre diritto di proporre reclamo
                all&rsquo;Autorità Garante per la protezione dei dati personali (www.garanteprivacy.it) qualora
                ritenga che il trattamento violi la normativa vigente.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-ink">Conferimento dei dati</h2>
              <p className="mt-2 leading-relaxed">
                Il conferimento dei dati contrassegnati come obbligatori nei moduli è necessario per gestire la tua
                iscrizione o la tua richiesta: in loro assenza non potremo darvi seguito. Il conferimento di
                eventuali dati facoltativi (es. il campo note) è invece libero.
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
