
import React from 'react';
import {
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Ruler,
  MapPin
} from 'lucide-react';

import {
  companyConfig,
  createWhatsAppUrl
} from '../../config/company';

import './Hero.css';

// GitHub Pages compatible image paths
const ASSET = `${import.meta.env.BASE_URL}images/`;

export default function Hero() {
  const whatsAppHeroUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I would like to schedule a consultation for my gypsum false ceiling project in ${companyConfig.serviceCities[0].en}.`
  );

  const scrollToDesigns = (e) => {
    e.preventDefault();

    const elem = document.querySelector('#designs');

    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">

        {/* Left Column */}
        <div className="hero-content">

          <div className="hero-kicker">
            <span className="kicker-dot"></span>
            <span>
              {companyConfig.name} • {companyConfig.arabicName}
            </span>
          </div>

          <h1 className="hero-title">
            Gypsum False Ceilings with Hidden Lighting & Clean Finishing
          </h1>

          <div className="glow-bar"></div>

          <p className="hero-lead">
            Specialized in luxury gypsum false ceilings with concealed
            cove lighting (إضاءة مخفية), decorative POP mouldings,
            and acoustic drywall partitions for villas, apartments,
            and commercial projects across the Eastern Province.
          </p>

          <div className="hero-ctas">

            <a
              href={whatsAppHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Consultation</span>
            </a>

            <a
              href="#designs"
              onClick={scrollToDesigns}
              className="btn btn-line-white"
            >
              <span>Explore Designs</span>
              <ArrowRight size={16} />
            </a>

          </div>

          {/* Technical Assurances */}
          <div className="hero-assurances">

            <div className="assurance-item">
              <ShieldCheck size={16} className="assurance-icon" />
              <span>Certified Saint-Gobain & Knauf</span>
            </div>

            <div className="assurance-item">
              <Ruler size={16} className="assurance-icon" />
              <span>0.50mm BMT Heavy-Duty Steel Grid</span>
            </div>

            <div className="assurance-item">
              <MapPin size={16} className="assurance-icon" />
              <span>Dammam, Khobar, Jubail & Eastern Province</span>
            </div>

          </div>
        </div>

        {/* Right Column: Triple Arch Showcase */}
        <div className="hero-visual">

          <div className="arches">

            {/* Arch 1 */}
            <div className="arch arch-side">

              <img
                src={`${ASSET}portfolio/ceiling-01.jpg`}
                alt="Perimeter false ceiling with hidden cove lighting"
                className="arch-img"
              />

              <div className="arch-label">
                Hidden Cove (إضاءة مخفية)
              </div>

            </div>

            {/* Arch 2 */}
            <div className="arch arch-center">

              <img
                src={`${ASSET}hero-ceiling.jpg`}
                alt="Signature multi-tier concentric cove gypsum ceiling"
                className="arch-img"
              />

              <div className="arch-glow-border"></div>

              <div className="arch-badge-featured">
                <span>Featured • Nested Cove Ceiling</span>
              </div>

            </div>

            {/* Arch 3 */}
            <div className="arch arch-side">

              <img
                src={`${ASSET}portfolio/decor-03.jpg`}
                alt="Architectural gypsum cove profile"
                className="arch-img"
              />

              <div className="arch-label">
                Gypsum Decor (جبس ديكور)
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
