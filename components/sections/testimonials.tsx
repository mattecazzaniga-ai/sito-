import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/content/site";

export function Testimonials() {
  return (
    <section className="section-y bg-neutral-100">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading title="Non raccontiamolo noi. Ascoltiamo chi l'ha vissuto." />

        {testimonials.length === 0 ? (
          <p className="max-w-md border-t-2 border-dashed border-neutral-300 pt-5 text-sm leading-relaxed text-neutral-500">
            Le testimonianze delle aziende partecipanti arriveranno presto qui.
          </p>
        ) : (
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={index} delay={index * 0.06}>
                <figure className="flex h-full flex-col gap-4 border-t-2 border-ink/10 pt-5">
                  <blockquote className="font-display text-lg font-medium leading-snug text-ink sm:text-xl">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-2">
                    {testimonial.logo ? (
                      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-neutral-200">
                        <Image src={testimonial.logo} alt="" fill sizes="40px" className="object-contain" />
                      </span>
                    ) : null}
                    <div>
                      <p className="text-sm font-semibold text-ink">{testimonial.author}</p>
                      {testimonial.role || testimonial.company ? (
                        <p className="text-xs text-neutral-500">
                          {testimonial.role}
                          {testimonial.role && testimonial.company ? ` — ${testimonial.company}` : testimonial.company}
                        </p>
                      ) : null}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
