import type { TranslationSchema } from "./es";

export const EN: TranslationSchema = {
    pages: {

    },
    components: {
        options: {
            title: "Options",
            pillButton: {
                filter: "Filters",
                sort: "Sort by",
                mode: "Mode"
            },
            pillOptions: {
                mode: {
                    "infinite": "Infinite",
                    "page": "Pages"
                },
                sort: {
                    "history": "History",
                    "rarity": "Rarity"
                }
            },
            search: {
                placeholder: "Buscar por nombre..."
            },
            select: {
                "color": {
                    name: "color",
                    label: "Color"
                },
                "tag": {
                    name: "tag",
                    label: "Etiqueta"
                },
                "chapter": {
                    name: "chapter",
                    label: "Capitulo"
                },
                "type": {
                    name: "type",
                    label: "Tipo"
                },
                "rarity": {
                    name: "rarity",
                    label: "Rareza"
                }
            }
        }
    }
} as const;