// Official Company Configuration — Avazan Group (افازان م.م.ح)
// Data sourced directly from https://www.avazangroup.com

export const companyConfig = {
  name: "Avazan Group",
  arabicName: "افازان م.م.ح",
  shortName: "Avazan",
  fullName: "Avazan Architectural Ceilings & Gypsum (افازان م.م.ح)",
  tagline: "Modern Gypsum Ceilings with Hidden Lighting & Clean Finishing",
  subTagline: "Specialized in luxury gypsum false ceilings with concealed cove lighting (إضاءة مخفية), decorative POP patterns, gypsum board partitions, and precision Level 5 finishing.",
  
  phone: "+966 50 867 3032",
  phoneDisplay: "050 867 3032",
  phoneRaw: "+966508673032",
  whatsappNumber: "966508673032", // wa.me international format without +
  email: "info@avazangroup.com",
  
  licenseNumber: "58135",
  legalEntity: "Avazan FZE (افازان م.م.ح)",
  registeredOffice: "Ajman Free Zone, United Arab Emirates (المنطقة الحرة، عجمان)",
  
  primaryRegion: "Eastern Province, Saudi Arabia (المنطقة الشرقية، المملكة العربية السعودية)",
  officeAddress: "Dammam & Khobar, Eastern Province, Saudi Arabia",
  city: "Dammam & Khobar",
  
  serviceCities: [
    { en: "Dammam", ar: "الدمام" },
    { en: "Khobar", ar: "الخبر" },
    { en: "Dhahran", ar: "الظهران" },
    { en: "Jubail", ar: "الجبيل" },
    { en: "Saihat", ar: "سيهات" },
    { en: "Qatif", ar: "القطيف" },
    { en: "Ras Tanura", ar: "رأس تنورة" },
    { en: "Al-Ahsa", ar: "الأحساء" }
  ],
  
  experienceYears: "10+",
  workingHours: "Daily: 8:00 AM – 9:00 PM (أوقات الرد: يومياً من 8 صباحاً إلى 9 مساءً)",
  officialWebsite: "https://www.avazangroup.com",
  
  logo: "/images/logo.jpg",
  icon: "/images/icon.jpg",
  ogImage: "/images/og.jpg",
  
  // Google Maps centered on Eastern Province (Dammam / Khobar)
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114389.96781297593!2d50.04838385!3d26.42065875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e81313410631%3A0x6b4419f187a02df3!2sDammam%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1716000000000!5m2!1sen!2ssa",
  
  social: {
    whatsapp: "https://wa.me/966508673032",
    website: "https://www.avazangroup.com"
  },

  materialsUsed: [
    "Certified 12.5mm & 9.5mm Gyproc & Knauf Gypsum Plasterboards",
    "0.50mm BMT Heavy-Duty Galvanized Iron (GI) Suspension Framing",
    "Moisture-Shield (Green Board) & Fire-Rated (Pink Board) Standards",
    "Concealed LED Cove Light Profiles with Anti-Glare 75mm Lip",
    "Perforated Paper Joint Tape & Dual-Coat Level 5 Compound Finishing"
  ]
};

export const createWhatsAppUrl = (message) => {
  return `https://wa.me/${companyConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
