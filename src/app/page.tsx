import { portfolioConfig } from "@/data/portfolio";
import { Navbar } from "@/features/chrome/Navbar";
import { Footer } from "@/features/chrome/Footer";
import { HeroSection } from "@/features/hero/HeroSection";
import { AboutSection } from "@/features/about/AboutSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { ServicesSection } from "@/features/services/ServicesSection";
import { RecognitionSection } from "@/features/recognition/RecognitionSection";
import { ContactSection } from "@/features/contact/ContactSection";

export default function HomePage() {
  const { sections } = portfolioConfig;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar config={portfolioConfig} />
      <main className="flex-1">
        <HeroSection config={portfolioConfig} />
        {sections.about ? <AboutSection config={portfolioConfig} /> : null}
        {sections.projects ? (
          <ProjectsSection projects={portfolioConfig.projects} />
        ) : null}
        {sections.skills ? <SkillsSection skills={portfolioConfig.skills} /> : null}
        {sections.experience ? (
          <ExperienceSection config={portfolioConfig} />
        ) : null}
        {sections.services ? (
          <ServicesSection services={portfolioConfig.services} />
        ) : null}
        <RecognitionSection config={portfolioConfig} />
        {sections.contact ? (
          <ContactSection profile={portfolioConfig.profile} />
        ) : null}
      </main>
      <Footer config={portfolioConfig} />
    </div>
  );
}
