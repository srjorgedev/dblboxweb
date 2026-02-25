export const UNIT_ROUTES = {
    get: {
        all: `unit/all`,
        byID: (id: string) => `unit/${id}`,
        byNUM: (num: number) => `unit/${num}`
    }
}