import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import DesignGallery from './components/DesignGallery/DesignGallery';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import FAQ from './components/FAQ/FAQ';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import StickyBar from './components/StickyBar/StickyBar';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedDesignForQuote, setSelectedDesignForQuote] = useState(null);
  const appRef = useRef(null);

  // Handle selecting a category from gallery or footer
  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  // Handle selecting a design to calculate quote or enquire
  const handleEnquireDesign = (design) => {
    setSelectedDesignForQuote(design);
    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-root" ref={appRef}>
      {/* 1. Sticky Navigation Bar */}
      <Navbar />

      {/* 2. Hero Showcase with Avazan Architectural Arches */}
      <Hero />

      {/* 3. Gypsum Design Gallery with Integrated 12 Categories & Search */}
      <DesignGallery 
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onEnquireDesign={handleEnquireDesign}
      />

      {/* 4. Why Choose Us & Technical Material Benchmark Table */}
      <WhyChooseUs />

      {/* 5. Frequently Asked Questions */}
      <FAQ />

      {/* 6. Design Enquiry System & WhatsApp Consultation Form */}
      <Contact selectedDesignForQuote={selectedDesignForQuote} />

      {/* 7. Site Footer */}
      <Footer onSelectCategory={handleSelectCategory} />

      {/* 8. Persistent Floating WhatsApp Button (Desktop) */}
      <WhatsAppButton />

      {/* 9. Mobile Sticky Contact Bar (Avazan Group Signature) */}
      <StickyBar />
    </div>
  );
}
