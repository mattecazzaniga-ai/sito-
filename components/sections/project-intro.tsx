import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { projectIntro } from "@/content/site";

export function ProjectIntro() {
  return (
    <section id="il-progetto" className="section-y bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-6">
          <Reveal>
            <span className="font-display text-sm font-bold uppercase tracking-[0.15em] text-green-dark sm:text-base">
              {projectIntro.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-balance font-display text-4xl font-semibold uppercase leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
              {projectIntro.title}
            </h2>
          </Reveal>
          <div className="flex flex-col gap-4">
            {projectIntro.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.1 + index * 0.05}>
                <p className="text-balance text-base leading-relaxed text-neutral-600 sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/storia"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:text-green"
            >
              Scopri la nostra storia
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="relative">
          <Reveal delay={0.1} className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl sm:w-[85%]">
            <Image
              src={projectIntro.photo.src}
              alt={projectIntro.photo.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 85vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal
            delay={0.2}
            className="relative mt-[-15%] ml-[15%] aspect-[4/5] w-[55%] overflow-hidden rounded-3xl border-4 border-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] sm:ml-auto sm:mr-0"
          >
            <Image
              src={projectIntro.secondaryPhoto.src}
              alt={projectIntro.secondaryPhoto.alt}
              fill
              sizes="(min-width: 1024px) 22vw, 47vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
