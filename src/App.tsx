import { useState } from 'react';
import AboutSection from './components/AboutSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Header from './components/Header';
import PageSpeedCard from './components/PageSpeedCard';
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

  const handleRequestAudit = (url: string, metricLabel?: string) => {
    const cleanUrl = url.trim();
    const message = metricLabel
      ? `Hi, I would like to discuss ${metricLabel} optimization opportunities for ${cleanUrl}.`
      : `Hi, I would like to discuss a technical SEO and performance review for ${cleanUrl}.`;
    scrollToContact(cleanUrl, message);
  };

  const handleSelectTopic = (topic: string) => {
    scrollToContact('', `Hi, I would like to discuss ${topic} for my website.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      <main className="flex-1">
        <section
          id="intro"
          className="bg-light-surface py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
        >
          <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-4 sm:gap-gutter-md">
              <span className="inline-flex items-center gap-2 rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">speed</span>
                WordPress Development · Technical SEO
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                I Build, Maintain &amp; Optimize <span className="text-psi-blue">Better Websites.</span>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                I&apos;m Virgilio Delfin Jr., a WordPress Developer and Technical Specialist focused on website performance, technical SEO, troubleshooting, and reliable website operations.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-gutter-md pt-1 sm:pt-gutter-sm">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container px-6 sm:px-gutter-xl py-3 text-light-on-primary-container font-label text-label-lg shadow-[0_2px_8px_rgba(26,115,232,0.28)] transition-colors hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                  Let&apos;s Work Together <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </a>
                <a href="#case-studies" className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface-container-high px-5 sm:px-gutter-lg py-3 text-light-on-surface font-label text-label-lg transition-colors hover:bg-light-surface-container-highest">
                  Explore My Work
                </a>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant pt-2">
                WordPress · Elementor Pro · Technical SEO · Performance · Website Support
              </p>
            </div>
            <div className="lg:col-span-6">
              <PageSpeedCard onRequestAudit={handleRequestAudit} />
            </div>
          </div>
        </section>
        <AboutSection />
        <ProjectsSection />
        <CaseStudiesSection onSelectTopic={handleSelectTopic} />
        <ServicesSection onSelectService={handleSelectTopic} />
        <TechnologySection />
        <ExperienceSection />
        <ContactSection
          prefillWebsite={prefillWebsite}
          prefillMessage={prefillMessage}
          prefillTrigger={prefillTrigger}
        />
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
