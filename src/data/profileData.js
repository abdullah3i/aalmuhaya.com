import { arMain } from "./arMain.js";
import { arMid } from "./arMid.js";
import { arEnd } from "./arEnd.js";
import { enMain } from "./enMain.js";
import { enProfile } from "./enProfile.js";

export const CONTACT_CONFIG = {
  "email": "abdullah@aalmuhaya.com",
  "linkedin": "https://www.linkedin.com/in/abdullah-almuhaya/",
  "locationAr": "الرياض، المملكة العربية السعودية",
  "locationEn": "Riyadh, Saudi Arabia",
  "linkedinHeadline": "Biomedical Engineer | Procurement | Sales | Medical Devices"
};

export const MEDIA_CONFIG = {
  "aboutPortrait": "/about/abdullah-portrait.jpg"
};

export const SITE_CONTENT = {
  ar: { ...arMain, ...arMid, ...arEnd },
  en: { ...enMain, ...enProfile },
};
