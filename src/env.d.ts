/// <reference types="astro/client" />

declare namespace App {
    interface Locals {
        user: {
            id: string;
            username: string;
            avatar: string;
            role_id: number;
            role: string;
            providers: string[];
        } | null,
        isLogged: ()=> boolean,
        getUser: ()=> User,
        hasSession: ()=> boolean
    }
}

interface ImportMetaEnv {
    readonly PUBLIC_API_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}