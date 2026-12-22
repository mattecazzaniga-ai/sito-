import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { closingCta, contact } from "@/content/site";

export function ClosingCta() {
  return (
    <section className="border-b border-white/10 bg-ink py-20 sm:py-28">
      <div className="container-page flex flex-col items-center gap-8 text-center">
        <Reveal>
          <h2 className="max-w-3xl text-balance font-display text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
            {closingCta.title}
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="max-w-xl text-balance text-lg text-white/75">{closingCta.description}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/#iscrizione" size="lg">
              Iscrivi la tua azienda
            </Button>
            <Button
              href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="outline-light"
            >
              Scrivici su WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
