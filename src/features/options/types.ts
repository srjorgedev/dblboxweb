import type { DataResponse } from "../data/types"

export type AllDataResponse = {
    tag: DataResponse;
    chapter: DataResponse;
    color: DataResponse;
    rarity: DataResponse;
    type: DataResponse;
}

export type FilterState = {
    [key: string]: string | number | boolean | null;
};