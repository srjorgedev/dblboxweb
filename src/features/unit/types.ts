import type { SupportedLang } from "@/types/lang.types";
import type { UnitMode, UnitSort } from "@/types/page.types";

export type FetchAllParams = Readonly<{
    lang: SupportedLang;
    sort: UnitSort;
    mode: UnitMode;
    page?: number;
    limit?: number;
}>;

export type UnitReponse = {
    readonly meta: Meta;
    readonly data: Unit[];
}

export type Unit = {
    readonly _id: string;
    readonly num: number;
    readonly transform: boolean;
    readonly lf: boolean;
    readonly zenkai: boolean;
    readonly tagswitch: boolean;
    readonly fusion: boolean;
    readonly states: number;
    readonly name: Name;
    readonly rarity: Object;
    readonly chapter: Object;
    readonly type: Object;
    readonly color: ArrObj;
    readonly tags: ArrObj;
}

export type Object = {
    readonly id: number;
    readonly name: string;
}

export type ArrObj = {
    readonly count: number;
    readonly content: Object[];
}

export type Name = {
    readonly count: number;
    readonly content: string[];
    readonly prefix: Prefix;
}

export type Prefix = {
    readonly has_prefix: boolean;
    readonly content: string[];
}

export type Meta = {
    readonly elementsOnPage: number;
    readonly totalElements: number;
    readonly page: number;
    readonly limit: number;
    readonly totalPages: number;
    readonly nextPage: null;
    readonly prevPage: null;
    readonly hasNextPage: boolean;
    readonly hasPrevPage: boolean;
}
