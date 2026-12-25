"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { howItWorksSteps } from "@/content/site";

export function HowItWorks() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.5"],
  });

  return (
    <section id="come-funziona" className="section-y bg-neutral-100">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          title="Una giornata. Tante squadre. Un'unica esperienza."
          description="Si comincia con la formazione delle squadre e si finisce con le premiazioni. Nel mezzo, una giornata intera da vivere insieme."
        />

        <div className="relative h-1 overflow-hidden rounded-full bg-neutral-300">
          <motion.div
            className="h-full origin-left bg-green"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        <ol
          ref={containerRef}
          className="grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-5"
        >
          {howItWorksSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 0.06}
              className="flex flex-col gap-3 border-t-2 border-ink/10 pt-5"
            >
              <span className="font-display text-3xl font-bold text-green sm:text-4xl" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="font-display text-xl font-semibold uppercase leading-tight text-ink sm:text-2xl">
                {step.title}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
