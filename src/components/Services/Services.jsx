import React from 'react';
import { 
  Layers, 
  Sparkles, 
  SplitSquareVertical, 
  Sun,
  Check, 
  MessageCircle, 
  ArrowRight,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import './Services.css';

const servicesList = [
  {
    id: "false-ceilings",
    title: "Gypsum False Ceilings",
    titleAr: "أسقف جبس بورد",
    image: "/images/portfolio/ceiling-03.jpg",
    badge: "Core Specialization",
    lead: "Suspended gypsum false ceilings with concealed warm LED cove lighting (إضاءة مخفية) and flush spotlights. Custom single-layer, double-tier, and multi-tier designs.",
    specs: "Saint-Gobain Gyproc / Knauf 12.5mm + 0.50mm BMT GI steel grid",
    turnaround: "3 to 4 Days / Room",
    features: [
      "Concealed 3000K warm LED cove light troughs with zero diode glare",
      "Level 5 anti-crack jointing with perforated paper tape",
      "Neatly conceals AC copper pipes, conduits, and uneven concrete slabs",
      "Thermal insulation cavity reducing room air conditioning load"
    ]
  },
  {
    id: "cove-lighting",
    title: "Concealed Cove Lighting",
    titleAr: "إضاءة مخفية عصرية",
    image: "/images/portfolio/decor-03.jpg",
    badge: "Ambient Illumination",
    lead: "Precision light troughs engineered with calibrated 75mm upstand lips that hide light diodes completely, casting an unbroken, warm wash of light.",
    specs: "High-CRI 2835 120-LED/m Warm 3000K strips + Heat dissipation profiles",
    turnaround: "2 to 3 Days",
    features: [
      "Zero glare indirect lighting reflecting smoothly off ceiling plaster",
      "Perimeter curtain pelmet pockets for hidden motorized drape tracks",
      "Multi-circuit dimming controls for evening ambiance",
      "Seamless integration with recessed spotlight channels"
    ]
  },
  {
    id: "gypsum-decor",
    title: "Gypsum Decor & POP Work",
    titleAr: "جبس ديكور وكرانيش",
    image: "/images/portfolio/decor-01.jpg",
    badge: "Artisanal Craftsmanship",
    lead: "Handcrafted Plaster of Paris (POP) center medallions, classical perimeter cornices, arched wall niches, and sculptured floral details for majlis and salons.",
    specs: "Superfine Grade POP (>95% purity) + Jute fiber tensile reinforcement",
    turnaround: "4 to 6 Days",
    features: [
      "Handcrafted center medallions for heavy crystal chandeliers",
      "Razor-sharp classical and modern wall frame mouldings (براويز جبس)",
      "Recessed arched display niches with micro-spotlights",
      "Seamless flush blending with modern gypsum level drops"
    ]
  },
  {
    id: "wall-panels",
    title: "Wall Panels & Drywall Partitions",
    titleAr: "ألواح جدران وقواطع جبسية",
    image: "/images/portfolio/panels-02.jpg",
    badge: "Acoustic Separation",
    lead: "Architectural 3D fluted gypsum wall panels with vertical LED backlighting and high-acoustic drywall partitions for offices and residential privacy.",
    specs: "70mm/100mm GI Studs & Tracks + 12.5mm SoundShield + 50mm Rockwool",
    turnaround: "2 to 3 Days / Wall",
    features: [
      "Rapid dry construction without wet mortar mess or masonry curing",
      "Sound attenuation ratings up to 45–52 dB with acoustic rockwool infill",
      "Pre-routed cavities for electrical switch boxes, TV cables & data conduits",
      "Moisture-resistant (green) and fire-shield (pink) board configurations"
    ]
  }
];

export default function Services({ onSelectServiceForEnquiry }) {
  const handleServiceEnquire = (service) => {
    const text = `Hello ${companyConfig.name}, I would like to inquire about your service: "${service.title} (${service.titleAr})".\nPlease share pricing estimation and site survey availability.`;
    window.open(createWhatsAppUrl(text), '_blank');
  };

  return (
    <section className="section section-bg-white" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Specialized Craftsmanship • خدماتنا</span>
          <h2 className="section-title">Our Gypsum Services</h2>
          <div className="glow-bar"></div>
          <p className="section-desc">
            We focus exclusively on false ceilings with concealed cove lighting, gypsum decor, and acoustic drywall partitions. 
            Executed with certified materials and committed timelines across the Eastern Province.
          </p>
        </div>

        <div className="services-grid-avazan">
          {servicesList.map((srv) => (
            <div key={srv.id} className="service-card-avazan">
              {/* Card Photo Header */}
              <div className="srv-img-wrapper">
                <img 
                  src={srv.image} 
                  alt={srv.title} 
                  className="srv-img"
                  loading="lazy"
                />
                <div className="srv-badge-overlay">{srv.badge}</div>
                <div className="srv-ar-pill">{srv.titleAr}</div>
              </div>

              {/* Card Body */}
              <div className="srv-content">
                <div className="srv-header-row">
                  <h3 className="srv-title">{srv.title}</h3>
                  <span className="srv-turnaround">
                    <Clock size={12} />
                    <span>{srv.turnaround}</span>
                  </span>
                </div>

                <p className="srv-lead">{srv.lead}</p>

                <div className="srv-spec-box">
                  <span className="spec-box-label">Standard Material Spec:</span>
                  <span className="spec-box-val">{srv.specs}</span>
                </div>

                <ul className="srv-features">
                  {srv.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={14} className="check-gold" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handleServiceEnquire(srv)} 
                  className="btn btn-whatsapp btn-sm srv-btn"
                >
                  <MessageCircle size={15} />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
