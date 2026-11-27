import React from 'react';
import { 
  Minus, 
  Layers, 
  Layers2, 
  RectangleHorizontal, 
  Circle, 
  Square, 
  Sun, 
  Shapes, 
  Maximize, 
  Sparkles, 
  Columns, 
  Wand2,
  ArrowRight,
  Ruler,
  Compass
} from 'lucide-react';
import { DESIGN_CATEGORIES } from '../../data/designs';
import './DesignCategories.css';

// Map icon strings to Lucide components
const iconMap = {
  Minus,
  Layers,
  Layers2,
  RectangleHorizontal,
  Circle,
  Square,
  Sun,
  Shapes,
  Maximize,
  Sparkles,
  Columns,
  Wand2
};

// Thumbnail mapping for each of the 12 categories
const categoryThumbnails = {
  'single-layer': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  'double-layer': 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80',
  'multi-layer': '/images/hero-ceiling.jpg',
  'rectangle': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
  'round': 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
  'square': 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=600&q=80',
  'cove-lighting': '/images/hero-ceiling.jpg',
  'geometric': 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=600&q=80',
  'decorative-border': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80',
  'pop-ceiling': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  'partitions': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
  'custom-designs': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80'
};

export default function DesignCategories({ onSelectCategory }) {
  const handleCategoryClick = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    const galleryElement = document.querySelector('#designs');
    if (galleryElement) {
      galleryElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">12 Architectural Classifications</span>
          <h2 className="section-title">Gypsum Design Categories</h2>
          <div className="gold-divider"></div>
          <p className="section-desc">
            Explore our 12 specialized gypsum ceiling and drywall partition classifications. 
            Each category is engineered to exact elevation drops, GI framework spacing, and lighting profiles for modern homes and commercial spaces.
          </p>
        </div>

        <div className="categories-grid">
          {DESIGN_CATEGORIES.map((cat, index) => {
            const IconComponent = iconMap[cat.iconName] || Layers;
            const thumb = categoryThumbnails[cat.id];

            return (
              <div 
                key={cat.id} 
                className="category-card"
                onClick={() => handleCategoryClick(cat.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleCategoryClick(cat.name)}
              >
                <div className="category-img-wrap">
                  <img src={thumb} alt={cat.name} className="category-img" loading="lazy" />
                  <div className="category-overlay"></div>
                  <span className="category-tag">{cat.tag}</span>
                  <div className="category-num">{String(index + 1).padStart(2, '0')}</div>
                </div>

                <div className="category-content">
                  <div className="category-header-row">
                    <div className="category-icon-box">
                      <IconComponent size={18} />
                    </div>
                    <h3 className="category-name">{cat.name}</h3>
                  </div>

                  <p className="category-desc">{cat.description}</p>

                  {/* Practical Technical Specs (Enriches words & info) */}
                  <div className="category-tech-specs">
                    <div className="tech-spec-row">
                      <Ruler size={13} className="tech-icon" />
                      <span><strong>Ceiling Drop:</strong> {cat.dropDepth}</span>
                    </div>
                    <div className="tech-spec-row">
                      <Compass size={13} className="tech-icon" />
                      <span><strong>Suitability:</strong> {cat.idealHeight}</span>
                    </div>
                  </div>

                  <div className="category-footer">
                    <span className="category-link-text">Browse {cat.shortTitle} Designs</span>
                    <ArrowRight size={14} className="category-arrow" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
