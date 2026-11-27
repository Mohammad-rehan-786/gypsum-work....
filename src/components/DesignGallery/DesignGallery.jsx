import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Maximize2, 
  MessageCircle, 
  Compass, 
  Layers, 
  X,
  Ruler,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { GYPSUM_DESIGNS, DESIGN_CATEGORIES } from '../../data/designs';
import { companyConfig, createWhatsAppUrl } from '../../config/company';
import DesignModal from './DesignModal';
import './DesignGallery.css';

export default function DesignGallery({ selectedCategory, onSelectCategory, onEnquireDesign }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(selectedCategory || 'ALL');
  const [previewDesign, setPreviewDesign] = useState(null);

  // Sync activeCategory when prop changes
  React.useEffect(() => {
    if (selectedCategory) {
      setActiveCategory(selectedCategory);
    }
  }, [selectedCategory]);

  const categoriesList = useMemo(() => {
    return ['ALL', ...DESIGN_CATEGORIES.map(c => c.name)];
  }, []);

  const activeCategoryMeta = useMemo(() => {
    if (activeCategory === 'ALL') return null;
    return DESIGN_CATEGORIES.find(c => c.name === activeCategory);
  }, [activeCategory]);

  const filteredDesigns = useMemo(() => {
    return GYPSUM_DESIGNS.filter(design => {
      const matchesCategory = activeCategory === 'ALL' || design.category === activeCategory;
      const matchesSearch = 
        design.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        design.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        design.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        design.idealFor.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const handleOpenPreview = (design) => {
    setPreviewDesign(design);
  };

  const handleClosePreview = () => {
    setPreviewDesign(null);
  };

  const getDirectWhatsAppUrl = (design) => {
    const text = `Hello ${companyConfig.name}, I am interested in this Gypsum Design:\n- Design: "${design.name}"\n- Category: ${design.category}\n- Layers: ${design.layers}\nPlease share the estimated cost per sq.ft and installation timeline.`;
    return createWhatsAppUrl(text);
  };

  return (
    <section className="section section-bg-secondary" id="designs">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-kicker">Signature Architectural Catalog</span>
          <h2 className="section-title">Gypsum Ceiling & Partition Gallery</h2>
          <div className="gold-divider"></div>
          <p className="section-desc">
            Explore authentic gypsum false ceiling patterns, cove light cutouts, and acoustic partitions. 
            Filter across all 12 architectural categories or search by room type.
          </p>
        </div>

        {/* Controls Bar: Search & Category Chips */}
        <div className="gallery-controls-card">
          <div className="gallery-search-wrap">
            <Search size={16} className="gallery-search-icon" />
            <input 
              type="text"
              placeholder="Search designs by name, room type, or feature (e.g. Cove, Rectangle, Master Bedroom)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gallery-search-input"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="gallery-clear-search"
                title="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* 12 Category Filter Chips */}
          <div className="category-chips-scroll">
            {categoriesList.map((cat) => {
              const count = cat === 'ALL' 
                ? GYPSUM_DESIGNS.length 
                : GYPSUM_DESIGNS.filter(d => d.category === cat).length;

              return (
                <button
                  key={cat}
                  className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    if (onSelectCategory) onSelectCategory(cat);
                  }}
                >
                  <span>{cat === 'ALL' ? 'All Gypsum Designs' : cat}</span>
                  <span className="chip-count">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Active Category Technical Summary Banner */}
          {activeCategoryMeta && (
            <div className="active-cat-summary-bar">
              <div className="cat-summary-left">
                <span className="cat-summary-badge">{activeCategoryMeta.tag}</span>
                <p className="cat-summary-text">{activeCategoryMeta.description}</p>
              </div>
              <div className="cat-summary-right">
                <div className="cat-spec-pill">
                  <Ruler size={12} />
                  <span><strong>Drop:</strong> {activeCategoryMeta.dropDepth}</span>
                </div>
                <div className="cat-spec-pill">
                  <Compass size={12} />
                  <span><strong>Best for:</strong> {activeCategoryMeta.idealHeight}</span>
                </div>
              </div>
            </div>
          )}

          <div className="gallery-status-bar">
            <span className="gallery-count">
              Showing <strong>{filteredDesigns.length}</strong> of {GYPSUM_DESIGNS.length} gypsum designs
            </span>
            {activeCategory !== 'ALL' && (
              <button 
                onClick={() => {
                  setActiveCategory('ALL');
                  if (onSelectCategory) onSelectCategory('ALL');
                }}
                className="filter-reset-btn"
              >
                Reset to All Designs
              </button>
            )}
          </div>
        </div>

        {/* Designs Grid */}
        {filteredDesigns.length > 0 ? (
          <div className="designs-grid">
            {filteredDesigns.map((design) => (
              <div key={design.id} className="design-card">
                {/* Image Container with Zoom & Hover Overlay */}
                <div 
                  className="design-media-box"
                  onClick={() => handleOpenPreview(design)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleOpenPreview(design)}
                  title="Click to preview full-screen and details"
                >
                  <img 
                    src={design.image} 
                    alt={design.name} 
                    className="design-img"
                    loading="lazy" 
                  />
                  <div className="design-media-overlay">
                    <span className="preview-pill">
                      <Maximize2 size={13} />
                      <span>Specifications</span>
                    </span>
                  </div>

                  <span className="design-category-badge">
                    {design.category}
                  </span>

                  {design.isFeatured && (
                    <span className="design-featured-badge">Featured</span>
                  )}
                </div>

                {/* Card Info */}
                <div className="design-card-body">
                  <div className="design-title-box">
                    <h3 className="design-title">{design.name}</h3>
                    {design.nameAr && <span className="design-ar-tag">{design.nameAr}</span>}
                  </div>
                  <p className="design-desc">{design.description}</p>

                  <div className="design-spec-mini">
                    <div className="spec-mini-item">
                      <Layers size={13} />
                      <span>{design.layers}</span>
                    </div>
                    <div className="spec-mini-item">
                      <Compass size={13} />
                      <span>{design.idealFor}</span>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="design-actions-row">
                    <button 
                      onClick={() => handleOpenPreview(design)} 
                      className="btn btn-secondary btn-sm"
                    >
                      <span>Specifications</span>
                    </button>

                    <a
                      href={getDirectWhatsAppUrl(design)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm"
                      title="Enquire on WhatsApp about this design"
                    >
                      <MessageCircle size={14} />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="gallery-empty-state">
            <p className="empty-title">No gypsum designs found matching your search</p>
            <p className="empty-desc">Try clearing your search term or selecting a different category.</p>
            <button 
              onClick={() => { setSearchTerm(''); setActiveCategory('ALL'); }}
              className="btn btn-primary btn-sm"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox / Specification Modal */}
      {previewDesign && (
        <DesignModal 
          design={previewDesign} 
          onClose={handleClosePreview}
          onSelectForQuote={(design) => {
            handleClosePreview();
            if (onEnquireDesign) {
              onEnquireDesign(design);
            }
          }}
        />
      )}
    </section>
  );
}
