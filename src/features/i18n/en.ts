import type { TranslationSchema } from "./es";

export const EN: TranslationSchema = {
    nav: {
        characters: "Characters",
        equips: "Equipments",
        ranking: "Ranking",
        tiermaker: "Tier Maker",
        conceptmaker: "Concept Maker",
        login: "Log In",
    },
    pages: {
        unit: {
            tab: {
                tab1: "Abilities",
                tab2: "Community"
            }
        }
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
                placeholder: "Search by name..."
            },
            select: {
                "color": {
                    name: "color",
                    label: "Affinity"
                },
                "tag": {
                    name: "tag",
                    label: "Tag"
                },
                "chapter": {
                    name: "chapter",
                    label: "Chapter"
                },
                "type": {
                    name: "type",
                    label: "Type"
                },
                "rarity": {
                    name: "rarity",
                    label: "Rarity"
                }
            },
            reset: "Reset Filters",
            llonly: "Legends Limited Only",
            zenkaionly: "Zenkai Only",
            transonly: "Transform Only",
            taswitchonly: "Tag-Switch Only"
        },
        gallery: {
            title: "Characters"
        },
        notLogged: {
            message: "Log in to access all community features!"
        },
        comment: {
            placeholder: "Leave a comment...",
            submit: "Send",
            cancel: "Cancel"
        }
    }
} as const;