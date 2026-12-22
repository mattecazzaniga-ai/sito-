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
          eyebrow="Il percorso"
          title="Una giornata. Tante squadre. Un'unica esperienza."
          description="Si comincia con la formazione delle squadre e si finisce con le premiazioni. Nel mezzo, una giornata intera da vivere insieme."
        />

        <ol
          ref={containerRef}
          className="relative grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-5"
        >
          <div
            className="absolute left-4 top-4 hidden h-[2px] w-[calc(100%-2rem)] bg-neutral-300 lg:block"
            aria-hidden="true"
          />
          <motion.div
            className="absolute left-4 top-4 hidden h-[2px] origin-left bg-green lg:block"
            style={{ scaleX: scrollYProgress, width: "calc(100% - 2rem)" }}
            aria-hidden="true"
          />

          {howItWorksSteps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 0.06} className="relative flex flex-col gap-4">
              <span
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-green bg-neutral-100"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-green" />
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
