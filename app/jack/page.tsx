import { HeroSection } from "./components/hero-section";
import { MarqueeSection } from "./components/marquee-section";
import { AboutSection } from "./components/about-section";
import { ServicesSection } from "./components/services-section";
import { ProjectsSection } from "./components/projects-section";

export default function JackPage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </>
  );
}
