import { buildUrl } from "@/lib/url";
import { DATA_ROUTES, DATA_PATH_LIST } from "@/lib/api/data";
import type { SupportedLang } from "@/types/lang.types";
import type { AllDataResponse } from "../options/types";

export async function getAllData(lang: SupportedLang): Promise<AllDataResponse> {
    const urls = DATA_PATH_LIST.map(path => buildUrl(DATA_ROUTES.get.all(path), { lang: lang }));
    const responses = await Promise.all(urls.map(url => fetch(url, {method: "GET"})));
    
    const [colorData, rarityData, tagData, chapterData, typeData] = await Promise.all(
        responses.map(response => response.json())
    );
    
    return {
        color: colorData,
        rarity: rarityData,
        tag: tagData,
        chapter: chapterData,
        type: typeData
    };
}