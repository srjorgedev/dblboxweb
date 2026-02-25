export const ES = {
    pages: {

    },
    components: {
        options: {
            title: "Opciones",
            pillButton: {
                filter: "Filtros",
                sort: "Ordenar por",
                mode: "Modo"
            },
            pillOptions:{
                mode: {
                    "infinite": "Infinito",
                    "page": "Paginas"
                },
                sort: {
                    "history": "Historia",
                    "rarity": "Rareza"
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

type DeepString<T> = {
    [K in keyof T]: T[K] extends object ? DeepString<T[K]> : string;
};

export type TranslationSchema = DeepString<typeof ES>;
