// Curated Realistic Gypsum Ceiling & Wall Panel Designs — Avazan Group (افازان م.م.ح)
// 100% Genuine completed project photographs and technical drywall execution specifications

export const DESIGN_CATEGORIES = [
  {
    id: "cove-lighting",
    name: "Concealed Cove Ceilings",
    shortTitle: "Cove Lighting (إضاءة مخفية)",
    description: "Precision light troughs engineered with calibrated 75mm upstand lips that completely hide LED diodes while reflecting an ultra-smooth, warm wash of indirect light across the ceiling plane.",
    dropDepth: "110mm - 140mm (4.5 - 5.5 inches)",
    idealHeight: "Living rooms, majlis, TV lounges & master suites",
    lightingType: "High-CRI 2835 120-LED/m warm 3000K ribbon strips (إضاءة مخفية)",
    tag: "Indirect Illumination",
    iconName: "Sun"
  },
  {
    id: "multi-tier",
    name: "Multi-Tier & Tray Ceilings",
    shortTitle: "Tiered Ceilings (متعددة المستويات)",
    description: "Multi-level suspended structures featuring cascading floating tiers, nested rectangular drops, and integrated perimeter light channels. Engineered to establish architectural depth in open spaces.",
    dropDepth: "140mm - 200mm (5.5 - 8 inches)",
    idealHeight: "Villas, luxury majlis & high-ceiling living halls",
    lightingType: "Multi-circuit warm cove glow + recessed accent downlights",
    tag: "Architectural Depth",
    iconName: "Layers"
  },
  {
    id: "single-layer",
    name: "Single Layer Ceilings",
    shortTitle: "Single Layer (سقف ناعم مستوي)",
    description: "Sleek, minimalist single-plane gypsum drops engineered for contemporary apartments and homes with standard ceiling heights. Conceals uneven RCC slabs and conduits while maximizing headroom.",
    dropDepth: "75mm - 90mm (3 - 3.5 inches)",
    idealHeight: "Standard 9.0 ft to 10.0 ft apartments & bedrooms",
    lightingType: "Recessed 7W/9W warm LED spotlights + Shadow edge reveal",
    tag: "Minimalist & Clean",
    iconName: "Minus"
  },
  {
    id: "gypsum-decor",
    name: "Gypsum Decor & POP",
    shortTitle: "Decor & POP (جبس ديكور وبراويز)",
    description: "Handcrafted Plaster of Paris (POP) center rosettes, classical perimeter cornices, neoclassical wall frame mouldings (براويز جبس), and decorative display niches.",
    dropDepth: "Custom relief depth from 30mm to 80mm",
    idealHeight: "Classical drawing rooms, formal majlis & luxury salons",
    lightingType: "Accent cove grazing + warm directional picture lights",
    tag: "Handcrafted Art",
    iconName: "Sparkles"
  },
  {
    id: "partitions",
    name: "Wall Panels & Partitions",
    shortTitle: "Partitions (قواطع وألواح جدران)",
    description: "High-acoustic drywall gypsum partition walls and architectural 3D fluted gypsum wall panels built on heavy-gauge GI steel studs with high-density rockwool sound isolation (up to 52 dB).",
    dropDepth: "Wall thickness: 75mm, 100mm or 120mm",
    idealHeight: "Floor-to-ceiling drywall enclosures up to 4.5 meters",
    lightingType: "Integrated display niche micro-spots & vertical linear diffusers",
    tag: "Acoustic Separation",
    iconName: "Columns"
  }
];

