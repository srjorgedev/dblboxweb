import type { SupportedLang } from "@/types/lang.types";

export type DataResponse = {
    meta: Meta;
    data: Data[];
}

export type Data = {
    id: number;
    name: string;
}

export type Meta = {
    totalElements: number;
    lang: SupportedLang;
}