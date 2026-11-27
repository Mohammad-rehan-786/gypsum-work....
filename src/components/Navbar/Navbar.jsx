import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, ArrowUpRight } from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Gypsum Designs', href: '#designs' },
    { label: 'Quality Standards', href: '#why-us' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const whatsAppEnquiryUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I would like to make an enquiry regarding your Gypsum Board False Ceilings & Concealed Lighting.`
  );

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top micro-bar for quick contact */}
      <div className="nav-top-bar">
        <div className="container nav-top-container">
          <div className="nav-top-left">
            <span>{companyConfig.name} ({companyConfig.arabicName}) • License #{companyConfig.licenseNumber}</span>
          </div>
          <div className="nav-top-right">
            <a href={`tel:${companyConfig.phoneRaw}`} className="nav-contact-item">
              <Phone size={13} className="nav-gold-icon" />
              <span>{companyConfig.phoneDisplay}</span>
            </a>
            <span className="nav-divider">|</span>
            <span className="nav-hours">Serving Dammam, Khobar & Eastern Province</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="nav-main">
        <div className="container nav-main-container">
          {/* Logo */}
          <a href="#hero" className="brand-logo" onClick={(e) => handleLinkClick(e, '#hero')}>
            <img 
              src="/images/icon.jpg" 
              alt={companyConfig.name} 
              className="brand-logo-img"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="brand-logo-text">
              <span className="brand-name">{companyConfig.name}</span>
              <span className="brand-subtitle">{companyConfig.arabicName} • Gypsum Ceilings</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li key={link.label} className="nav-item">
                  <a
                    href={link.href}
                    className="nav-link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Action Button */}
          <div className="nav-actions">
            <a
              href={whatsAppEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp nav-whatsapp-btn"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Enquiry</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="mobile-nav-link"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} />
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-nav-footer">
          <a
            href={whatsAppEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mobile-nav-btn"
          >
            <MessageCircle size={16} />
            <span>WhatsApp: {companyConfig.phoneDisplay}</span>
          </a>
          <a
            href={`tel:${companyConfig.phoneRaw}`}
            className="btn btn-secondary mobile-nav-btn"
          >
            <Phone size={16} />
            <span>Call: {companyConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
