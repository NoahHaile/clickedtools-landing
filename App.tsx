import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoHook } from './components/VideoHook';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CaseStudies } from './components/CaseStudies';
import { TestimonialsList } from './components/TestimonialsList';
import { ServicesList } from './components/ServicesList';
import { TechStack } from './components/TechStack';
import { Booking } from './components/Booking';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { AiChatWidget } from './components/AiChatWidget';
import { SectionId } from './types';

const App: React.FC = () => {
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    mode: 'checklist' | 'faq';
    title: string;
    description: string;
    ctaText: string;
  }>({
    isOpen: false,
    mode: 'checklist',
    title: "",
    description: "",
    ctaText: ""
  });

  const openChecklistModal = () => setModalConfig({
    isOpen: true,
    mode: 'checklist',
    title: "Is your business ready for autopilot?",
    description: "Automation isn't magic—it's logic. Grab my free 10-point checklist to score your current processes.",
    ctaText: "Send it my Way"
  });

  const openFAQModal = () => setModalConfig({
    isOpen: true,
    mode: 'faq',
    title: "How can we help you?",
    description: "Ask us anything about automation, pricing, or our process. We'll get back to you with the answers you need.",
    ctaText: "Send Message"
  });

  const closeModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const scrollToBooking = () => {
    const element = document.getElementById(SectionId.BOOKING);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-[#F4F2F0] selection:bg-[#99D666] selection:text-black overflow-x-hidden relative">
      <Navbar onBookCall={scrollToBooking} />
      
      <main className="w-full overflow-x-hidden flex flex-col">
        <Hero onGetChecklist={openChecklistModal} />
        
        <div className="w-full overflow-x-hidden">
          {/* VSL & Problem/Solution Section */}
          <VideoHook onGetChecklist={openChecklistModal} />
          
          {/* Why ClickedTool / Process / Pricing / Guarantee */}
          <WhyChooseUs />
          
          {/* Detailed Business Areas & Services */}
          <ServicesList onGetAudit={scrollToBooking} />
          
          {/* Portfolio & Social Proof */}
          <CaseStudies />
          <TestimonialsList />
          
          {/* Technology & Infrastructure */}
          <TechStack />
          
          {/* Conversion & Support */}
          <Booking />
          <FAQ onAskAnything={openFAQModal} />
        </div>
      </main>

      <Footer onBookCall={scrollToBooking} />
      
      <ContactModal 
        isOpen={modalConfig.isOpen} 
        onClose={closeModal} 
        mode={modalConfig.mode}
        title={modalConfig.title}
        description={modalConfig.description}
        ctaText={modalConfig.ctaText}
      />
      <AiChatWidget />
    </div>
  );
};

export default App;