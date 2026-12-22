import Image from "next/image";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { mediaKitUrl, sponsorNumbers, sponsorTiers, sponsors } from "@/content/site";

const sponsorStats = [
  { value: sponsorNumbers.attendees, label: sponsorNumbers.attendeesLabel },
  { value: sponsorNumbers.postViews, label: sponsorNumbers.postViewsLabel },
  { value: sponsorNumbers.companies, label: sponsorNumbers.companiesLabel },
].filter((stat): stat is { value: string; label: string } => Boolean(stat.value && stat.label));

export function Sponsors() {
  return (
    <section id="sponsor" className="section-y bg-ink">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="Partnership"
          title="Le grandi iniziative crescono insieme a chi sceglie di sostenerle."
          description="Aziende in Campo è un'occasione per incontrare il tessuto imprenditoriale del territorio e associare il proprio marchio a una giornata di sport, partecipazione e condivisione. Diventare partner non significa solo un logo su un banner: significa essere parte di un progetto che mette in relazione aziende, lavoratori e comunità."
          tone="light"
          align="center"
        />

        <Reveal>
          <dl
            className={cn(
              "mx-auto grid max-w-3xl grid-cols-1 gap-x-6 gap-y-8 text-center",
              sponsorStats.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
            )}
          >
            {sponsorStats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-4xl font-bold text-white sm:text-5xl">{stat.value}</dd>
                <dt className="mt-2 text-sm text-white/60">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {sponsorTiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.06}>
              <TiltCard
                className={cn(
                  "flex h-full flex-col gap-5 rounded-3xl border p-7 transition-all duration-300 ease-out hover:-translate-y-1.5",
                  tier.highlighted
                    ? "border-green bg-green/10 hover:border-green"
                    : "border-white/15 bg-white/5 hover:border-green/40"
                )}
              >
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white">
                  {tier.name}
                </h3>
                {tier.price ? (
                  <p className="font-display text-lg font-bold text-green">{tier.price}</p>
                ) : null}
                {tier.tagline ? (
                  <p className="text-sm leading-relaxed text-white/75">{tier.tagline}</p>
                ) : null}
                {tier.benefits.length > 0 ? (
                  <ul className="flex flex-col gap-2.5">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm text-white/75">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden="true" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-white/60">
                    Vantaggi su misura per la tua azienda: parliamone insieme.
                  </p>
                )}
              </TiltCard>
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
