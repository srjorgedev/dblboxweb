export const DATA_PATH_LIST = ["color", "rarity", "tag", "chapter", "type"] as const;
export type DataPaths = typeof DATA_PATH_LIST[number];

const ASSETS_DIR_LIST = ["affinity", "bchacut", "bchaico", "MChaIco", "card", "element", "EqIco", "equipment_ico", "props", "rarity"] as const;
type AssetsDir = typeof ASSETS_DIR_LIST[number];

export const DATA_ROUTES = {
    get: {
        all: (from: DataPaths) => `data/${from}/all`
    },
    img: (dir: AssetsDir, file: string) => `assets/${dir}/${file}`
}