import { buildUrl } from "./url";

export async function verifySession(cookies: string) {
    const url = buildUrl("auth/me");
    const res = await fetch(url, {
        method: "GET",
        mode: "cors",
        headers: {
            cookie: cookies,
        }
    });

    return res;
}

export async function refreshSession() {
    const url = buildUrl("auth/refresh");
    const res = await fetch(url, {
        method: "POST",
        mode: "cors",
        credentials: "include",
    });

    return res;
}