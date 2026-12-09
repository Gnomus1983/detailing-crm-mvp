import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ru from "./locales/ru.json";
import ro from "./locales/ro.json";

const STORAGE_KEY = "detailcrm_lang";
const SUPPORTED_LANGUAGES = new Set(["ru", "ro"]);

function normalizeLanguage(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized.startsWith("ro")) return "ro";
  return "ru";
}

function detectLanguage() {
  if (typeof window === "undefined") {
    return "ru";
  }

  const paramsLanguage = new URLSearchParams(window.location.search).get("lang");
  if (SUPPORTED_LANGUAGES.has(paramsLanguage)) {
    return paramsLanguage;
  }

  const storedLanguage = window.localStorage.getItem(STORAGE_KEY);
  if (SUPPORTED_LANGUAGES.has(storedLanguage)) {
    return storedLanguage;
  }

  return normalizeLanguage(window.navigator.language);
}

function syncLanguageSideEffects(language) {
  if (typeof window === "undefined") {
    return;
  }

  const normalizedLanguage = normalizeLanguage(language);
  window.localStorage.setItem(STORAGE_KEY, normalizedLanguage);
  document.documentElement.lang = normalizedLanguage;

  const url = new URL(window.location.href);
  url.searchParams.set("lang", normalizedLanguage);
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      ru: { translation: ru },
      ro: { translation: ro }
    },
    lng: detectLanguage(),
    fallbackLng: "ru",
    interpolation: {
      escapeValue: false
    },
    returnNull: false
  });

syncLanguageSideEffects(i18n.resolvedLanguage || i18n.language || "ru");

i18n.on("languageChanged", (language) => {
  syncLanguageSideEffects(language);
});

export default i18n;
export { STORAGE_KEY };
