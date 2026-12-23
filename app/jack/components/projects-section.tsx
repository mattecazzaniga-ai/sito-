/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./fade-in";
import { LiveProjectButton } from "./live-project-button";
import { projects, type Project } from "../data";

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "start start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="sticky top-[calc(6rem+var(--stack-offset))] h-[85vh] md:top-[calc(8rem+var(--stack-offset))]"
      style={{ "--stack-offset": `${index * 28}px` } as CSSProperties}
    >
      <motion.div
        style={{ scale, transformOrigin: "top" }}
        className="flex h-full w-full flex-col gap-6 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="font-black leading-none" style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}>
            {project.number}
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-widest opacity-60 sm:text-sm">
              {project.category}
            </span>
            <span className="text-lg font-medium uppercase sm:text-2xl md:text-3xl">{project.name}</span>
          </div>
          <LiveProjectButton className="ml-auto" />
        </div>

        <div className="grid flex-1 grid-cols-[4fr_6fr] gap-3">
          <div className="flex flex-col gap-3">
            <img
              src={project.col1[0]}
              alt=""
              loading="lazy"
              className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: "clamp(130px, 16vw, 230px)" }}
            />
            <img
              src={project.col1[1]}
              alt=""
              loading="lazy"
              className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: "clamp(160px, 22vw, 340px)" }}
            />
          </div>
          <img
            src={project.col2}
            alt={project.name}
            loading="lazy"
            className="h-full w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
          />
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="flex flex-col gap-0">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} total={projects.length} />
        ))}
      </div>
    </section>
  );
}
