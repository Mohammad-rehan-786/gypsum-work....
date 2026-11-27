import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import './StickyBar.css';

export default function StickyBar() {
  const whatsAppUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I would like to inquire about your gypsum false ceiling and hidden lighting services.`
  );

  return (
    <div className="sticky-bar">
      <a 
        className="btn btn-whatsapp sticky-wa-btn" 
        href={whatsAppUrl} 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <MessageCircle size={17} />
        <span>WhatsApp</span>
      </a>

      <a 
        className="btn btn-primary sticky-call-btn" 
        href={`tel:${companyConfig.phoneRaw}`}
      >
        <Phone size={16} />
        <span>Call Us</span>
      </a>
    </div>
  );
}
