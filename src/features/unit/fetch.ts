import { UNIT_ROUTES } from "@/lib/api/unit";
import { buildUrl } from "@/lib/url";
import type { FetchAllParams, UnitReponse } from "./types";

export async function getAll({ lang, sort, mode, page = 1, limit = 1000 }: FetchAllParams)
    : Promise<UnitReponse> {
    const url = buildUrl(UNIT_ROUTES.get.all, {
        lang: lang,
        sort: sort,
        page: page ?? 1,
        limit: limit
    })

    const response = await fetch(url, {
        method: "GET"
    })

    return response.json();
}