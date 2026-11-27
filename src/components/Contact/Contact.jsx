import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Ruler, 
  ShieldCheck,
  Building2
} from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import { GYPSUM_DESIGNS } from '../../data/designs';
import './Contact.css';

export default function Contact({ selectedDesignForQuote }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Dammam (الدمام)',
    service: selectedDesignForQuote ? selectedDesignForQuote.name : 'Gypsum Board False Ceilings',
    note: ''
  });

  useEffect(() => {
    if (selectedDesignForQuote) {
      setFormData(prev => ({
        ...prev,
        service: selectedDesignForQuote.name
      }));
    }
  }, [selectedDesignForQuote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedMessage = 
      `*GYPSUM CEILING CONSULTATION REQUEST*\n` +
      `──────────────────────────\n` +
      `👤 *Name:* ${formData.name.trim() || 'Client'}\n` +
      `📞 *Phone:* ${formData.phone.trim() || 'Provided on chat'}\n` +
      `📍 *City / Area:* ${formData.city}\n` +
      `📐 *Requested Service / Design:* ${formData.service}\n` +
      `📝 *Details:* ${formData.note.trim() || 'Please share pricing estimate and site visit availability.'}\n` +
      `──────────────────────────\n` +
      `*Sent via ${companyConfig.name} (${companyConfig.arabicName})*`;

    window.open(createWhatsAppUrl(formattedMessage), '_blank');
  };

  return (
    <section className="section section-bg-white" id="contact">
      <div className="container contact-grid-avazan">
        {/* Left Column: Direct Reach & Office Hours */}
        <div className="contact-info-avazan">
          <div className="section-header left-aligned">
            <span className="section-kicker">Direct Consultation • استشارة مباشرة</span>
            <h2 className="section-title">Request a Consultation or Contact Us</h2>
            <div className="glow-bar left-aligned"></div>
            <p className="section-desc">
              Fill in your requirements below and WhatsApp will open with a ready message. 
              We reply promptly to discuss your room dimensions and provide an accurate gypsum estimation.
            </p>
          </div>

          <ul className="direct-list-avazan">
            <li>
              <Phone size={18} className="direct-icon" />
              <div>
                <strong>Direct Telephone</strong>
                <a href={`tel:${companyConfig.phoneRaw}`} className="direct-link">{companyConfig.phoneDisplay}</a>
              </div>
            </li>

            <li>
              <MessageCircle size={18} className="direct-icon wa" />
              <div>
                <strong>Instant WhatsApp Chat</strong>
                <a href={companyConfig.social.whatsapp} target="_blank" rel="noopener noreferrer" className="direct-link">
                  WhatsApp: {companyConfig.phoneDisplay}
                </a>
              </div>
            </li>

            <li>
              <Clock size={18} className="direct-icon" />
              <div>
                <strong>Reply Hours</strong>
                <span>{companyConfig.workingHours}</span>
              </div>
            </li>

            <li>
              <MapPin size={18} className="direct-icon" />
              <div>
                <strong>Service Region</strong>
                <span>{companyConfig.primaryRegion}</span>
              </div>
            </li>

            <li>
              <Building2 size={18} className="direct-icon" />
              <div>
                <strong>Registered Entity & License</strong>
                <span>{companyConfig.legalEntity} • License #{companyConfig.licenseNumber}</span>
              </div>
            </li>
          </ul>

          {/* Google Maps Location Embed */}
          <div className="contact-map-frame">
            <iframe
              title="Office Location"
              src={companyConfig.mapUrl}
              width="100%"
              height="160"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Right Column: Avazan-Style Fast Quote Form */}
        <div className="contact-form-card-avazan">
          <h3 className="form-card-title">Quick WhatsApp Quotation Form</h3>
          <p className="form-card-subtitle">Fill in your room details for a direct price calculation.</p>

          <form onSubmit={handleSubmit} className="form-avazan">
            <div className="field-group">
              <label htmlFor="q-name">Your Name <span className="req">*</span></label>
              <input
                id="q-name"
                name="name"
                type="text"
                required
                placeholder="e.g. Abdullah / Mohammed"
                value={formData.name}
                onChange={handleChange}
                className="input-avazan"
              />
            </div>

            <div className="field-row-2">
              <div className="field-group">
                <label htmlFor="q-phone">Phone / WhatsApp <span className="req">*</span></label>
                <input
                  id="q-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="e.g. 050 867 3032"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-avazan"
                />
              </div>

              <div className="field-group">
                <label htmlFor="q-city">City (المدينة) <span className="req">*</span></label>
                <select
                  id="q-city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="select-avazan"
                >
                  {companyConfig.serviceCities.map((c) => (
                    <option key={c.en} value={`${c.en} (${c.ar})`}>
                      {c.en} ({c.ar})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="q-service">Selected Gypsum Service / Pattern</label>
              <select
                id="q-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="select-avazan"
              >
                <option value="Gypsum Board False Ceilings (أسقف جبس بورد)">Gypsum Board False Ceilings (أسقف جبس بورد)</option>
                <option value="Hidden Cove Lighting (إضاءة مخفية)">Hidden Cove Lighting (إضاءة مخفية)</option>
                <option value="Gypsum Decor & Cornices (جبس ديكور)">Gypsum Decor & Cornices (جبس ديكور)</option>
                <option value="Wall Panels & Drywall Partitions (ألواح جدران)">Wall Panels & Drywall Partitions (ألواح جدران)</option>
                <option value="Level 5 Painting & Finishing (دهانات وتشطيبات)">Level 5 Painting & Finishing (دهانات وتشطيبات)</option>
                {GYPSUM_DESIGNS.map(d => (
                  <option key={d.id} value={d.name}>{d.name} ({d.category})</option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="q-note">Details & Room Dimensions (Optional)</label>
              <textarea
                id="q-note"
                name="note"
                rows="3"
                placeholder="e.g. Living room ceiling 5x6 meters with warm concealed cove lighting (إضاءة مخفية)..."
                value={formData.note}
                onChange={handleChange}
                className="textarea-avazan"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-whatsapp btn-lg submit-btn-avazan">
              <MessageCircle size={18} />
              <span>Send on WhatsApp</span>
            </button>

            <p className="privacy-micro-text">
              🔒 100% Genuine 12.5mm Saint-Gobain Gyproc / Knauf standards with 0.50mm BMT GI steel framing.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
