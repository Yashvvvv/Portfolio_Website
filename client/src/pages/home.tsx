import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { ProofStrip } from '@/components/proof-strip';
import { WorkSection } from '@/components/work-section';
import { ProjectsSection } from '@/components/projects-section';
import { EarlierWorkSection } from '@/components/earlier-work-section';
import { SkillsSection } from '@/components/skills-section';
import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <Navigation />
      <main className="max-w-5xl mx-auto px-6">
        <HeroSection />
        <ProofStrip />
        <WorkSection />
        <ProjectsSection />
        <EarlierWorkSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}