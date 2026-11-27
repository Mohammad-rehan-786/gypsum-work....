import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import './FAQ.css';

const faqs = [
  {
    question: "How do I request a quote or site inspection for my ceiling project?",
    answer: "The fastest method is via WhatsApp. Simply send your room dimensions (or photos of the space), preferred design style (such as hidden cove lighting or multi-tier ceilings), and your city (Dammam, Khobar, Dhahran, Jubail, etc.). Our technical team reviews your space and provides an initial estimate within hours."
  },
  {
    question: "Which areas in Saudi Arabia do you serve?",
    answer: "We proudly serve the entire Eastern Province of Saudi Arabia, including Dammam (الدمام), Khobar (الخبر), Dhahran (الظهران), Jubail (الجبيل), Saihat (سيهات), Qatif (القطيف), Ras Tanura (رأس تنورة), and Al-Ahsa (الأحساء)."
  },
  {
    question: "How much ceiling height is lost by installing a gypsum false ceiling?",
    answer: "A standard single-layer perimeter or flush false ceiling requires only 75mm to 100mm (3 to 4 inches) of drop to conceal electrical conduits and recessed downlights. For multi-tier concealed warm LED cove lighting (إضاءة مخفية), a drop of 125mm to 150mm (5 to 6 inches) is standard. For rooms with lower slabs, we recommend our Decorative Border design, which leaves the entire central room height untouched."
  },
  {
    question: "Can heavy chandeliers and ceiling fans be safely mounted on the gypsum ceiling?",
    answer: "Yes, 100% safely. During the metal framing phase, we anchor heavy-duty structural steel brackets directly into the parent concrete slab ceiling. A concealed dynamic load hook passes through the false ceiling to mount ceiling fans (tested up to 30 kg) and heavy chandeliers (tested up to 60+ kg) with zero vibration or strain on the gypsum boards."
  },
  {
    question: "Are your gypsum boards resistant to moisture in kitchens and bathrooms?",
    answer: "Yes. For kitchens, bathrooms, and moisture-prone areas, we install certified Moisture-Resistant (green) gypsum boards. These feature hydrophobic silicone-treated gypsum cores with water-repellent liners that prevent water absorption, sagging, and mold growth."
  },
  {
    question: "What is the typical project completion timeline?",
    answer: "Because gypsum board installation is a dry construction process, it is fast and clean. A single room takes 3 to 4 working days from framing to Level 5 sanding and joint inspection. A complete villa or apartment false ceiling is typically completed in 7 to 12 working days without masonry mess."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqWhatsAppUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I have a question regarding gypsum false ceiling installation in ${companyConfig.serviceCities[0].en}.`
  );

  return (
    <section className="section section-bg-secondary" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Technical & Service Clarity</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="gold-divider"></div>
          <p className="section-desc">
            Clear answers about gypsum false ceiling installation, service areas across Eastern Province, 
            height drops, chandelier load-bearing, and moisture protection.
          </p>
        </div>

        <div className="faq-accordion-container">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-accordion-item ${isOpen ? 'active' : ''}`}
              >
                <button 
                  className="faq-question-btn"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <div className={`faq-icon-pill ${isOpen ? 'rotated' : ''}`}>
                    <ChevronDown size={17} />
                  </div>
                </button>

                {isOpen && (
                  <div className="faq-answer-body">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Help Strip */}
        <div className="faq-contact-card">
          <div className="faq-contact-text">
            <h4>Have a specific architectural drawing or custom ceiling idea?</h4>
            <p>Send your drawings or room dimensions directly to our engineering team on WhatsApp.</p>
          </div>
          <a 
            href={faqWhatsAppUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
