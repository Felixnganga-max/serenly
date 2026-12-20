import { site } from "../lib/site";

// Call and WhatsApp (number comes from src/config/site.js)
export const callLink = `tel:${site.phoneIntl}`;
export const whatsappLink = (message = "") =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;

// Kept so any older page that still imports it keeps working
export const WHATSAPP_DISPLAY = site.phoneDisplay;

// The Navbar needs these two.
export const COLLEGE_SYSTEM_URL = "https://portal-beige-gamma.vercel.app/login";
export const CBE_SYSTEM_URL = "https://scholarly.co.ke/";