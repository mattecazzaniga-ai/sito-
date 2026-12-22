import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Accordion } from "@/components/ui/accordion";
import { faqCategories, faqItems } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="section-y bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="Domande frequenti"
          title="Prima di scendere in campo, ecco quello che devi sapere."
          description="Abbiamo raccolto le risposte alle domande più comuni per aiutarti a organizzare la partecipazione della tua azienda. Non hai trovato quello che cercavi? Scrivici, ti rispondiamo volentieri."
        />
        <div className="flex flex-col gap-10">
          {faqCategories.map((category, index) => {
            const items = faqItems.filter((item) => item.category === category);
            if (items.length === 0) return null;
            return (
              <Reveal key={category} delay={index * 0.06}>
                <div className="flex flex-col gap-4">
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-green">
                    {category}
                  </h3>
                  <Accordion items={items} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
