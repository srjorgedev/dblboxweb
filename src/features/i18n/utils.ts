import type { SupportedLang } from "@/types/lang.types";
import { ES, type TranslationSchema } from "./es";
import { DEFAULT_LANG } from "@/constants";
import { EN } from "./en";

const translations = {
    es: ES,
    en: EN,
};

export function getTranslations(lang: SupportedLang) {
    return translations[lang] || translations[DEFAULT_LANG];
}
