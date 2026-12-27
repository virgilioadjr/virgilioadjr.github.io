import { useState } from 'react';
import AboutSection from './components/AboutSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import TechnologySection from './components/TechnologySection';

export default function App() {
  const [prefillWebsite, setPrefillWebsite] = useState('');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [prefillTrigger, setPrefillTrigger] = useState(0);

  const scrollToContact = (website = '', message = '') => {
    setPrefillWebsite(website);
    setPrefillMessage(message);
    setPrefillTrigger((n) => n + 1);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTopic = (topic: string) => {
    scrollToContact('', `Hi, I would like to discuss ${topic} for my website.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <CaseStudiesSection onSelectTopic={handleSelectTopic} />
        <ServicesSection onSelectService={handleSelectTopic} />
        <TechnologySection />
        <ExperienceSection />
        <ContactSection prefillWebsite={prefillWebsite} prefillMessage={prefillMessage} prefillTrigger={prefillTrigger} />
      </main>
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant/50 py-6 sm:py-gutter-xl px-4 sm:px-6 lg:px-page-margin">
        <div className="mx-auto max-w-[1200px] flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-gutter-md text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-gutter-sm">
            <span className="font-display text-title-md text-light-on-surface">VAD<span className="text-light-primary">.</span>JR</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">· WordPress Developer &amp; Technical Specialist</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">© {new Date().getFullYear()} Virgilio Delfin Jr. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
