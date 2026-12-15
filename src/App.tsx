import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HireUsSection } from './components/HireUsSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ProjectsSection />
        <WhyUsSection />
        <ProcessSection />
        <HireUsSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <ContactSection />
      </main>
      <Footer onSelectService={setSelectedService} />
    </div>
  );
}
