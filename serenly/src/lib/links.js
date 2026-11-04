// Single source of truth for external links and contact details.
// Place this file at src/config/links.js
export const COLLEGE_SYSTEM_URL = "https://portal-beige-gamma.vercel.app/login";
export const CBE_SYSTEM_URL = "https://gray-mongoose-179197.hostingersite.com/";

// WhatsApp: 0797743366 in international format (Kenya, +254), no "+" or spaces
export const WHATSAPP_NUMBER = "254797743366";
export const WHATSAPP_DISPLAY = "0797 743 366";

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;