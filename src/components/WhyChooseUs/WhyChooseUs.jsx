import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Ruler, 
  Sparkles, 
  Palette, 
  Clock, 
  CheckCircle2, 
  XCircle 
} from 'lucide-react';
import { WHY_CHOOSE_US_POINTS } from '../../data/projects';
import './WhyChooseUs.css';

const whyIcons = {
  ShieldCheck,
  Award,
  Ruler,
  Sparkles,
  Palette,
  Clock
};

export default function WhyChooseUs() {
  const comparisonItems = [
    {
      feature: "Gypsum Plasterboard Brand",
      us: "100% Certified Saint-Gobain Gyproc / Knauf (12.5mm)",
      market: "Unbranded local chalky boards (8-10mm thin)"
    },
    {
      feature: "Steel Suspension Framework",
      us: "0.50mm BMT Galvanized Iron (GI) rust-proof sections",
      market: "0.30mm - 0.35mm flimsy recycled non-galvanized metal"
    },
    {
      feature: "Joint & Crack Prevention",
      us: "Perforated paper joint tape + Dual skim coat (Level 5)",
      market: "Loose fiberglass mesh with single putty pass (cracks in 6 months)"
    },
    {
      feature: "Ceiling Level & Alignment",
      us: "3D Digital Laser calibrated datum lines (±1mm true level)",
      market: "Manual water-tube leveling with noticeable undulations"
    },
    {
      feature: "Cove Light Trough Profile",
      us: "Engineered 75mm lip preventing direct LED diode glare",
      market: "Shallow lip exposing raw LED dots and hotspots"
    }
  ];

  return (
    <section className="section" id="why-us">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Guaranteed Workmanship</span>
          <h2 className="section-title">Why Choose Our Gypsum Team</h2>
          <div className="gold-divider"></div>
          <p className="section-desc">
            We focus exclusively on drywall gypsum craftsmanship with zero shortcuts in materials, 
            framework gauge, or surface joint preparation. Compare our technical standards below.
          </p>
        </div>

        {/* 6 Key Benchmarks Grid */}
        <div className="why-grid">
          {WHY_CHOOSE_US_POINTS.map((item, index) => {
            const Icon = whyIcons[item.iconName] || ShieldCheck;
            return (
              <div key={index} className="why-card">
                <div className="why-icon-box">
                  <Icon size={22} />
                </div>
                <h3 className="why-card-title">{item.title}</h3>
                <p className="why-card-desc">{item.description}</p>
                <div className="why-bottom-accent"></div>
              </div>
            );
          })}
        </div>

        {/* Technical Material Benchmark Comparison Table (Rich Words & Technical Value) */}
        <div className="material-benchmark-box">
          <div className="benchmark-header">
            <h3 className="benchmark-title">Material Specification Comparison</h3>
            <p className="benchmark-subtitle">Why genuine Saint-Gobain Gyproc & 0.50mm GI steel framing protects your ceiling investment</p>
          </div>

          <div className="benchmark-table-wrapper">
            <table className="benchmark-table">
              <thead>
                <tr>
                  <th>Engineering Parameter</th>
                  <th className="th-us">Our Installation Standard</th>
                  <th className="th-market">Local Commercial Contractors</th>
                </tr>
              </thead>
              <tbody>
                {comparisonItems.map((row, idx) => (
                  <tr key={idx}>
                    <td className="td-feature"><strong>{row.feature}</strong></td>
                    <td className="td-us">
                      <div className="comp-cell">
                        <CheckCircle2 size={16} className="check-gold" />
                        <span>{row.us}</span>
                      </div>
                    </td>
                    <td className="td-market">
                      <div className="comp-cell">
                        <XCircle size={16} className="cross-gray" />
                        <span>{row.market}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
