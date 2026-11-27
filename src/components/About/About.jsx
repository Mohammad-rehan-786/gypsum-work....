import React from 'react';
import { 
  CheckCircle2, 
  Shield, 
  Wrench, 
  Layers, 
  Ruler, 
  Flame, 
  ThermometerSnowflake, 
  VolumeX 
} from 'lucide-react';
import { companyConfig } from '../../config/company';
import './About.css';

export default function About() {
  const specializedPoints = [
    {
      title: "Exclusively Gypsum & POP Specialization",
      desc: "Unlike generic interior contractors who juggle carpentry and masonry, our entire workforce, laser equipment, and technical skills are dedicated 100% to gypsum false ceilings, POP detailing, and acoustic drywall partitions."
    },
    {
      title: "Heavy Galvanized Iron (GI) Sub-Framing",
      desc: "Every suspended ceiling is anchored using 0.50mm BMT rust-resistant galvanized steel channels spaced at strict 400mm centers with expansion rawl plugs, guaranteeing zero sagging over decades of use."
    },
    {
      title: "Certified Brand Plasterboards (Gyproc & Knauf)",
      desc: "We exclusively install genuine 12.5mm Saint-Gobain Gyproc and Knauf plasterboards, including moisture-resistant green boards for dining/kitchen zones and fire-shield pink boards for commercial suites."
    },
    {
      title: "Seamless Level 5 Anti-Crack Jointing",
      desc: "Dual-coat paper tape jointing with premium jointing compounds eliminates hairline fractures and guarantees an immaculate, mirror-smooth ceiling plane that shows zero ridges under raking LED cove lights."
    }
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Visual Showcase & Material Quality */}
          <div className="about-media-col">
            <div className="about-image-card main-img-card">
              <img 
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80" 
                alt="Gypsum false ceiling installation work and Level 5 finish" 
                className="about-image"
              />
              <div className="about-img-badge">
                <Layers size={16} />
                <span>Certified Gypsum Contractors</span>
              </div>
            </div>

            <div className="about-specs-box">
              <h4 className="specs-box-title">Our Standard Certified Materials</h4>
              <ul className="specs-list">
                {companyConfig.materialsUsed.map((mat, i) => (
                  <li key={i} className="specs-item">
                    <CheckCircle2 size={15} className="spec-check" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Performance Advantages Strip (Enriches words & technical facts) */}
            <div className="about-performance-strip">
              <div className="perf-item">
                <ThermometerSnowflake size={16} className="perf-icon" />
                <span>Thermal barrier reduces AC cooling load by up to 20%</span>
              </div>
              <div className="perf-item">
                <VolumeX size={16} className="perf-icon" />
                <span>Acoustic sound damping for quiet, echo-free interiors</span>
              </div>
              <div className="perf-item">
                <Flame size={16} className="perf-icon" />
                <span>Class 0 fire propagation rating on certified gypsum boards</span>
              </div>
            </div>
          </div>

          {/* Right Column: About Information */}
          <div className="about-info-col">
            <div className="section-header left-aligned">
              <span className="section-kicker">About {companyConfig.name}</span>
              <h2 className="section-title">
                Mastering the Art of <br />
                Gypsum Ceiling Architecture
              </h2>
              <div className="gold-divider left-aligned"></div>
              <p className="section-desc">
                We are specialized gypsum false ceiling and acoustic drywall contractors. 
                From minimalist single-level apartment drops to multi-tiered warm cove ceilings and soundproof office partitions, 
                our senior ceiling mechanics transform uneven concrete slabs into pristine, illuminated architectural surfaces.
              </p>
            </div>

            <div className="about-points-list">
              {specializedPoints.map((point, index) => (
                <div key={index} className="about-point-card">
                  <div className="point-index">0{index + 1}</div>
                  <div className="point-content">
                    <h3 className="point-title">{point.title}</h3>
                    <p className="point-desc">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-action-row">
              <a href="#designs" className="btn btn-primary">
                <span>Browse Ceiling Catalog</span>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Request Site Laser Survey</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
