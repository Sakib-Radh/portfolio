import Hero from "@/components/hero/Hero";
import EngineeringMetrics from "@/components/metrics/EngineeringMetrics";
import JourneyTimeline from "@/components/journey/JourneyTimeline";
import ImpactSection from "@/components/impact/ImpactSection";
import ArchitectureDiagram from "@/components/architecture/ArchitectureDiagram";
import ProjectsSection from "@/components/projects/ProjectsSection";
import TechnicalSkills from "@/components/skills/TechnicalSkills";
import InteractiveTerminal from "@/components/terminal/InteractiveTerminal";
import AboutSection from "@/components/about/AboutSection";
import ContactSection from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <EngineeringMetrics />
      <JourneyTimeline />
      <ImpactSection />
      <ArchitectureDiagram />
      <ProjectsSection />
      <TechnicalSkills />
      <InteractiveTerminal />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
