import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StoryNarrative } from "@/components/sections/story-narrative";
import { History } from "@/components/sections/history";
import { Press } from "@/components/sections/press";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/content/site";

const title = "Storia";
const description = `La storia di ${siteConfig.name}, il torneo di calcio a 5 tra aziende del territorio di Oristano.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/storia" },
  openGraph: {
    title: `${siteConfig.name} — ${title}`,
    description,
    url: "/storia",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: { title: `${siteConfig.name} — ${title}`, description },
};

export default function StoriaPage() {
  return (
    <>
      <Navbar forceSolid />
      <main className="flex-1 bg-white pt-32 sm:pt-40">
        <StoryNarrative />
        <History />
        <Press />
        <section className="section-y bg-neutral-100">
          <div className="container-page flex flex-col items-center gap-6 text-center">
            <Reveal>
              <h2 className="font-display text-2xl font-bold uppercase text-ink sm:text-3xl">
                Scrivi anche tu la prossima pagina.
              </h2>
            </Reveal>
            <Reveal delay={0.04}>
              <p className="max-w-xl text-balance text-base leading-relaxed text-neutral-600 sm:text-lg">
                Ogni storia cresce grazie a chi decide di farne parte. Aziende in Campo è nato da
                un&rsquo;idea, ha ritrovato una tradizione e continua a crescere grazie alle
                aziende, alle persone e ai partner che scelgono di crederci.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Button href="/#iscrizione" size="lg">
                Iscrivi la tua azienda
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
