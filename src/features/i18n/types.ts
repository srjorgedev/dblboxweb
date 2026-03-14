import type { SupportedLang } from "@/types/lang.types";

export interface Language {
    code: SupportedLang;
    name: string;
    flag: string;
}