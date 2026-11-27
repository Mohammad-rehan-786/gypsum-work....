import React from 'react';
import { 
  Ruler, 
  Grid, 
  Layers, 
  Sparkles, 
  Sun, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import './Process.css';

const steps = [
  {
    stepNumber: "01",
    title: "3D Laser Survey & Level Calibration",
    icon: Ruler,
    duration: "Day 1 (Morning)",
    desc: "We perform digital 3D laser leveling to establish a benchmark datum line across all walls. Slab undulations, ceiling beam drops, and electrical conduit routes are mapped to calculate the exact ceiling drop without compromising room headroom.",
    specs: "Tolerance: ±1mm true level across 20-meter span"
  },
  {
    stepNumber: "02",
    title: "Heavy-Gauge Galvanized GI Framing",
    icon: Grid,
    duration: "Day 1 - Day 2",
    desc: "Installation of rust-proof 0.50mm BMT Galvanized Iron (GI) perimeter channels anchored to concrete with metal expansion plugs at 400mm centers. Intermediate channels and ceiling angles form an ultra-rigid suspension grid that prevents sagging.",
    specs: "0.50mm BMT zinc-coated GI steel, 400mm c/c grid spacing"
  },
  {
    stepNumber: "03",
    title: "Gypsum Board Cladding & Cove Troughs",
    icon: Layers,
    duration: "Day 2 - Day 3",
    desc: "12.5mm Saint-Gobain Gyproc / Knauf boards (or green moisture-resistant boards in dining/kitchen zones) are fastened with drywall screws. Stepped perimeter coves, curtain pelmets, and AC return air slots are framed with high-accuracy mitered corners.",
    specs: "Countersunk screws @ 150mm perimeter / 200mm center spacing"
  },
  {
    stepNumber: "04",
    title: "Anti-Crack Taping & Level 5 Skim Coating",
    icon: Sparkles,
    duration: "Day 3 - Day 4",
    desc: "All tapered board joints are reinforced with perforated joint tape and embedded in two coats of premium jointing compound. The entire ceiling is skim-coated and machine-sanded to a Level 5 finish, eliminating ridges under raking light.",
    specs: "Perforated paper joint tape + dual-pass plaster compound"
  },
  {
    stepNumber: "05",
    title: "Light Cutouts & Final Illumination Testing",
    icon: Sun,
    duration: "Day 4 - Day 5",
    desc: "Hole-saw cutouts for downlights and installation of continuous warm 3000K LED strips in cove troughs. Complete raking-light inspection is conducted before final client handover.",
    specs: "Glare-free calibrated cove trough lip depth (75mm)"
  }
];

export default function Process() {
  return (
    <section className="section section-bg-secondary" id="process">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Precision Engineering Standard</span>
          <h2 className="section-title">How We Install Your Gypsum Ceiling</h2>
          <div className="gold-divider"></div>
          <p className="section-desc">
            Our 5-stage gypsum installation workflow ensures laser-level true alignment, 
            zero structural sagging, and seamless anti-crack jointing for decades of lasting beauty.
          </p>
        </div>

        <div className="process-timeline-grid">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="process-step-card">
                <div className="step-card-header">
                  <span className="step-num">{item.stepNumber}</span>
                  <div className="step-icon-wrap">
                    <Icon size={20} />
                  </div>
                  <span className="step-duration">{item.duration}</span>
                </div>

                <h3 className="step-title">{item.title}</h3>
                <p className="step-desc">{item.desc}</p>

                <div className="step-spec-badge">
                  <CheckCircle2 size={13} className="step-spec-icon" />
                  <span>{item.specs}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="process-bottom-cta">
          <span>Want an on-site demonstration and laser level measurement for your rooms?</span>
          <a href="#contact" className="btn btn-primary btn-sm">
            <span>Book Site Laser Survey</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

