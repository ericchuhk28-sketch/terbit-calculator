import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en.json";
import fr from "../locales/fr.json";
import de from "../locales/de.json";
import zhTW from "../locales/zh-TW.json";
import zhCN from "../locales/zh-CN.json";
import ja from "../locales/ja.json";
import ko from "../locales/ko.json";
import ms from "../locales/ms.json";
import th from "../locales/th.json";
import id from "../locales/id.json";
import msBN from "../locales/ms-BN.json";
import ar from "../locales/ar.json";

const savedLang = localStorage.getItem("terbit_lang") || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    de: { translation: de },
    "zh-TW": { translation: zhTW },
    "zh-CN": { translation: zhCN },
    ja: { translation: ja },
    ko: { translation: ko },
    ms: { translation: ms },
    th: { translation: th },
    id: { translation: id },
    "ms-BN": { translation: msBN },
    ar: { translation: ar },
  },
  lng: savedLang,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("terbit_lang", lng);
  // Apply RTL for Arabic
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lng;
});

// Apply on initial load
document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
document.documentElement.lang = savedLang;

export default i18n;
