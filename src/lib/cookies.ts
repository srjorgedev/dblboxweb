import type { UnitMode, UnitSort } from "@/types/page.types";
import { DEFAULT_UNIT_LIMIT, DEFAULT_UNIT_MODE, DEFAULT_UNIT_SORT } from "@/constants";
import type { AstroCookies } from "astro";

export const getPreferences = (cookies: AstroCookies) => {
    const modeCookie = cookies.get("mode")?.value as UnitMode;
    const sortCookie = cookies.get("sort")?.value as UnitSort;
    const limitCookie = cookies.get("limit")?.number();

    return {
        hideNotLoggedMessage: cookies.get("hideNotLoggedMessage")?.boolean() ?? false,
        mode: modeCookie ?? DEFAULT_UNIT_MODE,
        sort: sortCookie ?? DEFAULT_UNIT_SORT,
        limit: limitCookie ?? DEFAULT_UNIT_LIMIT,
    };
};