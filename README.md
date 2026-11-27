# GypsPro — Premium Gypsum Board Design & False Ceiling Website

A modern, high-converting web application built exclusively for a **Gypsum Board Design, False Ceiling, POP Craft, and Acoustic Partition** installation business.

---

## 🌟 Key Highlights & Exclusivity

- **100% Gypsum & POP Focused**: Strictly dedicated to gypsum false ceilings, drywall partitions, cove light troughs, and POP designs. Zero unrelated furniture, modular kitchens, or generic home decor.
- **Modern Architectural Aesthetic**: Warm white (`#FAF8F5`) and light beige backgrounds, charcoal typography (`#1C1B1A`), and champagne gold accents (`#C5A880`).
- **Interactive Design Gallery**:
  - Filter across all **12 official gypsum categories**
  - Instant live keyword search (e.g. *Cove, Multi-Layer, Master Bedroom, Minimalist*)
  - Full-screen modal lightbox with zoom controls and technical drywall specifications (sheet thickness, GI framing gauge, cove lighting depth, Level 5 joint finishing)
  - Individual WhatsApp enquiry button with pre-filled design name
- **Interactive "Before & After" Site Transformation Slider**:
  - Drag to compare bare RCC concrete slab with electrical pipes vs completed glowing multi-tiered gypsum false ceiling
- **Design Enquiry System**:
  - Interactive estimate form (Name, Phone, Selected Gypsum Pattern, Room Size in sq.ft, Location, Custom Needs)
  - Automatically formats and launches a rich WhatsApp quotation message
  - Direct telephone call button
  - Floating WhatsApp button with gentle reminder tooltip
  - Google Maps workshop location embed
- **GSAP & ScrollTrigger Animations**:
  - Smooth hero reveals, staggered category cards, and subtle hover interactions with proper `gsap.context()` cleanup.

---

## 🏗️ 12 Gypsum Design Categories

1. **Single Layer Gypsum Ceiling** — Sleek minimalist drops for modern apartments
2. **Double Layer Gypsum Ceiling** — Two-step elevation with dual cove channels
3. **Multi-Layer Ceiling Designs** — Luxury nested cascading tiers with ambient glow
4. **Rectangle Ceiling Designs** — Proportioned geometric trays for living and dining spaces
5. **Round Ceiling Designs** — Circular recessed domes and radial coves
6. **Square Ceiling Designs** — Symmetrical square trays and center drops
7. **Cove Lighting Designs** — Concealed light troughs casting glare-free warm LED wash
8. **Geometric Ceiling Designs** — Faceted angular trays and honeycomb grids
9. **Decorative Border Designs** — Stepped fascia pelmets with hidden curtain pockets
10. **POP Ceiling Designs** — Handcrafted rosettes, medallions, and floral relief borders
11. **Gypsum Board Partitions** — Heavy-duty drywall acoustic separation walls (52 dB)
12. **Custom Gypsum Designs** — Coffered waffle ceilings and undulating wave profiles

---

## 🛠️ Tech Stack

- **React.js 18** + **Vite**
- **Normal CSS3** (Strictly No Tailwind CSS)
- **GSAP 3.12** + **ScrollTrigger**
- **Lucide React** Icons
- **Google Fonts**: *Cinzel* (Architectural headings) + *Plus Jakarta Sans* (Body)

---

## ⚙️ Configuration

All business numbers, address, and specifications can be updated in a single file:
[`src/config/company.js`](./src/config/company.js)

```javascript
export const companyConfig = {
  name: "GypsPro",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210", // WhatsApp number without + or spaces
  email: "contact@gypsproceilings.com",
  officeAddress: "Plot 48, Architectural Crafts Enclave, Gypsum Works Zone, Metro City",
  workingHours: "Monday - Saturday: 8:30 AM - 7:30 PM",
  ...
}
```

---

## 🚀 Running the Project

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

