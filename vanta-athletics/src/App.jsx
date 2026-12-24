import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Stats from './components/Stats';
import Programs from './components/Programs';
import Transformations from './components/Transformations';
import Onboarding from './components/Onboarding';
import Testimonials from './components/Testimonials';
import Membership from './components/Membership';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [enquiryPrefill, setEnquiryPrefill] = useState(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 180;
      let currentLabel = 'Home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          const match = NAV_ITEMS.find((n) => n.id === id);
          if (match) currentLabel = match.label;
        }
      }
      setActiveNav(currentLabel);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const navigateToEnquiry = (payload) => {
    setEnquiryPrefill({ ...payload, timestamp: Date.now() });
    setActiveNav('Contact');
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101010] text-[#F5F5F2] font-sans selection:bg-[#C5F443] selection:text-[#101010]">
        <Navbar activeNav={activeNav} setActiveNav={setActiveNav} />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Stats />
          <Programs onSelectAction={navigateToEnquiry} />
          <Transformations />
          <Onboarding onStartJourney={navigateToEnquiry} />
          <Testimonials />
          <Membership onSelectPlan={navigateToEnquiry} />
          <FAQ onContactTeam={navigateToEnquiry} />
          <FinalCTA onTriggerEnquiry={navigateToEnquiry} />
          <ContactForm prefillData={enquiryPrefill} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