export const GYPSUM_DESIGNS = [
  // 1. Concentric Multi-Tier Cove Ceiling (Flagship Masterpiece)
  {
    id: "des-multi-01",
    name: "Concentric Multi-Tier Cove Ceiling",
    nameAr: "سقف صالة متدرج بإضاءة مخفية",
    category: "Multi-Tier & Tray Ceilings",
    categoryId: "multi-tier",
    image: "/images/hero-ceiling.jpg", // Signature client photo!
    description: "Flagship multi-layered geometric stepped ceiling. Multiple nested rectangular gypsum tiers floating beneath one another, each fitted with concealed warm cove troughs casting an unbroken ambient glow across the ceiling plane.",
    layers: "Triple Cascading Layers (200mm Total Drop)",
    boardType: "12.5mm Saint-Gobain Gyproc / Knauf Certified Boards",
    framing: "0.50mm BMT Heavy-Duty Galvanized Iron (GI) Suspension Grid",
    lighting: "Multi-tier Concealed 3000K Warm LED Cove + Recessed Downlights",
    idealFor: "Luxury Living Rooms, Majlis & Master Salons",
    dropSpec: "Total height drop: 200mm (best with 9.5 ft+ ceilings)",
    loadBearing: "Reinforced structural slab bracket for heavy center chandelier",
    isFeatured: true
  },

  // 2. Perimeter Floating Drop with Hidden Light
  {
    id: "des-cove-01",
    name: "Perimeter Floating Drop with Hidden Light",
    nameAr: "سقف ساقط بإضاءة مخفية",
    category: "Concealed Cove Ceilings",
    categoryId: "cove-lighting",
    image: "/images/portfolio/ceiling-01.jpg",
    description: "Crisp perimeter border with a recessed cove channel projecting unbroken warm indirect light. Preserves full slab height in the room center for maximum headroom while neatly routing AC pipes.",
    layers: "Perimeter Step (125mm Drop)",
    boardType: "12.5mm Knauf Standard Plasterboard with Mitered Corners",
    framing: "GI 0.50mm BMT Perimeter & Intermediate Channels @ 400mm c/c",
    lighting: "High-CRI 2835 Warm White 3000K Hidden Cove Light (إضاءة مخفية)",
    idealFor: "Bedrooms, Formal Lounges & Dining Areas",
    dropSpec: "Total height drop: 125mm (perimeter only)",
    loadBearing: "Center slab clearance for standard ceiling fans",
    isFeatured: true
  },

  // 3. Suspended Rectangular Living Room Tray
  {
    id: "des-tray-01",
    name: "Suspended Rectangular Living Room Tray",
    nameAr: "سقف صالة مستطيل بإنارة مخفية",
    category: "Multi-Tier & Tray Ceilings",
    categoryId: "multi-tier",
    image: "/images/portfolio/ceiling-03.jpg",
    description: "Clean rectangular false ceiling with recessed inner cove and flush-mounted warm spotlights. Perfectly frames living room seating arrangements and large window sightlines.",
    layers: "Double Tier Rectangular Tray (120mm Drop)",
    boardType: "12.5mm Saint-Gobain Gyproc Plasterboard",
    framing: "Galvanized Steel Suspension Grid with Precision Laser Leveling",
    lighting: "Continuous Cove Perimeter + 4-Corner Accent Downlights",
    idealFor: "Rectangular Living Rooms, Dining Halls & Executive Majlis",
    dropSpec: "Drop: 120mm along perimeter, center recessed",
    loadBearing: "Reinforced twin anchor points for lighting fixtures",
    isFeatured: true
  },

  // 4. Floating Central Island Ceiling
  {
    id: "des-cove-02",
    name: "Floating Central Island Ceiling",
    nameAr: "سقف معلق بجزيرة مضيئة",
    category: "Concealed Cove Ceilings",
    categoryId: "cove-lighting",
    image: "/images/portfolio/ceiling-06.jpg",
    description: "Central suspended gypsum raft with 360-degree perimeter halo cove lighting and four corner downlights, creating a luxurious floating effect without direct diode glare.",
    layers: "Suspended Center Raft (130mm Drop)",
    boardType: "12.5mm High-Density Gypsum Board",
    framing: "Heavy-Duty Dual-Cross Channel GI Grid",
    lighting: "360-Degree Perimeter Halo Cove Glow (3000K)",
    idealFor: "Master Bedrooms, Study Lounges & Reception Suites",
    dropSpec: "Total height drop: 130mm",
    loadBearing: "Multi-point suspension grid anchored directly to RCC slab",
    isFeatured: false
  },

  // 5. Stepped Architectural Cove Trough
  {
    id: "des-cove-03",
    name: "Stepped Architectural Cove Trough",
    nameAr: "تفاصيل مسار الإضاءة المخفية",
    category: "Concealed Cove Ceilings",
    categoryId: "cove-lighting",
    image: "/images/portfolio/decor-03.jpg",
    description: "Specialized cove trough with a 75mm upstand lip that completely conceals LED strips while bouncing smooth indirect illumination across the ceiling.",
    layers: "Architectural Cove Profile (110mm Drop)",
    boardType: "12.5mm Moisture-Resistant Gypsum Board",
    framing: "Pre-Formed GI Cove Light Profiles & Hangers",
    lighting: "High-Efficiency 240 LED/m Warm Strip (إضاءة مخفية)",
    idealFor: "Living Rooms, TV Lounges & Modern Apartments",
    dropSpec: "Drop: 110mm",
    loadBearing: "Rigid perimeter framing",
    isFeatured: false
  },

  // 6. Minimalist Single Plane Flush Ceiling
  {
    id: "des-single-01",
    name: "Minimalist Single Plane Flush Ceiling",
    nameAr: "سقف ناعم مستوي مع سبوت لايت",
    category: "Single Layer Ceilings",
    categoryId: "single-layer",
    image: "/images/portfolio/ceiling-05.jpg",
    description: "Monolithic smooth false ceiling with flush-mounted micro spotlights and shadow reveal edges. Engineered for standard ceiling heights to route electrical cables and AC lines neatly.",
    layers: "Single Plane (85mm Drop)",
    boardType: "12.5mm Saint-Gobain Gyproc Regular Plasterboard",
    framing: "GI Ceiling Sections @ 400mm c/c with Anti-Vibration Hangers",
    lighting: "Warm 3000K Recessed COB Spotlights + 10mm Shadow Reveal",
    idealFor: "Modern Apartments, Compact Bedrooms & Hallways",
    dropSpec: "Total height drop: 85mm to 95mm",
    loadBearing: "Reinforced fan clamp hook tested up to 25 kg",
    isFeatured: false
  },

  // 7. Classical Wall Mouldings & Arched Niches
  {
    id: "des-decor-01",
    name: "Classical Wall Mouldings & Arched Niches",
    nameAr: "براويز جبس جدارية وأقواس",
    category: "Gypsum Decor & POP",
    categoryId: "gypsum-decor",
    image: "/images/portfolio/decor-01.jpg",
    description: "Artisan gypsum wall picture frames (براويز جبس), classical perimeter cornices, and recessed arched display niches designed to add refined architectural character.",
    layers: "Applied Gypsum Wall Mouldings & Cornices",
    boardType: "High-Purity Cast Gypsum (>95% Purity)",
    framing: "Direct Wall Anchor & Jute Tensile Reinforcement",
    lighting: "Integrated Micro-Spot Accentuation",
    idealFor: "Majlis Walls, Dining Rooms & Villa Foyers",
    dropSpec: "Relief depth: 30mm to 60mm",
    loadBearing: "Wall mounted decorative detailing",
    isFeatured: true
  },

  // 8. Handcrafted POP Rosette & Classic Ceiling Medallion
  {
    id: "des-decor-02",
    name: "Handcrafted POP Rosette & Cornice Medallion",
    nameAr: "روزيت وقبة جبسية كلاسيكية",
    category: "Gypsum Decor & POP",
    categoryId: "gypsum-decor",
    image: "/images/portfolio/decor-02.jpg",
    description: "Plaster of Paris central medallion hand-cast and finished with botanical relief details, engineered to anchor heavy crystal chandeliers safely.",
    layers: "Hand-Molded POP Centerpiece & Crown Moulding",
    boardType: "Pure Grade Gypsum Plaster of Paris Casting",
    framing: "Direct Slab Structural Anchor Tested up to 60 kg",
    lighting: "Chandelier & Wall Sconce Accentuation",
    idealFor: "Neoclassical Majlis, Luxury Dining Rooms & Ballrooms",
    dropSpec: "Relief thickness: 40mm to 70mm",
    loadBearing: "Heavy chandelier structural anchor point",
    isFeatured: false
  },

  // 9. Architectural Fluted Gypsum Wall Panel
  {
    id: "des-panel-01",
    name: "Architectural Fluted Gypsum Wall Panel",
    nameAr: "ألواح جدران مضلعة مع إضاءة",
    category: "Wall Panels & Partitions",
    categoryId: "partitions",
    image: "/images/portfolio/panels-02.jpg",
    description: "3D fluted plasterboard wall installation featuring concealed vertical LED accent lighting and shelving integration for modern TV feature walls.",
    layers: "Fluted 3D Gypsum Cladding",
    boardType: "12.5mm Impact-Resistant Gypsum Boards",
    framing: "GI Heavy Stud Sub-Structure",
    lighting: "Vertical Recessed 3000K Linear LED Strips",
    idealFor: "TV Feature Walls, Living Room Dividers & Office Receptions",
    dropSpec: "Wall projection: 120mm to 140mm",
    loadBearing: "Reinforced internal timber framing for TV mount",
    isFeatured: true
  },

  // 10. Acoustic Drywall Partition with TV Cavity
  {
    id: "des-panel-02",
    name: "Acoustic Drywall Partition with TV Cavity",
    nameAr: "قواطع جبس بورد عازلة للصوت",
    category: "Wall Panels & Partitions",
    categoryId: "partitions",
    image: "/images/portfolio/panels-01.jpg",
    description: "High-acoustic double-layer drywall partition on 70mm GI steel studs with 50mm rockwool insulation (52 dB sound attenuation) for complete residential and office privacy.",
    layers: "Double Layer Gypsum (Each Side) + Acoustic Infill",
    boardType: "12.5mm Saint-Gobain SoundShield Gyproc",
    framing: "70mm Heavy Gauge GI Studs & Floor/Ceiling Tracks",
    lighting: "Pre-routed Conduits for TV Cables & Power Sockets",
    idealFor: "Bedroom Dividers, Office Meeting Rooms & Media Rooms",
    dropSpec: "Wall thickness: 120mm",
    loadBearing: "Internal steel reinforcement for wall-hung consoles",
    isFeatured: false
  }
];
