import React, { useState, useRef } from 'react';
import { 
  MapPin, 
  Layers, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  Sliders
} from 'lucide-react';
import { COMPLETED_PROJECTS } from '../../data/projects';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import './OurWork.css';

export default function OurWork() {
  const [activeProject, setActiveProject] = useState(COMPLETED_PROJECTS[0]);
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handlePointerDown = (e) => {
    updatePosition(e.clientX);
    const onPointerMove = (moveEvent) => {
      updatePosition(moveEvent.clientX);
    };
    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const getProjectWhatsAppUrl = (proj) => {
    const text = `Hello ${companyConfig.name}, I am reviewing your completed project "${proj.title}" (${proj.location}).\nI have a similar room and would like to get an estimated quote for gypsum ceiling work.`;
    return createWhatsAppUrl(text);
  };

  return (
    <section className="section" id="our-work">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Verified Site Work</span>
          <h2 className="section-title">Completed Gypsum Projects</h2>
          <div className="gold-divider"></div>
          <p className="section-desc">
            Explore authentic site transformations. Compare raw RCC concrete slabs with 
            finished, precision-illuminated multi-tier gypsum false ceilings.
          </p>
        </div>

        {/* Featured Project Showcase with Pixel-Perfect Before & After Slider */}
        {activeProject.hasBeforeAfter && (
          <div className="before-after-feature-card">
            <div className="feature-header">
              <div className="feature-title-group">
                <span className="feature-badge">Interactive Site Transformation</span>
                <h3 className="feature-project-name">{activeProject.title}</h3>
                <div className="feature-meta">
                  <span className="meta-item"><MapPin size={14} /> {activeProject.location}</span>
                  <span className="meta-item"><Layers size={14} /> {activeProject.area}</span>
                  <span className="meta-item"><Calendar size={14} /> Completed: {activeProject.completionYear}</span>
                </div>
              </div>
              <div className="feature-slider-hint">
                <Sliders size={15} />
                <span>Drag slider or click anywhere to compare</span>
              </div>
            </div>

            {/* Slider Container with 100% responsive clip-path */}
            <div 
              className="before-after-slider-container"
              ref={containerRef}
              onPointerDown={handlePointerDown}
            >
              {/* After Image (Full background) */}
              <img 
                src={activeProject.afterImage} 
                alt="After: Finished gypsum false ceiling" 
                className="slider-image after-img"
                draggable={false}
              />
              <span className="slider-label after-label">After: Gypsum False Ceiling</span>

              {/* Before Image (Cleanly clipped via CSS clip-path) */}
              <div 
                className="before-image-clipper" 
                style={{ clipPath: `inset(0 calc(100% - ${sliderPosition}%) 0 0)` }}
              >
                <img 
                  src={activeProject.beforeImage} 
                  alt="Before: Bare concrete ceiling" 
                  className="slider-image before-img"
                  draggable={false}
                />
                <span className="slider-label before-label">Before: Bare RCC Concrete</span>
              </div>

              {/* Draggable Divider Line & Handle */}
              <div 
                className="slider-divider" 
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="slider-handle">
                  <div className="handle-arrows">‹ ›</div>
                </div>
              </div>
            </div>

            {/* Project Details Footer */}
            <div className="feature-details-grid">
              <div className="details-col">
                <h4 className="details-subhead">Scope of Gypsum Work</h4>
                <ul className="details-checklist">
                  {activeProject.scopeOfWork.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} className="detail-check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="details-col">
                <h4 className="details-subhead">Installed Materials</h4>
                <p className="details-materials-text">{activeProject.materials}</p>

                <div className="details-action-wrap">
                  <a
                    href={getProjectWhatsAppUrl(activeProject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageCircle size={15} />
                    <span>Enquire About Similar Project</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Completed Projects Grid */}
        <div className="completed-projects-grid">
          {COMPLETED_PROJECTS.map((proj) => (
            <div 
              key={proj.id} 
              className={`project-card ${activeProject.id === proj.id ? 'active-project' : ''}`}
              onClick={() => setActiveProject(proj)}
            >
              <div className="project-card-image-box">
                <img src={proj.image} alt={proj.title} className="proj-card-img" loading="lazy" />
                <span className="proj-card-cat">{proj.category}</span>
                {proj.hasBeforeAfter && (
                  <span className="proj-before-after-tag">Before & After Available</span>
                )}
              </div>

              <div className="project-card-info">
                <h4 className="proj-title">{proj.title}</h4>
                <div className="proj-location-row">
                  <MapPin size={13} className="proj-pin-icon" />
                  <span>{proj.location}</span>
                </div>
                <p className="proj-summary">{proj.summary}</p>
                <div className="proj-footer-row">
                  <span className="proj-area-tag">{proj.area}</span>
                  <a 
                    href={getProjectWhatsAppUrl(proj)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-enquire-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Enquire</span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
