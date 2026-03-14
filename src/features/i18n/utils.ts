import { DEFAULT_LANG } from "@/constants";
import type { SupportedLang } from "@/types/lang.types";
import { EN } from "./en";
import { ES } from "./es";
import type { Language } from "./types";

const translations = {
    es: ES,
    en: EN,
};

export const languages: Language[] = [
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "en", name: "English", flag: "🇺🇸" },
];

export function getTranslations(lang: SupportedLang) {
    return translations[lang] || translations[DEFAULT_LANG];
}
