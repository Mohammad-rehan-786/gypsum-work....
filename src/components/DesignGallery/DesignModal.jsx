import React, { useState, useEffect } from 'react';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  MessageCircle, 
  Check, 
  Layers, 
  ShieldCheck, 
  Sun, 
  Compass, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { companyConfig, createWhatsAppUrl } from '../../config/company';

export default function DesignModal({ design, onClose, onSelectForQuote }) {
  const [zoomLevel, setZoomLevel] = useState(1);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.35, 2.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.35, 1));
  const handleResetZoom = () => setZoomLevel(1);

  const whatsAppUrl = createWhatsAppUrl(
    `Hello ${companyConfig.name}, I am reviewing your Gypsum Board Catalog and would like full installation details for:\n` +
    `• Design: ${design.name}\n` +
    `• Category: ${design.category}\n` +
    `• Layer Spec: ${design.layers}\n` +
    `• Board Spec: ${design.boardType || '12.5mm Plasterboard'}\n\n` +
    `Please share pricing per square foot and site inspection availability.`
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="design-modal-container" 
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Preview">
          <X size={22} />
        </button>

        <div className="design-modal-layout">
          {/* Left: Interactive Image with Zoom Controls */}
          <div className="modal-image-col">
            <div className="modal-image-stage">
              <div 
                className="modal-image-scaler"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img 
                  src={design.image} 
                  alt={design.name} 
                  className="modal-full-img" 
                />
              </div>

              {/* Floating Zoom Controls */}
              <div className="modal-zoom-controls">
                <button 
                  onClick={handleZoomIn} 
                  className="zoom-btn" 
                  title="Zoom In"
                  disabled={zoomLevel >= 2.5}
                >
                  <ZoomIn size={18} />
                </button>
                <button 
                  onClick={handleZoomOut} 
                  className="zoom-btn" 
                  title="Zoom Out"
                  disabled={zoomLevel <= 1}
                >
                  <ZoomOut size={18} />
                </button>
                {zoomLevel > 1 && (
                  <button 
                    onClick={handleResetZoom} 
                    className="zoom-btn reset" 
                    title="Reset Zoom"
                  >
                    <RotateCcw size={16} />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="zoom-hint">
                {zoomLevel > 1 ? 'Drag image or use buttons to navigate detail' : 'Click Zoom to inspect joint finish & cove alignment'}
              </div>
            </div>
          </div>

          {/* Right: Technical Gypsum Specifications */}
          <div className="modal-specs-col">
            <div className="modal-specs-header">
              <span className="modal-cat-pill">{design.category}</span>
              <h2 className="modal-design-title">{design.name}</h2>
              <p className="modal-design-summary">{design.description}</p>
            </div>

            <div className="modal-spec-grid">
              <div className="spec-card">
                <div className="spec-card-icon">
                  <Layers size={18} />
                </div>
                <div className="spec-card-details">
                  <span className="spec-card-label">Elevation / Layers</span>
                  <strong className="spec-card-value">{design.layers}</strong>
                </div>
              </div>

              <div className="spec-card">
                <div className="spec-card-icon">
                  <ShieldCheck size={18} />
                </div>
                <div className="spec-card-details">
                  <span className="spec-card-label">Gypsum Board Grade</span>
                  <strong className="spec-card-value">{design.boardType || '12.5mm Saint-Gobain Gyproc'}</strong>
                </div>
              </div>

              <div className="spec-card">
                <div className="spec-card-icon">
                  <Sun size={18} />
                </div>
                <div className="spec-card-details">
                  <span className="spec-card-label">Lighting Provisions</span>
                  <strong className="spec-card-value">{design.lighting || 'Concealed LED Cove & Spots'}</strong>
                </div>
              </div>

              <div className="spec-card">
                <div className="spec-card-icon">
                  <Compass size={18} />
                </div>
                <div className="spec-card-details">
                  <span className="spec-card-label">Recommended Placement</span>
                  <strong className="spec-card-value">{design.idealFor}</strong>
                </div>
              </div>
            </div>

            {/* Installation Guarantee Banner */}
            <div className="modal-guarantee-box">
              <div className="guarantee-head">
                <Sparkles size={16} className="guarantee-icon" />
                <span>Our Finishing Standards</span>
              </div>
              <ul className="guarantee-items">
                <li>Heavy-gauge GI perimeter framework with laser level accuracy</li>
                <li>Perforated fiber joint tape + dual skim coat (Level 5 finish)</li>
                <li>Zero-glare cove trough lip depth calibrated for even light spread</li>
              </ul>
            </div>

            {/* CTAs */}
            <div className="modal-actions-area">
              <a 
                href={whatsAppUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp modal-action-btn"
              >
                <MessageCircle size={18} />
                <span>Enquire via WhatsApp</span>
              </a>

              <button 
                onClick={() => onSelectForQuote(design)} 
                className="btn btn-secondary modal-action-btn"
              >
                <span>Calculate Room Quote</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

