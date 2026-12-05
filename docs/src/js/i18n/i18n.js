import { translations } from "./translations.js";
import { PROVINCES } from "../config.js";

const DEFAULT_LANGUAGE = "mn";

export function getCurrentLanguage() {
  return localStorage.getItem("language") || DEFAULT_LANGUAGE;
}

export function setLanguage(language) {
  localStorage.setItem("language", language);
}

export function t(path) {
  const keys = path.split(".");
  let value = translations[getCurrentLanguage()];
  for (const key of keys) value = value?.[key];
  return value ?? path;
}

export function toggleLanguage() {
  const next = getCurrentLanguage() === "mn" ? "en" : "mn";
  setLanguage(next);
  return next;
}

// Аймгийн нэрийг одоогийн хэлээр буцаана
export function provinceName(key) {
  const p = PROVINCES.find((x) => x.key === key);
  return p ? p[getCurrentLanguage()] || p.en : key || "";
}
