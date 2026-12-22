import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pressArticles } from "@/content/site";

export function Press() {
  if (pressArticles.length === 0) return null;

  return (
    <section className="section-y bg-neutral-50">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading eyebrow="Rassegna stampa" title="Parlano di noi." />
        <div className="grid gap-5 sm:grid-cols-2">
          {pressArticles.map((article, index) => (
            <Reveal key={article.url} delay={index * 0.05}>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-3xl border border-neutral-200 bg-white p-7 transition-colors hover:border-green"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-green">
                    {article.outlet}
                  </span>
                  <span className="text-xs text-neutral-400">{article.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                  {article.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600">{article.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors group-hover:text-green">
                  Leggi l&rsquo;articolo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
