export const ES = {
    nav: {
        characters: "Personajes",
        equips: "Equipamiento",
        ranking: "Ranking",
        tiermaker: "Tier Maker",
        conceptmaker: "Concept Maker",
        login: "Iniciar Sesión",
    },
    pages: {
        unit: {
            tab: {
                tab1: "Habilidades",
                tab2: "Comunidad"
            }
        }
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
            },
            reset: "Reiniciar Filtros",
            llonly: "Solo Legends Limited",
            zenkaionly: "Solo Zenkai",
            transonly: "Solo Transformables",
            taswitchonly: "Solo Duales"
        },
        gallery: {
            title: "Personajes"
        },
        notLogged: {
            message: "¡Inicia sesion para acceder a todas las funciones de la communidad!"
        },
        comment: {
            placeholder: "Deja un comentario...",
            submit: "Enviar",
            cancel: "Cancelar"
        }
    }
} as const;

type DeepString<T> = {
    [K in keyof T]: T[K] extends object ? DeepString<T[K]> : string;
};

export type TranslationSchema = DeepString<typeof ES>;
