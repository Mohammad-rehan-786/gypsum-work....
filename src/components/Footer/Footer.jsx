import React from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  ArrowUp, 
  ShieldCheck, 
  CheckCircle2,
  FileText
} from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import { DESIGN_CATEGORIES } from '../../data/designs';
import './Footer.css';

export default function Footer({ onSelectCategory }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (catName) => {
    if (onSelectCategory) {
      onSelectCategory(catName);
    }
    const elem = document.querySelector('#designs');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const footerWhatsAppUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I am reaching out from your website footer to enquire about gypsum false ceilings in ${companyConfig.serviceCities[0].en}.`
  );

  return (
    <footer className="site-foot">
      {/* Avazan Pre-Footer Callout */}
      <div className="foot-cta-strip">
        <div className="container foot-cta-container">
          <div className="cta-left">
            <h3 className="cta-heading">Ready to Plan Your Ceiling Design?</h3>
            <p className="cta-sub">
              Send us your room dimensions on WhatsApp for an immediate consultation and price estimate.
            </p>
          </div>
          <div className="cta-right">
            <a 
              href={footerWhatsAppUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Consultation</span>
            </a>
            <a href={`tel:${companyConfig.phoneRaw}`} className="btn btn-line-white">
              <Phone size={17} />
              <span>Call: {companyConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="foot-main">
        <div className="container foot-grid">
          {/* Brand Info */}
          <div className="foot-col brand-col">
            <div className="foot-brand-header">
              <img 
                src="/images/icon.jpg" 
                alt={companyConfig.name} 
                style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover' }}
              />
              <div>
                <strong className="foot-brand-title">{companyConfig.name}</strong>
                <span className="foot-brand-sub">{companyConfig.arabicName}</span>
              </div>
            </div>
            
            <p className="foot-desc">
              Specialized contractors dedicated to luxury gypsum board false ceilings, concealed LED cove light troughs (إضاءة مخفية), 
              decorative POP mouldings, and acoustic drywall partitions.
            </p>

            <div className="foot-cert-pill">
              <ShieldCheck size={15} />
              <span>Commercial License #{companyConfig.licenseNumber}</span>
            </div>
          </div>

          {/* Core Specializations */}
          <div className="foot-col">
            <h4 className="foot-title">Specializations (التخصصات)</h4>
            <ul className="foot-links">
              <li><a href="#designs" onClick={() => handleCategoryClick('Double Layer Gypsum Ceiling')}>Gypsum False Ceilings (أسقف جبس بورد)</a></li>
              <li><a href="#designs" onClick={() => handleCategoryClick('Cove Lighting Designs')}>Hidden Cove Lighting (إضاءة مخفية)</a></li>
              <li><a href="#designs" onClick={() => handleCategoryClick('POP Ceiling Designs')}>Gypsum Decor & POP (جبس ديكور)</a></li>
              <li><a href="#designs" onClick={() => handleCategoryClick('Gypsum Board Partitions')}>Wall Panels & Partitions (ألواح جدران)</a></li>
              <li><a href="#designs" onClick={() => handleCategoryClick('Multi-Layer Ceiling Designs')}>Tiered Luxury Ceilings (أسقف متعددة المستويات)</a></li>
            </ul>
          </div>

          {/* Design Categories */}
          <div className="foot-col">
            <h4 className="foot-title">Design Styles</h4>
            <ul className="foot-links">
              {DESIGN_CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <button 
                    onClick={() => handleCategoryClick(cat.name)} 
                    className="foot-btn-link"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="foot-col">
            <h4 className="foot-title">Contact & Service Area</h4>
            <ul className="foot-contact-list">
              <li>
                <Phone size={14} />
                <a href={`tel:${companyConfig.phoneRaw}`}>{companyConfig.phoneDisplay}</a>
              </li>
              <li>
                <MessageCircle size={14} />
                <a href={companyConfig.social.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {companyConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <Clock size={14} />
                <span>{companyConfig.workingHours}</span>
              </li>
              <li>
                <MapPin size={14} />
                <span>{companyConfig.primaryRegion}</span>
              </li>
              <li>
                <FileText size={14} />
                <span>Office: {companyConfig.registeredOffice}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Bar */}
      <div className="foot-bottom">
        <div className="container foot-bottom-container">
          <p className="legal-text">
            رقم الرخصة: <span dir="ltr">{companyConfig.licenseNumber}</span> &nbsp;|&nbsp; المقر الرسمي: {companyConfig.registeredOffice}<br />
            جميع الحقوق محفوظة © {new Date().getFullYear()} {companyConfig.legalEntity} ({companyConfig.name}). All rights reserved.
          </p>

          <button onClick={scrollToTop} className="back-top" aria-label="Back to top">
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
