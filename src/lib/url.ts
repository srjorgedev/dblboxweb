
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

export function getValidPage(page: string | null): number {
    if (!page) return 1;
    const pageNumber = parseInt(page);
    return isNaN(pageNumber) || pageNumber < 1 ? 1 : pageNumber;
}

export function isPaginationActive(url: URL): boolean {
    return url.searchParams.has("page");
}
