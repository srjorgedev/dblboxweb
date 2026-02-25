
export function buildUrl(path: string, params?: Record<string, string | number>) {
    const url = new URL(path, import.meta.env.PUBLIC_API_URL);

    if (params) {
        url.search = new URLSearchParams(
            Object.entries(params).map(([k, v]) => [k, String(v)])
        ).toString();
    }

    return url.toString();
}

export function buildIMG(path: string) {
    const url = new URL(path, import.meta.env.PUBLIC_API_URL);
    return url.toString();
}