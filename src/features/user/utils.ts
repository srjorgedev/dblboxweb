import type { APIContext } from "astro";
import type { User } from "./types";

export function getUser(context: APIContext): User {
    return context.locals.user;
}

export function isLogged(context: APIContext): boolean {
    return context.locals.user == null ? false : true;
}