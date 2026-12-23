import { pressArticles } from "@/content/site";

export function PressStrip() {
  if (pressArticles.length === 0) return null;

  return (
    <section className="border-b border-neutral-200 bg-white py-8 sm:py-10">
      <div className="container-page flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
          Ne parlano
        </span>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {pressArticles.map((article) => (
            <a
              key={article.url}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-200 px-4 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:border-green hover:text-green"
            >
              {article.outlet}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
