import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { ProjectIntro } from "@/components/sections/project-intro";
import { Stats } from "@/components/sections/stats";
import { WhyParticipate } from "@/components/sections/why-participate";
import { Testimonials } from "@/components/sections/testimonials";
import { Participants } from "@/components/sections/participants";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Gallery } from "@/components/sections/gallery";
import { EditionsTeaser } from "@/components/sections/editions-teaser";
import { CustomEvents } from "@/components/sections/custom-events";
import { Sponsors } from "@/components/sections/sponsors";
import { Registration } from "@/components/sections/registration";
import { Faq } from "@/components/sections/faq";
import { ClosingCta } from "@/components/sections/closing-cta";
import { faqItems } from "@/content/site";

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Vai al contenuto principale
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <ProjectIntro />
        <Gallery />
        <WhyParticipate />
        <Participants />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <EditionsTeaser />
        <CustomEvents />
        <Sponsors />
        <Faq />
        <Registration />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
