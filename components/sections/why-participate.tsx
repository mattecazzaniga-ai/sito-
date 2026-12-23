import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { whyParticipate } from "@/content/site";

export function WhyParticipate() {
  return (
    <section id="perche-partecipare" className="section-y bg-ink">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow={whyParticipate.eyebrow}
          title={whyParticipate.title}
          description={whyParticipate.description}
          tone="light"
        />

        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {whyParticipate.benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.06}>
              <div className="flex gap-5 border-t border-white/15 pt-6">
                <span className="font-display text-2xl font-bold text-white/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-green-light">
                    {benefit.pillar}
                  </span>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">{benefit.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
