import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { EducationSection } from "@/components/education-section"
import { TimelineSection } from "@/components/timeline-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { StartupSection } from "@/components/startup-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { InteractiveBackground } from "@/components/interactive-background"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <InteractiveBackground />


      <Navigation />
      <main className="max-w-6xl mx-auto px-6 lg:px-12">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <TimelineSection />
        <ProjectsSection />
        <SkillsSection />
        <StartupSection />
        <ContactSection />
      </main>
    </div>
  )
}
