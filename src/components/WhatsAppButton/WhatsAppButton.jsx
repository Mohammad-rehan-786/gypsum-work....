import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds to attract gentle attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const whatsAppUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I am visiting your website and have an enquiry regarding a Gypsum False Ceiling / Partition project.`
  );

  return (
    <div className="floating-whatsapp-root">
      {showTooltip && (
        <div className="floating-whatsapp-tooltip">
          <div className="tooltip-header">
            <strong>Need Gypsum Advice?</strong>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }} 
              className="tooltip-close"
              aria-label="Close tooltip"
            >
              <X size={12} />
            </button>
          </div>
          <p className="tooltip-body">
            Get instant gypsum false ceiling rates & schedule a site visit.
          </p>
          <div className="tooltip-arrow"></div>
        </div>
      )}

      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-label="Chat on WhatsApp with Gypsum Specialist"
        title="Chat with GypsPro on WhatsApp"
      >
        <MessageCircle size={30} className="floating-wa-icon" />
        <span className="wa-pulse-ring"></span>
      </a>
    </div>
  );
}

