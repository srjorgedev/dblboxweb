import type { SupportedLang } from "@/types/lang.types";
import { DEFAULT_LANG, LANG_LIST } from "@/constants";

export function getValidLang(lang: string | undefined): lang is SupportedLang {
    return !!lang && LANG_LIST.includes(lang as SupportedLang);
}
