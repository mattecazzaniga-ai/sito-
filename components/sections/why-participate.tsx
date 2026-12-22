import Link from "next/link";
import { ArrowRight, Award, Camera, Coffee, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TiltCard } from "@/components/ui/tilt-card";
import { whyParticipate } from "@/content/site";

const icons: Record<string, LucideIcon> = {
  award: Award,
  camera: Camera,
  coffee: Coffee,
  sparkles: Sparkles,
};

export function WhyParticipate() {
  return (
    <section id="perche-partecipare" className="section-y bg-white">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow={whyParticipate.eyebrow}
          title={whyParticipate.title}
          description={whyParticipate.description}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyParticipate.benefits.map((benefit, index) => {
            const Icon = icons[benefit.icon];
            return (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <TiltCard className="group flex h-full flex-col gap-4 rounded-3xl border border-neutral-200 p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-green/30">
                  <span
                    style={{ transform: "translateZ(24px)" }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-green/10 text-green transition-colors duration-300 group-hover:bg-green group-hover:text-white"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{benefit.description}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <Link
            href="/storia"
            className="inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:text-green"
          >
            Come è nato tutto
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            La nostra storia
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
