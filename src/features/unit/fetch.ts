import { UNIT_ROUTES } from "@/lib/api/unit";
import { buildUrl } from "@/lib/url";
import type { FetchAllParams, UnitReponse, FullUnitResponse } from "./types";

export async function getAll({ lang, sort, mode, page = 1, limit = 1000 }: FetchAllParams)
    : Promise<UnitReponse> {
    const url = buildUrl(UNIT_ROUTES.get.all, {
        lang: lang,
        sort: sort,
        page: page,
        limit: limit
    })

    const response = await fetch(url, {
        method: "GET"
    })

    return response.json();
}

export async function getUnit(id: string, lang: string): Promise<FullUnitResponse> {
    const url = buildUrl(UNIT_ROUTES.get.byID(id), {
        lang: lang
    });

    const response = await fetch(url, {
        method: "GET"
    })

    return response.json();
}
