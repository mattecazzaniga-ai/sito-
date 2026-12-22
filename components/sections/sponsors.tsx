"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { mediaKitUrl, sponsorTiers, sponsors, type SponsorTierPlan } from "@/content/site";

export function Sponsors() {
  return (
    <section id="sponsor" className="section-y bg-ink">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="Partner"
          title="Entra a far parte di Aziende in Campo."
          description="Aziende in Campo è un'occasione per incontrare il tessuto imprenditoriale del territorio e associare il proprio marchio a una giornata di sport, partecipazione e condivisione. Diventare partner non significa solo un logo su un banner: significa essere parte di un progetto che mette in relazione aziende, lavoratori e comunità."
          tone="light"
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-3">
          {sponsorTiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.06}>
              <SponsorTierCard tier={tier} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/contatti?tipo=partnership#partner" size="lg">
              Diventa partner
            </Button>
            {mediaKitUrl ? (
              <Button href={mediaKitUrl} size="lg" variant="outline-light" target="_blank" rel="noopener noreferrer">
                Scarica il media kit
              </Button>
            ) : null}
          </div>
        </Reveal>

        {sponsors.length > 0 ? (
          <Reveal delay={0.12}>
            <div className="flex flex-wrap items-center justify-center gap-8 border-t border-white/10 pt-10">
              {sponsors.map((sponsor) =>
                sponsor.logo ? (
                  <span key={sponsor.name} className="relative h-10 w-28 opacity-80">
                    <Image src={sponsor.logo} alt={sponsor.name} fill sizes="112px" className="object-contain" />
                  </span>
                ) : (
                  <span key={sponsor.name} className="font-display text-sm font-medium uppercase tracking-wide text-white/70">
                    {sponsor.name}
                  </span>
                )
              )}
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

const TIER_ACCENT: Record<string, { border: string; bg: string; text: string }> = {
  "Partner Bronzo": {
    border: "border-[#CD7F32]/40 hover:border-[#CD7F32]",
    bg: "bg-[#CD7F32]/10",
    text: "text-[#E3996B]",
  },
  "Partner Argento": {
    border: "border-[#C0C7CE]/40 hover:border-[#C0C7CE]",
    bg: "bg-[#C0C7CE]/10",
    text: "text-[#C0C7CE]",
  },
  "Partner Oro": {
    border: "border-[#D4AF37]/50 hover:border-[#D4AF37]",
    bg: "bg-[#D4AF37]/10",
    text: "text-[#D4AF37]",
  },
};

const DEFAULT_ACCENT = { border: "border-white/15 hover:border-green/40", bg: "bg-white/5", text: "text-green" };

function SponsorTierCard({ tier }: { tier: SponsorTierPlan }) {
  const [isOpen, setIsOpen] = useState(false);
  const accent = TIER_ACCENT[tier.name] ?? DEFAULT_ACCENT;

  return (
    <TiltCard
      className={cn(
        "flex h-full flex-col gap-5 rounded-3xl border p-7 transition-all duration-300 ease-out hover:-translate-y-1.5",
        accent.border,
        accent.bg
      )}
    >
      <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white">{tier.name}</h3>
      {tier.price ? <p className={cn("font-display text-lg font-bold", accent.text)}>{tier.price}</p> : null}
      {tier.tagline ? <p className="text-sm leading-relaxed text-white/75">{tier.tagline}</p> : null}

      {tier.benefits.length > 0 ? (
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-expanded={isOpen}
            className={cn(
              "flex items-center gap-2 text-left font-display text-sm font-semibold uppercase tracking-wide transition-colors hover:text-white",
              accent.text
            )}
          >
            {isOpen ? "Nascondi i vantaggi" : "Scopri tutti i vantaggi"}
            <ChevronDown
              className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence initial={false}>
            {isOpen ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <ul className="flex flex-col gap-2.5 pb-1">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-white/75">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", accent.text)} aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ) : (
        <p className="text-sm leading-relaxed text-white/60">
          Vantaggi su misura per la tua azienda: parliamone insieme.
        </p>
      )}
    </TiltCard>
  );
}
