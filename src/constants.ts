export const DEFAULT_LANG: SupportedLang = "en";
export const LANG_LIST = ["es", "en"] as const;

import type { SupportedLang } from "./types/lang.types";
import type { UnitMode, UnitSort } from "./types/page.types";

export const DEFAULT_UNIT_MODE: UnitMode = "infinite";
export const UNIT_SORT_OPTIONS = ["history", "rarity"] as const;
export const DEFAULT_UNIT_SORT: UnitSort = "history";

export const DEFAULT_UNIT_LIMIT: number = 1000;

export const UNIT_MODES = ["infinite", "page"] as const;