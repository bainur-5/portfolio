import { useEffect, useState } from "react";
import { translations } from "../i18n/translations";

function initialLocale() {
  try { return localStorage.getItem("locale") === "en" ? "en" : "ru"; }
  catch { return "ru"; }
}

export function useLocale() {
  const [locale, setLocale] = useState(initialLocale);
  const t = translations[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    const metadata = {
      'meta[name="description"]': t.meta.description,
      'meta[property="og:title"]': t.meta.title,
      'meta[property="og:description"]': t.meta.description,
      'meta[property="og:locale"]': locale === "ru" ? "ru_RU" : "en_US",
      'meta[property="og:locale:alternate"]': locale === "ru" ? "en_US" : "ru_RU",
      'meta[property="og:image:alt"]': t.meta.imageAlt,
      'meta[name="twitter:title"]': t.meta.title,
      'meta[name="twitter:description"]': t.meta.description,
      'meta[name="twitter:image:alt"]': t.meta.imageAlt,
    };
    Object.entries(metadata).forEach(([selector, content]) => {
      document.querySelector(selector)?.setAttribute("content", content);
    });
    try { localStorage.setItem("locale", locale); }
    catch { /* Switching remains usable when browser storage is unavailable. */ }
  }, [locale, t]);
  return { locale, setLocale, t };
}
